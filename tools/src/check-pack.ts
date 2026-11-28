#!/usr/bin/env node
/**
 * Verify publishable packages produce valid tarballs.
 *
 * For each non-private workspace that has a "files" field, runs
 * `npm pack --dry-run --json` and checks that:
 *   1. every published entry point is included
 *   2. every relative runtime import resolves inside the tarball
 *   3. no source files (src/) leak into the tarball
 *   4. no @moltnet/* workspace packages in published dependencies
 *   5. npm provenance repository metadata matches this GitHub monorepo
 *
 * The individual checks are exported as pure functions (each returns an array
 * of error strings, empty = pass) so project-specific scripts can compose them
 * with their own assertions — e.g. the Node-RED package replaces the
 * `dist/index` entry check with a `node-red.nodes`-path check.
 *
 * Usage (Node runs this file directly via native type stripping):
 *   node tools/src/check-pack.ts                       # scan apps/, libs/, packages/
 *   node tools/src/check-pack.ts --package ./libs/sdk   # check a single package
 */

import { execFileSync } from 'node:child_process';
import type { Dirent } from 'node:fs';
import { readdirSync, readFileSync } from 'node:fs';
import { join, posix, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';

import ts from 'typescript';

const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '');

interface PackEntry {
  path: string;
  size: number;
}

const canonicalRepositoryUrl = 'https://github.com/getlarge/themoltnet';

function normalizeRepositoryUrl(url: string): string {
  return url.replace(/^git\+/, '').replace(/\.git$/, '');
}

/** Upper bound for one `npm pack --dry-run`; it normally takes about a second. */
const NPM_PACK_TIMEOUT_MS = 120_000;

/**
 * Run `npm pack --dry-run --json` in `pkgDir` and return the tarball entry
 * paths. Throws if npm pack fails or exceeds {@link NPM_PACK_TIMEOUT_MS}; the
 * error message carries npm's stderr so CI logs show why.
 */
export function getTarballEntries(pkgDir: string): string[] {
  let output: string;
  try {
    output = execFileSync(
      'npm',
      ['pack', '--dry-run', '--json', '--no-update-notifier'],
      {
        cwd: pkgDir,
        encoding: 'utf-8',
        stdio: ['ignore', 'pipe', 'pipe'],
        timeout: NPM_PACK_TIMEOUT_MS,
        killSignal: 'SIGKILL',
      },
    );
  } catch (err) {
    const e = err as NodeJS.ErrnoException & {
      stderr?: string;
      signal?: string;
    };
    const reason =
      e.code === 'ETIMEDOUT' || e.signal === 'SIGKILL'
        ? `timed out after ${NPM_PACK_TIMEOUT_MS / 1000}s`
        : e.message;
    const stderr = e.stderr?.trim();
    throw new Error(stderr ? `${reason}\n${stderr}` : reason, { cause: err });
  }
  const parsed = JSON.parse(output) as
    { files: PackEntry[] }[] | Record<string, { files: PackEntry[] }>;
  // npm <12 returns an array; npm 12+ returns a dict keyed by package name.
  const entry = Array.isArray(parsed) ? parsed[0] : Object.values(parsed)[0];
  return (entry?.files ?? []).map((e) => e.path);
}

/**
 * Assert every path exposed by the packed manifest ships in the tarball.
 * `publishConfig` overrides the development-time fields when pnpm publishes,
 * so validate those effective values instead of assuming `dist/index.*`.
 */
export function checkPublishedEntryPoints(
  pkg: Record<string, unknown>,
  paths: string[],
): string[] {
  const publishConfig = (pkg.publishConfig ?? {}) as Record<string, unknown>;
  const entries: Array<{ field: string; target: string }> = [];

  const collectTargets = (field: string, value: unknown): void => {
    if (typeof value === 'string') {
      entries.push({ field, target: value });
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((entry, index) =>
        collectTargets(`${field}[${index}]`, entry),
      );
      return;
    }
    if (value && typeof value === 'object') {
      for (const [key, entry] of Object.entries(value)) {
        const nestedField = key.startsWith('.')
          ? `${field}[${JSON.stringify(key)}]`
          : `${field}.${key}`;
        collectTargets(nestedField, entry);
      }
    }
  };

  for (const field of ['main', 'module', 'types'] as const) {
    collectTargets(field, publishConfig[field] ?? pkg[field]);
  }
  collectTargets('bin', publishConfig.bin ?? pkg.bin);
  collectTargets('exports', publishConfig.exports ?? pkg.exports);

  const errors: string[] = [];
  for (const { field, target } of entries) {
    if (
      target.includes('*') ||
      target.startsWith('#') ||
      /^[a-z][a-z+.-]*:/i.test(target)
    ) {
      continue;
    }
    const packedPath = target.replace(/^\.\//, '');
    if (!paths.includes(packedPath)) {
      errors.push(
        `${field} points to ${target} but ${packedPath} is missing from tarball`,
      );
    }
  }
  return [...new Set(errors)];
}

/** Assert no `src/` files leaked into the tarball. */
export function checkNoSrcLeak(paths: string[]): string[] {
  const leaked = paths.filter((p) => p.startsWith('src/'));
  return leaked.length > 0
    ? [`source files leaked into tarball: ${leaked.join(', ')}`]
    : [];
}

/**
 * Assert every relative JavaScript import emitted into the package resolves to
 * another file in the tarball. This catches code-split chunks that exist in
 * dist locally but are omitted by package.json#files.
 */
export function checkNoMissingRelativeJsImports(
  pkgDir: string,
  paths: string[],
): string[] {
  const packedPaths = new Set(paths);
  const missing: string[] = [];

  for (const jsPath of paths.filter((path) => /\.[cm]?js$/.test(path))) {
    let content: string;
    try {
      content = readFileSync(join(pkgDir, jsPath), 'utf8');
    } catch {
      continue;
    }

    const sourceFile = ts.createSourceFile(
      jsPath,
      content,
      ts.ScriptTarget.Latest,
      false,
      jsPath.endsWith('.cjs') ? ts.ScriptKind.JS : ts.ScriptKind.JS,
    );
    const specifiers = new Set<string>();
    const visit = (node: ts.Node): void => {
      if (
        (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier &&
        ts.isStringLiteralLike(node.moduleSpecifier)
      ) {
        specifiers.add(node.moduleSpecifier.text);
      } else if (
        ts.isCallExpression(node) &&
        node.arguments.length > 0 &&
        ts.isStringLiteralLike(node.arguments[0]) &&
        (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
          (ts.isIdentifier(node.expression) &&
            node.expression.text === 'require'))
      ) {
        specifiers.add(node.arguments[0].text);
      } else if (
        ts.isNewExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === 'URL' &&
        node.arguments?.length === 2 &&
        ts.isStringLiteralLike(node.arguments[0]) &&
        node.arguments[1].getText(sourceFile) === 'import.meta.url'
      ) {
        specifiers.add(node.arguments[0].text);
      }
      ts.forEachChild(node, visit);
    };
    visit(sourceFile);

    for (const rawSpecifier of specifiers) {
      if (!rawSpecifier.startsWith('./') && !rawSpecifier.startsWith('../')) {
        continue;
      }
      const specifier = rawSpecifier.split(/[?#]/, 1)[0];
      const target = posix.normalize(
        posix.join(posix.dirname(jsPath), specifier),
      );
      if (!packedPaths.has(target)) {
        missing.push(`${jsPath} -> ${specifier} (${target})`);
      }
    }
  }

  return missing.length > 0
    ? [
        `relative JavaScript imports missing from tarball: ${missing.join(', ')}`,
      ]
    : [];
}

/**
 * Assert no published `.d.ts` file imports a private `@moltnet/*` workspace
 * package. Such packages are not published, so any reference breaks consumers'
 * type-checking. Only real module specifiers count — substring matches inside
 * JSDoc/comments are stripped first (dts bundlers preserve comments verbatim).
 */
export function checkNoWorkspaceDtsLeak(
  pkgDir: string,
  paths: string[],
): string[] {
  const dtsFiles = paths.filter((p) => p.endsWith('.d.ts'));
  if (dtsFiles.length === 0) return [];

  const stripComments = (src: string): string =>
    src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
  const importRe =
    /(?:from|import|require)\s*\(?\s*['"]@moltnet\/[^'"]+['"]|<reference\s+types=['"]@moltnet\/[^'"]+['"]/g;

  const dtsLeaks: string[] = [];
  for (const dtsPath of dtsFiles) {
    const fullPath = join(pkgDir, dtsPath);
    let content: string;
    try {
      content = readFileSync(fullPath, 'utf-8');
    } catch {
      // file listed in tarball manifest but not on disk — skip
      continue;
    }
    const matches = stripComments(content).match(importRe);
    if (matches && matches.length > 0) {
      dtsLeaks.push(
        `  ${dtsPath}: ${matches.length} workspace import(s) — e.g. ${matches[0]}`,
      );
    }
  }
  return dtsLeaks.length > 0
    ? [
        `@moltnet/ workspace imports found in .d.ts files:\n${dtsLeaks.join('\n')}`,
      ]
    : [];
}

/** Assert no private `@moltnet/*` workspace package is in `dependencies`. */
export function checkNoPrivateWorkspaceDeps(
  pkg: Record<string, unknown>,
): string[] {
  const deps = (pkg.dependencies ?? {}) as Record<string, string>;
  const privateWorkspaceDeps = Object.keys(deps).filter((d) =>
    d.startsWith('@moltnet/'),
  );
  return privateWorkspaceDeps.length > 0
    ? [
        `private workspace packages in dependencies (move to devDependencies if bundled): ${privateWorkspaceDeps.join(', ')}`,
      ]
    : [];
}

/**
 * Assert npm provenance metadata identifies the expected repository and, for
 * monorepo packages, its expected directory.
 */
export function checkRepositoryMetadata(
  pkg: Record<string, unknown>,
  expectedDirectory: string | null,
  expectedRepositoryUrl = canonicalRepositoryUrl,
): string[] {
  const repository = pkg.repository;
  if (
    !repository ||
    typeof repository !== 'object' ||
    Array.isArray(repository)
  ) {
    return [
      `repository metadata missing (npm provenance requires ${expectedRepositoryUrl})`,
    ];
  }

  const metadata = repository as Record<string, unknown>;
  const errors: string[] = [];
  if (metadata.type !== 'git') {
    errors.push('repository.type must be "git"');
  }
  if (
    typeof metadata.url !== 'string' ||
    normalizeRepositoryUrl(metadata.url) !==
      normalizeRepositoryUrl(expectedRepositoryUrl)
  ) {
    errors.push(`repository.url must identify ${expectedRepositoryUrl}`);
  }
  if (
    expectedDirectory === null
      ? metadata.directory !== undefined
      : metadata.directory !== expectedDirectory
  ) {
    errors.push(
      expectedDirectory === null
        ? `repository.directory must be omitted (got ${JSON.stringify(metadata.directory)})`
        : `repository.directory must be "${expectedDirectory}" (got ${JSON.stringify(metadata.directory)})`,
    );
  }
  return errors;
}

function checkPackage(
  pkgDir: string,
  expectedRepositoryUrl = canonicalRepositoryUrl,
  expectedDirectory: string | null = relative(root, pkgDir).replaceAll(
    '\\',
    '/',
  ),
): boolean {
  const pkgPath = join(pkgDir, 'package.json');
  let pkg: Record<string, unknown>;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, 'utf-8')) as Record<string, unknown>;
  } catch {
    console.error(`  FAIL: could not read ${pkgPath}`);
    return false;
  }

  if (pkg.private || !Array.isArray(pkg.files)) {
    console.log(`  Skipped (private or no files field)`);
    return true;
  }

  // Node-RED packages own a project-level check:pack (their entry is not
  // dist/index.js but a set of dist/nodes/*.js declared in node-red.nodes).
  if (pkg['node-red']) {
    console.log(
      `  Skipped ${pkg.name as string} (node-red package — own check:pack)`,
    );
    return true;
  }

  const pkgName = pkg.name as string;
  console.log(`\nChecking ${pkgName}...`);

  let paths: string[];
  try {
    paths = getTarballEntries(pkgDir);
  } catch (err) {
    console.error(`  FAIL: npm pack failed — ${(err as Error).message}`);
    return false;
  }

  const errors = [
    ...checkPublishedEntryPoints(pkg, paths),
    ...checkNoSrcLeak(paths),
    ...checkNoMissingRelativeJsImports(pkgDir, paths),
    ...checkNoWorkspaceDtsLeak(pkgDir, paths),
    ...checkNoPrivateWorkspaceDeps(pkg),
    ...checkRepositoryMetadata(pkg, expectedDirectory, expectedRepositoryUrl),
  ];

  if (errors.length > 0) {
    for (const e of errors) console.error(`  FAIL: ${e}`);
    return false;
  }

  console.log(`  OK (${paths.length} files)`);
  return true;
}

// Only run the CLI when invoked directly (not when imported by a project script).
const invokedDirectly =
  process.argv[1] && import.meta.url === `file://${process.argv[1]}`;

if (invokedDirectly) {
  const { values } = parseArgs({
    options: {
      package: { type: 'string', short: 'p' },
      'repository-url': { type: 'string' },
      'repository-directory': { type: 'string' },
    },
    strict: true,
  });

  if (values.package) {
    const pkgDir = resolve(values.package);
    const expectedRepositoryUrl =
      values['repository-url'] ?? canonicalRepositoryUrl;
    const expectedDirectory = values['repository-url']
      ? (values['repository-directory'] ?? null)
      : relative(root, pkgDir).replaceAll('\\', '/');
    const ok = checkPackage(pkgDir, expectedRepositoryUrl, expectedDirectory);
    process.exit(ok ? 0 : 1);
  }

  // Default: scan apps/, libs/, and packages/
  const scanDirs = [
    join(root, 'apps'),
    join(root, 'libs'),
    join(root, 'packages'),
  ];
  let failures = 0;
  let checked = 0;

  for (const scanDir of scanDirs) {
    let dirEntries: Dirent[];
    try {
      dirEntries = readdirSync(scanDir, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const dirEntry of dirEntries) {
      if (!dirEntry.isDirectory()) continue;
      const pkgDir = join(scanDir, dirEntry.name);
      const pkgPath = join(pkgDir, 'package.json');
      let pkg: Record<string, unknown>;
      try {
        pkg = JSON.parse(readFileSync(pkgPath, 'utf-8')) as Record<
          string,
          unknown
        >;
      } catch {
        continue;
      }

      if (pkg.private || !Array.isArray(pkg.files)) continue;
      if (pkg['node-red']) {
        console.log(
          `Skipped ${pkg.name as string} (node-red package — own check:pack)`,
        );
        continue;
      }

      checked++;
      if (!checkPackage(pkgDir)) failures++;
    }
  }

  if (checked === 0) {
    console.log('\nNo publishable packages found.');
    process.exit(0);
  }

  console.log(`\n${checked} package(s) checked, ${failures} failure(s).`);
  process.exit(failures > 0 ? 1 : 0);
}
