import type { ConformanceRuleContext } from '@nx/conformance';
import { createReadOnlyTree } from '@nx/conformance/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';

import nodeToolchain from '../src/conformance/node-toolchain';
import testConventions from '../src/conformance/test-conventions';
import { workspaceFiles } from '../src/conformance/workspace-files';

const cleanups: Array<() => void> = [];

afterEach(() => {
  vi.restoreAllMocks();
  for (const cleanup of cleanups.splice(0)) cleanup();
});

async function context(
  files: Record<string, string>,
  projectFiles: string[] = [],
  rootFiles = Object.keys(files).filter((file) => !projectFiles.includes(file)),
): Promise<ConformanceRuleContext> {
  const { tree, cleanup } = await createReadOnlyTree(async (writable) => {
    for (const [file, content] of Object.entries(files)) {
      writable.write(file, content);
    }
  });
  cleanups.push(cleanup);
  const data = (paths: string[]) =>
    paths.map((file) => ({ file, hash: 'fixture' }));
  return {
    tree,
    projectGraph: { nodes: {}, dependencies: {} },
    ruleOptions: undefined,
    fileMapCache: {
      version: '1',
      nxVersion: '24.1.0',
      pathMappings: {},
      nxJsonPlugins: [],
      fileMap: {
        nonProjectFiles: data(rootFiles),
        projectFileMap: { fixture: data(projectFiles) },
      },
    },
  };
}

describe('workspace conformance adapters', () => {
  it('accepts the existing test exceptions and aligned root/project pins', async () => {
    // Arrange
    const files = {
      '.tool-versions': 'nodejs 24.22.3\n',
      '.nvmrc': '24.22.3\n',
      'libs/a/Dockerfile': 'FROM node:24.22.3-slim\n',
      'libs/a/__tests__/index.spec.ts': 'export {};',
      'apps/x-e2e/src/flow.e2e.spec.ts': 'export {};',
      'libs/cpp-sdk/tests/client.test.cpp': '// native test',
    };
    const ctx = await context(
      files,
      Object.keys(files).filter((f) => f.includes('/')),
    );

    // Act & Assert
    expect(
      (await testConventions.implementation(ctx)).details.violations,
    ).toEqual([]);
    expect(
      (await nodeToolchain.implementation(ctx)).details.violations,
    ).toEqual([]);
  });

  it('reports mapped source test support with its actual file path', async () => {
    // Arrange
    const file = 'libs/a/src/helper.ts';
    const ctx = await context({ [file]: "import { vi } from 'vitest';" }, [
      file,
    ]);

    // Act
    const result = await testConventions.implementation(ctx);

    // Assert
    expect(result.details.violations).toEqual([
      { file, message: 'test support code belongs in __tests__/, not src/' },
    ]);
  });

  it('checks non-project files and preserves line diagnostics for project files', async () => {
    // Arrange
    const ctx = await context(
      {
        '.tool-versions': 'nodejs 24.22.3\n',
        '.nvmrc': '22.0.0',
        'libs/a/Dockerfile': 'FROM node:22.0.0-slim\n',
      },
      ['libs/a/Dockerfile'],
    );

    // Act
    const result = await nodeToolchain.implementation(ctx);

    // Assert
    expect(result.details.violations).toEqual([
      { file: '.nvmrc', message: '.nvmrc: pins 22.0.0, expected 24.22.3' },
      {
        file: 'libs/a/Dockerfile',
        message:
          'libs/a/Dockerfile:1: uses node:22.0.0-slim, expected node:24.22.3-<variant>',
      },
    ]);
  });

  it('reports a missing canonical Node version rather than passing', async () => {
    // Arrange
    const ctx = await context({});

    // Act
    const result = await nodeToolchain.implementation(ctx);

    // Assert
    expect(result.details.violations).toEqual([
      {
        file: '.tool-versions',
        message: '.tool-versions: declares no nodejs version',
      },
    ]);
  });

  it('deduplicates mapped files and omits deleted working-tree files', async () => {
    // Arrange
    const file = 'libs/a/src/duplicate.test.ts';
    const ctx = await context(
      { [file]: '' },
      [file, 'libs/a/src/deleted.test.ts'],
      [file],
    );

    // Act & Assert
    expect(workspaceFiles(ctx)).toEqual([file]);
    expect(
      (await testConventions.implementation(ctx)).details.violations,
    ).toHaveLength(1);
  });

  it('does not convert an unexpected read error into a clean verdict', async () => {
    // Arrange
    const ctx = await context({ '.tool-versions': 'nodejs 24.22.3\n' });
    vi.spyOn(ctx.tree, 'read').mockImplementation(() => {
      throw new Error('filesystem unavailable');
    });

    // Act & Assert
    await expect(nodeToolchain.implementation(ctx)).rejects.toThrow(
      'filesystem unavailable',
    );
  });
});
