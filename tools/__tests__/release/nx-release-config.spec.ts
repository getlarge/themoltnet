import { spawnSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

interface CommandTarget {
  options: { command: string };
  configurations: Record<string, { command: string }>;
}
interface PackageManifest {
  nx: { targets: Record<string, CommandTarget | undefined> };
}
interface NxConfig {
  release: { groups: Record<string, { projects: string[] }> };
}
interface ReleasePleaseConfig {
  packages: Record<string, Record<string, unknown>>;
}
interface TauriLinuxConfig {
  bundle: { linux: { deb: { depends: string[]; recommends: string[] } } };
}

const readJson = <T>(path: URL | string): T =>
  JSON.parse(readFileSync(path, 'utf8')) as T;

/** A target the test requires; failing here names it instead of a TypeError. */
const targetOf = (manifest: PackageManifest, name: string): CommandTarget => {
  const target = manifest.nx.targets[name];
  if (!target) throw new Error(`missing ${name} target`);
  return target;
};

const workspaceRoot = fileURLToPath(new URL('../../../', import.meta.url));
const nxConfig = readJson<NxConfig>(
  new URL('../../../nx.json', import.meta.url),
);
const workflow = readFileSync(
  new URL('../../../.github/workflows/release.yml', import.meta.url),
  'utf8',
);
const desktopReleaseWorkflow = readFileSync(
  new URL(
    '../../../.github/workflows/agent-desktop-release.yml',
    import.meta.url,
  ),
  'utf8',
);
const desktopJob = (name: string) => {
  const start = desktopReleaseWorkflow.indexOf(`\n  ${name}:\n`);
  const next = desktopReleaseWorkflow
    .slice(start + 1)
    .search(/\n {2}[a-z-]+:\n/);
  return desktopReleaseWorkflow.slice(
    start,
    next === -1 ? undefined : start + 1 + next,
  );
};
const ciWorkflow = readFileSync(
  new URL('../../../.github/workflows/ci.yml', import.meta.url),
  'utf8',
);
const dockerCacheWorkflow = readFileSync(
  new URL(
    '../../../.github/workflows/docker-cache-refresh.yml',
    import.meta.url,
  ),
  'utf8',
);
const releasePleaseConfig = readJson<ReleasePleaseConfig>(
  new URL('../../../release-please-config.json', import.meta.url),
);
const agentDesktopPackage = readJson<PackageManifest>(
  new URL('../../../apps/agent-desktop/package.json', import.meta.url),
);
const dockerProjects = [
  { name: '@moltnet/console', root: 'apps/console' },
  { name: '@moltnet/database', root: 'libs/database' },
  { name: '@moltnet/mcp-host', root: 'apps/mcp-host' },
  { name: '@moltnet/mcp-server', root: 'apps/mcp-server' },
  { name: '@moltnet/rest-api', root: 'apps/rest-api' },
  {
    name: 'otel-custom-collector',
    root: 'infra/otel/custom-collector',
  },
] as const;

function runNode(script: string, args: string[], env: NodeJS.ProcessEnv = {}) {
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    // Graph discovery loads Vite configs. Its future-loader advisory is not a
    // Docker release diagnostic; keep stderr assertions for other messages.
    VITE_CONFIG_NATIVE_IGNORE_WARNING: 'true',
    ...env,
  };
  delete childEnv.FORCE_COLOR;
  delete childEnv.NO_COLOR;

  return spawnSync(process.execPath, [script, ...args], {
    cwd: workspaceRoot,
    encoding: 'utf8',
    timeout: 25_000,
    env: childEnv,
  });
}

function affectedDockerProjects(file: string): string[] {
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    NX_DAEMON: 'false',
  };
  delete childEnv.FORCE_COLOR;
  delete childEnv.NO_COLOR;

  const result = spawnSync(
    join(
      workspaceRoot,
      'node_modules',
      '.bin',
      process.platform === 'win32' ? 'nx.cmd' : 'nx',
    ),
    [
      'show',
      'projects',
      '--affected',
      `--files=${file}`,
      '--with-target=docker:build',
      '--json',
    ],
    {
      cwd: workspaceRoot,
      encoding: 'utf8',
      env: childEnv,
      timeout: 60_000,
    },
  );

  expect(result.status, result.stderr).toBe(0);
  return JSON.parse(result.stdout) as string[];
}

describe('Nx release configuration', () => {
  it('keeps breaking pre-1.0 SDK changes on minor releases', () => {
    expect(releasePleaseConfig.packages['libs/sdk']).toMatchObject({
      'bump-minor-pre-major': true,
    });
    expect(releasePleaseConfig.packages['libs/pi-runtime']).toMatchObject({
      'bump-minor-pre-major': true,
    });
  });

  it('keeps independent projects in stable artifact-type groups', () => {
    expect(nxConfig.release.groups['npm-packages']).toMatchObject({
      projectsRelationship: 'independent',
      releaseTag: {
        pattern: '{projectName}-v{version}',
      },
    });

    expect(nxConfig.release.groups['docker-images']).toMatchObject({
      docker: {
        groupPreVersionCommand: 'node tools/release/docker-preversion.mjs',
      },
      projectsRelationship: 'independent',
      releaseTag: {
        pattern: '{projectName}-v{version}',
      },
    });

    expect(
      nxConfig.release.groups['npm-packages'].projects.length,
    ).toBeGreaterThan(1);
    expect(
      nxConfig.release.groups['docker-images'].projects.length,
    ).toBeGreaterThan(1);
  });

  it('propagates dry-run mode to Docker release actions in CI', () => {
    // Third-party actions are pinned by commit SHA with the major as a comment.
    expect(workflow).toMatch(
      /- if: \$\{\{ !inputs\.dry-run \}\}\n {8}uses: docker\/setup-buildx-action@[0-9a-f]{40} # v4\n/,
    );
    expect(workflow).toContain(
      'NX_DRY_RUN=true pnpm exec nx release --dry-run',
    );
  });

  it('publishes every Nx Docker project through Release Please', () => {
    expect(nxConfig.release.groups['docker-images'].projects).toEqual(
      dockerProjects.map(({ name }) => name),
    );

    for (const { name, root } of dockerProjects) {
      expect(releasePleaseConfig.packages[root]).toBeDefined();

      const packageConfig = readJson<PackageManifest>(
        new URL(`../../../${root}/package.json`, import.meta.url),
      );
      const dockerBuildTarget = targetOf(packageConfig, 'docker:build');
      const configurations = dockerBuildTarget.configurations;

      expect(dockerBuildTarget.options.command).toContain(
        '--project {projectName}',
      );
      expect(configurations.ci.command).toContain('--project {projectName}');
      expect(configurations.ci.command).toContain('--platform linux/amd64');
      expect(configurations.ci.command).toContain('--no-cache-to');
      expect(configurations.release.command).toContain(
        '--project {projectName}',
      );
      expect(configurations.release.command).toContain(
        '--platform linux/amd64,linux/arm64',
      );
      expect(configurations.release.command).toContain(
        '${NX_DOCKER_RELEASE_TAG:',
      );
      expect(workflow).toContain(`"project":"${name}"`);
    }

    expect(workflow).toMatch(/docker\/setup-qemu-action@[0-9a-f]{40} # v4\n/);
    expect(workflow).toContain(
      'node tools/release/resolve-docker-release-matrix.mjs',
    );
    expect(workflow).not.toContain('resolve-docker-images:');
    expect(workflow).toContain(
      'docker-has-releases: ${{ steps.resolve-docker.outputs.has-releases }}',
    );
    expect(workflow).toContain(
      'docker-matrix: ${{ steps.resolve-docker.outputs.matrix }}',
    );
    expect(workflow).toContain(
      "if: ${{ always() && needs.resolve-publish.outputs.docker-has-releases == 'true' && !failure() && !cancelled() }}",
    );
    expect(workflow).toContain('--configuration=release');
    expect(workflow).toContain(
      'gh release edit "$NX_DOCKER_RELEASE_GIT_TAG" --draft=false',
    );
  });

  it('builds the collector release with the pinned Go toolchain its go.mod accepts', () => {
    // .tool-versions is the single Go toolchain pin (Renovate moves it); the
    // invariant is that the release step reads it and that its minor meets
    // the collector go.mod floor.
    const step =
      /- uses: actions\/setup-go@\S+(?: # \S+)?\n\s+if: \$\{\{ matrix\.project == 'otel-custom-collector' \}\}\n\s+with:\n\s+go-version-file: \.tool-versions\n\s+cache: true/.exec(
        workflow,
      );
    const toolVersions = readFileSync(
      join(workspaceRoot, '.tool-versions'),
      'utf8',
    );
    const pinned = /^golang 1\.(\d+)\.\d+$/m.exec(toolVersions);
    const goMod = readFileSync(
      join(workspaceRoot, 'infra/otel/custom-collector/go.mod'),
      'utf8',
    );
    const floor = /^go 1\.(\d+)/m.exec(goMod);

    expect(step).not.toBeNull();
    expect(pinned).not.toBeNull();
    expect(floor).not.toBeNull();
    expect(Number(pinned?.[1])).toBeGreaterThanOrEqual(Number(floor?.[1]));
  });

  it.each(['mac-os', 'linux'])(
    'uses matching %s release and package-check targets',
    (platform) => {
      const target = targetOf(agentDesktopPackage, 'tauri:bundle');
      expect(target.options.command).toContain('bundle.sh host');
      expect(desktopReleaseWorkflow).toContain(
        `tauri:bundle --configuration=${platform} -- release`,
      );
      const bundler = readFileSync(
        join(workspaceRoot, 'tools/release/agent-desktop/bundle.sh'),
        'utf8',
      );
      expect(bundler).toContain('args+=(--config "$TAURI_CONFIG")');
      expect(bundler).toContain('TAURI_SIGNING_PRIVATE_KEY:?');
    },
  );

  it('installs sandbox and secret-storage dependencies with the Ubuntu package', () => {
    const config = readJson<TauriLinuxConfig>(
      join(workspaceRoot, 'apps/agent-desktop/src-tauri/tauri.linux.conf.json'),
    );
    expect(config.bundle.linux.deb.depends).toEqual(
      expect.arrayContaining([
        'qemu-utils',
        'qemu-system-x86',
        'libsecret-1-0',
        'dbus-bin',
      ]),
    );
    expect(config.bundle.linux.deb.recommends).toContain('gnome-keyring');
  });

  it('notarizes and staples the outer desktop DMG before validation', () => {
    const submit = desktopReleaseWorkflow.indexOf(
      'xcrun notarytool submit "$dmg"',
    );
    const staple = desktopReleaseWorkflow.indexOf(
      'xcrun stapler staple "$dmg"',
    );
    const materialize = desktopReleaseWorkflow.indexOf(
      'bash tools/release/agent-desktop/materialize.sh ${{ matrix.platform }}',
    );
    const materializeScript = readFileSync(
      join(workspaceRoot, 'tools/release/agent-desktop/materialize.sh'),
      'utf8',
    );

    expect(submit).toBeGreaterThan(-1);
    expect(desktopReleaseWorkflow).toContain('--key "$APPLE_API_KEY_PATH"');
    expect(desktopReleaseWorkflow).toContain('--key-id "$APPLE_API_KEY"');
    expect(desktopReleaseWorkflow).toContain('--issuer "$APPLE_API_ISSUER"');
    expect(desktopReleaseWorkflow).toContain('--timeout 45m');
    expect(staple).toBeGreaterThan(submit);
    expect(materialize).toBeGreaterThan(staple);
    expect(materializeScript).toContain('xcrun stapler validate "$dmg"');
  });

  it('builds the draft revision and touches GitHub Releases only to publish', () => {
    const resolveJob = desktopJob('resolve');
    const packageJob = desktopJob('package');
    const publishJob = desktopJob('publish');

    // A failure inside a pipeline must fail the step (bash -e lacks pipefail).
    expect(desktopReleaseWorkflow).toMatch(
      /\ndefaults:\n {2}run:\n(?: {4}#.*\n)* {4}shell: bash\n/,
    );
    // Drafts are invisible to read-only tokens, so resolution needs write.
    expect(resolveJob).toContain('contents: write');
    expect(resolveJob).toContain("grep -Eq '^revision=[0-9a-f]{40}$'");
    expect(resolveJob).not.toMatch(/gh release (upload|edit)|pnpm|stage-agent/);
    expect(desktopJob('stage-daemon')).not.toMatch(/contents: write|GH_TOKEN/);
    expect(packageJob).toContain('ref: ${{ needs.resolve.outputs.revision }}');
    expect(packageJob).not.toMatch(/gh release|GH_TOKEN|contents: write/);
    expect(publishJob).toContain('contents: write');
    expect(publishJob).toContain(
      'REVISION: ${{ needs.resolve.outputs.revision }}',
    );
    expect(workflow).toContain(
      'uses: ./.github/workflows/agent-desktop-release.yml',
    );
    expect(workflow).toContain('name: signed-agent-bundle-linux-x64');
  });

  it('can republish failed Docker releases from their existing drafts', () => {
    expect(workflow).toContain(
      'agent-daemon, agent-desktop, console, database, mcp-host, mcp-server, rest-api, otel-custom-collector',
    );
    expect(workflow).toContain(
      'resolve_docker "otel-custom-collector" "$RP_OTEL_COLLECTOR_CREATED" "$RP_OTEL_COLLECTOR_TAG" "$RP_OTEL_COLLECTOR_VERSION" "otel-collector"',
    );
    expect(workflow).toContain(
      '"released":"${{ steps.resolve.outputs.docker-otel-custom-collector }}"',
    );
    expect(workflow).not.toContain(
      `id: resolve-docker
        if: \${{ github.event_name == 'push' }}`,
    );
  });

  it('resolves only released Docker projects with exact SemVer tags', () => {
    const temporaryDirectory = mkdtempSync(
      join(tmpdir(), 'moltnet-docker-release-'),
    );
    const outputPath = join(temporaryDirectory, 'github-output');
    writeFileSync(outputPath, '');

    try {
      const result = runNode(
        'tools/release/resolve-docker-release-matrix.mjs',
        [],
        {
          GITHUB_OUTPUT: outputPath,
          MOLTNET_DOCKER_RELEASES_JSON: JSON.stringify([
            {
              project: '@moltnet/console',
              released: 'false',
              tag: '',
              version: '',
            },
            {
              project: '@moltnet/rest-api',
              released: 'true',
              tag: 'rest-api-v0.41.0',
              version: '0.41.0',
            },
          ]),
        },
      );

      expect(result.status).toBe(0);
      expect(result.stderr).toBe('');
      expect(readFileSync(outputPath, 'utf8')).toBe(
        'matrix={"include":[{"project":"@moltnet/rest-api","tag":"rest-api-v0.41.0","version":"0.41.0"}]}\nhas-releases=true\n',
      );
    } finally {
      rmSync(temporaryDirectory, { recursive: true });
    }
  });

  it('keeps release builds multi-platform without moving ci-main', () => {
    const result = runNode(
      'tools/docker-build.mjs',
      [
        '--project',
        '@moltnet/rest-api',
        '--push',
        '--tag',
        '0.41.0',
        '--no-cache-to',
        '--dry-run',
      ],
      {
        GITHUB_REF: 'refs/heads/main',
        GITHUB_SHA: '0123456789abcdef',
      },
    );

    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    expect(result.stdout).toContain(
      'clean tag  : ghcr.io/getlarge/themoltnet/rest-api:0.41.0',
    );
    expect(result.stdout).toContain('--platform linux/amd64,linux/arm64');
    expect(result.stdout).not.toContain('ci-main');
  }, 30_000);

  it('packages manifest-selected releases without a second image publisher', () => {
    const config = parse(
      readFileSync(
        join(workspaceRoot, '.github/workflows/release-self-host.yml'),
        'utf8',
      ),
    );
    expect(Object.keys(config.jobs)).toEqual(['bundle', 'publish']);
    const job = config.jobs.bundle;
    expect(job.permissions.packages).toBe('read');
    expect(job.permissions.contents).toBe('read');
    expect(job.permissions['attestations']).toBe('write');
    const steps = job.steps;
    const version = steps.find(
      (step: { id?: string }) => step.id === 'version',
    );
    expect(version.run).toContain(
      '"$GITHUB_REF" != "refs/tags/self-host-v$version"',
    );
    const archive = steps.find(
      (step: { name?: string }) => step.name === 'Build digest-pinned archive',
    );
    expect(archive.run).toContain(
      'self-host-bundle.mjs --version "$VERSION" --output "$root"',
    );
    expect(archive.env.GH_TOKEN).toBe('${{ github.token }}');
    expect(JSON.stringify(steps)).not.toMatch(
      /docker:build|setup-qemu|push-to-registry|--image-tag|--skip-digests/,
    );
    expect(steps).toContainEqual(
      expect.objectContaining({
        uses: './.github/actions/setup-workspace',
        with: { go: 'false' },
      }),
    );
    expect(steps).toContainEqual(
      expect.objectContaining({
        name: 'Smoke-test Ory against populated PostgreSQL 17',
      }),
    );
    expect(steps).toContainEqual(
      expect.objectContaining({
        name: 'Smoke-test released images through Caddy',
      }),
    );
    expect(steps).toContainEqual(
      expect.objectContaining({
        name: 'Attest release archive',
        with: {
          'subject-path':
            'moltnet-self-host-${{ steps.version.outputs.value }}.tar.gz',
        },
      }),
    );
  });

  it('isolates repository writes in the archive-only publish job', () => {
    const config = parse(
      readFileSync(
        join(workspaceRoot, '.github/workflows/release-self-host.yml'),
        'utf8',
      ),
    );
    const publish = config.jobs.publish;
    expect(publish.needs).toBe('bundle');
    expect(publish.permissions).toEqual({ contents: 'write' });
    expect(config.jobs.bundle.outputs.version).toBe(
      '${{ steps.version.outputs.value }}',
    );
    const steps = publish.steps;
    expect(steps).toHaveLength(3);
    expect(steps[0]).toMatchObject({
      uses: 'actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333',
      with: { name: 'moltnet-self-host-${{ needs.bundle.outputs.version }}' },
    });
    expect(steps[0].with['run-id']).toBeUndefined();
    expect(steps[1].run).toContain(
      'archive="moltnet-self-host-$VERSION.tar.gz"',
    );
    expect(steps[1].run).toContain('expected="$(cat "$archive.sha256")"');
    expect(steps[1].run).toContain('actual="$(sha256sum "$archive")"');
    expect(steps[2].run).toContain('--repo "$GITHUB_REPOSITORY"');
    expect(steps[2].run).toContain('--verify-tag');
    expect(JSON.stringify(steps)).not.toMatch(
      /actions\/checkout|setup-workspace|pnpm|tar -|node /,
    );
    const temporary = mkdtempSync(join(tmpdir(), 'publish-checksum-'));
    const archive = 'moltnet-self-host-0.0.0-test.tar.gz';
    try {
      const verify = () =>
        spawnSync('bash', ['-c', steps[1].run], {
          cwd: temporary,
          encoding: 'utf8',
          env: { ...process.env, VERSION: '0.0.0-test' },
        });
      expect(verify().status).not.toBe(0); // both files absent
      writeFileSync(join(temporary, archive), 'synthetic archive');
      expect(verify().status).not.toBe(0); // checksum sidecar absent
      const checksum = spawnSync('sha256sum', [archive], {
        cwd: temporary,
        encoding: 'utf8',
      });
      expect(checksum.status).toBe(0);
      writeFileSync(join(temporary, archive + '.sha256'), checksum.stdout);
      rmSync(join(temporary, archive));
      expect(verify().status).not.toBe(0); // archive absent
      writeFileSync(join(temporary, archive), 'synthetic archive');
      expect(verify().status).toBe(0);
      writeFileSync(
        join(temporary, archive + '.sha256'),
        checksum.stdout.replace(archive, 'other.tar.gz'),
      );
      expect(verify().status).not.toBe(0);
      writeFileSync(join(temporary, archive + '.sha256'), checksum.stdout);
      writeFileSync(join(temporary, archive), 'changed archive');
      expect(verify().status).not.toBe(0);
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
  });

  it('binds regular release provenance and platform SBOM subjects to actual build output', () => {
    const steps = parse(workflow).jobs['publish-docker-images'].steps;
    const build = steps.find(
      (step: { name?: string }) =>
        step.name === 'Build and publish multi-platform image',
    );
    const verify = steps.find((step: { id?: string }) => step.id === 'image');
    expect(build.env.NX_DOCKER_METADATA_DIR).toBe(
      verify.env.BUILD_METADATA_DIR,
    );
    expect(verify.run).toContain('--metadata-dir "$BUILD_METADATA_DIR"');
    const attestations = steps.filter(
      (step: { with?: Record<string, unknown> }) =>
        step.with?.['push-to-registry'],
    );
    expect(attestations).toHaveLength(3);
    for (const step of attestations) {
      expect(step.with['subject-digest']).toBe(
        '${{ steps.image.outputs.image_digest }}',
      );
    }
    expect(
      attestations.filter(
        (step: { with: Record<string, unknown> }) => step.with['sbom-path'],
      ),
    ).toHaveLength(2);
  });

  it('exports the actual Buildx digest and rejects retagged manifests', () => {
    const temporary = mkdtempSync(join(tmpdir(), 'build-output-'));
    const digest = `sha256:${'a'.repeat(64)}`;
    const metadata = join(temporary, 'metadata');
    const output = join(temporary, 'outputs');
    const bin = join(temporary, 'bin');
    mkdirSync(bin);
    writeFileSync(
      join(bin, 'docker'),
      `#!/usr/bin/env node
const fs = require('node:fs');
const args = process.argv.slice(2);
if (args[1] === 'build') {
  const file = args[args.indexOf('--metadata-file') + 1];
  fs.writeFileSync(file, JSON.stringify({'containerimage.digest': process.env.BUILD_DIGEST}));
} else {
  console.log(JSON.stringify({digest: process.env.REGISTRY_DIGEST, manifests:
    ['amd64', 'arm64'].map(architecture => ({digest: process.env.REGISTRY_DIGEST, platform: {os: 'linux', architecture}}))}));
}
`,
      { mode: 0o755 },
    );
    const env = {
      PATH: `${bin}:${process.env.PATH}`,
      NX_DOCKER_METADATA_DIR: metadata,
      BUILD_DIGEST: digest,
      REGISTRY_DIGEST: digest,
      GITHUB_OUTPUT: output,
    };
    const verifyArgs = [
      '--project',
      '@moltnet/rest-api',
      '--tag',
      'test',
      '--metadata-dir',
      metadata,
    ];
    try {
      const built = runNode(
        'tools/docker-build.mjs',
        ['--project', '@moltnet/rest-api', '--push', '--tag', 'test'],
        env,
      );
      expect(built.status, built.stderr).toBe(0);
      expect(
        JSON.parse(readFileSync(join(metadata, 'rest-api.json'), 'utf8')),
      ).toEqual({ 'containerimage.digest': digest });
      const verified = runNode(
        'tools/verify-docker-manifest.mjs',
        verifyArgs,
        env,
      );
      expect(verified.status, verified.stderr).toBe(0);
      expect(readFileSync(output, 'utf8')).toContain(
        `image_digest=${digest}\n`,
      );
      const retagged = runNode('tools/verify-docker-manifest.mjs', verifyArgs, {
        ...env,
        REGISTRY_DIGEST: `sha256:${'b'.repeat(64)}`,
      });
      expect(retagged.status).not.toBe(0);
      expect(retagged.stderr).toContain(
        'does not match the build output digest',
      );
      for (const bad of [{}, { 'containerimage.digest': 'sha256:invalid' }]) {
        writeFileSync(join(metadata, 'rest-api.json'), JSON.stringify(bad));
        const invalid = runNode(
          'tools/verify-docker-manifest.mjs',
          verifyArgs,
          env,
        );
        expect(invalid.status).not.toBe(0);
        expect(invalid.stderr).toContain('Invalid build output digest');
      }
      rmSync(join(metadata, 'rest-api.json'));
      expect(
        runNode('tools/verify-docker-manifest.mjs', verifyArgs, env).status,
      ).not.toBe(0);
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
  }, 120_000);

  it('moves ci-main in the affected main build without a second refresh', () => {
    const result = runNode(
      'tools/docker-build.mjs',
      [
        '--project',
        '@moltnet/rest-api',
        '--push',
        '--platform',
        'linux/amd64',
        '--tag',
        'ci-0123456789abcdef',
        '--no-cache-to',
        '--dry-run',
      ],
      {
        GITHUB_REF: 'refs/heads/main',
        GITHUB_SHA: '0123456789abcdef',
      },
    );

    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    expect(result.stdout).toContain(
      'clean tag  : ghcr.io/getlarge/themoltnet/rest-api:ci-0123456789abcdef',
    );
    expect(result.stdout).toContain(
      'main tag   : ghcr.io/getlarge/themoltnet/rest-api:ci-main',
    );
    expect(ciWorkflow).not.toContain('Refresh :ci-main for all e2e images');
  }, 30_000);

  it('refreshes only the heavy Node image caches outside gated CI', () => {
    const cacheProjects = dockerProjects.filter(({ root }) => {
      const packageConfig = readJson<PackageManifest>(
        new URL(`../../../${root}/package.json`, import.meta.url),
      );
      return packageConfig.nx.targets['docker:cache'];
    });

    expect(cacheProjects.map(({ name }) => name).sort()).toEqual(
      ['@moltnet/database', '@moltnet/mcp-server', '@moltnet/rest-api'].sort(),
    );
    for (const { root } of cacheProjects) {
      const packageConfig = readJson<PackageManifest>(
        new URL(`../../../${root}/package.json`, import.meta.url),
      );
      const cacheTarget = packageConfig.nx.targets['docker:cache'];
      expect(cacheTarget).toMatchObject({
        cache: false,
        inputs: ['dockerNodePackaging'],
      });
      expect(cacheTarget?.options.command).toContain(
        '--cache-only --platform linux/amd64',
      );
    }

    expect(ciWorkflow).not.toContain('docker:cache');
    expect(dockerCacheWorkflow).toContain('branches: [main]');
    expect(dockerCacheWorkflow).not.toContain('continue-on-error: true');
    expect(dockerCacheWorkflow).toContain(
      'pnpm exec nx affected -t docker:cache --parallel=1',
    );
  });

  it('exports a best-effort max-mode cache without exporting an image', () => {
    const result = runNode('tools/docker-build.mjs', [
      '--project',
      '@moltnet/rest-api',
      '--cache-only',
      '--platform',
      'linux/amd64',
      '--dry-run',
    ]);

    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    expect(result.stdout).toContain('mode       : cache-refresh');
    expect(result.stdout).toContain(
      '--cache-from type=registry,ref=ghcr.io/getlarge/themoltnet/rest-api:buildcache',
    );
    expect(result.stdout).toContain(
      '--cache-to type=registry,ref=ghcr.io/getlarge/themoltnet/rest-api:buildcache,mode=max,ignore-error=true',
    );
    expect(result.stdout).toContain('--output type=cacheonly');
    expect(result.stdout).not.toContain('--push');
    expect(result.stdout).not.toContain('--load');
  }, 30_000);

  it('maps shared Docker inputs to every image they can change', () => {
    const sharedBuilderProjects = dockerProjects.map(({ name }) => name).sort();

    for (const file of [
      '.dockerignore',
      'tools/docker-build.mjs',
      'tools/docker-build-metadata.mjs',
    ]) {
      expect(affectedDockerProjects(file).sort()).toEqual(
        sharedBuilderProjects,
      );
    }

    // The nginx-only console has no Node packaging inputs or server-side
    // dependencies after the E2E manifest cleanup.
    const nodePackagingProjects = [
      '@moltnet/database',
      '@moltnet/mcp-server',
      '@moltnet/rest-api',
    ].sort();
    for (const file of ['tools/postinstall.mjs', 'tools/prepare.mjs']) {
      expect(affectedDockerProjects(file).sort()).toEqual(
        nodePackagingProjects,
      );
    }
  }, 30_000);

  it('uses the Docker host architecture for local image loads', () => {
    const result = runNode('tools/docker-build.mjs', [
      '--project',
      '@moltnet/console',
      '--dry-run',
    ]);

    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    expect(result.stdout).toContain('platform   : docker-host');
    expect(result.stdout).not.toContain('--platform');
    expect(result.stdout).toContain('--load');
  });

  it('rejects multi-platform image loads into the local daemon', () => {
    const result = runNode('tools/docker-build.mjs', [
      '--project',
      '@moltnet/console',
      '--platform',
      'linux/amd64,linux/arm64',
      '--dry-run',
    ]);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain(
      'docker buildx --load supports only one platform',
    );
  });

  it('keeps the Docker pre-version helper side-effect free in dry-run mode', () => {
    const result = runNode('tools/release/docker-preversion.mjs', [], {
      NX_DRY_RUN: 'true',
    });

    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    expect(result.stdout).toBe(
      'Skipping Docker pre-version build during nx release dry-run.\n',
    );
  });
});
