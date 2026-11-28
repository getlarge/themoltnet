import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { createServer, normalizePath, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const packageRoot = fileURLToPath(new URL('../', import.meta.url));
const importer = normalizePath(
  fileURLToPath(new URL('../src/index.ts', import.meta.url)),
);

// Resolve from the real consumer: Vite's root does not replace pnpm's
// importer-relative dependency lookup.
describe('GitHub-agent workspace package resolution', () => {
  let server: ViteDevServer;

  beforeAll(async () => {
    server = await createServer({
      configFile: fileURLToPath(
        new URL('../vitest.config.ts', import.meta.url),
      ),
      root: packageRoot,
      logLevel: 'silent',
      server: { middlewareMode: true, watch: null, ws: false },
      optimizeDeps: { noDiscovery: true },
      ssr: { optimizeDeps: { noDiscovery: true } },
    });
  });

  afterAll(async () => {
    await server?.close();
  });

  describe.each(['client', 'ssr'])('%s resolver', (environment) => {
    it.each([
      ['@moltnet/agent-config', 'agent-config/src/index.ts'],
      ['@moltnet/crypto-service', 'crypto-service/src/index.ts'],
      [
        '@moltnet/crypto-service/canonical-json',
        'crypto-service/src/canonical-json.ts',
      ],
      [
        '@moltnet/crypto-service/content-cid',
        'crypto-service/src/content-cid.ts',
      ],
      ['@moltnet/crypto-service/json-cid', 'crypto-service/src/json-cid.ts'],
      ['@moltnet/crypto-service/ssh', 'crypto-service/src/ssh.ts'],
      ['@moltnet/crypto-service/sshsig', 'crypto-service/src/sshsig.ts'],
      [
        '@moltnet/crypto-service/agent-signing',
        'crypto-service/src/agent-signing.ts',
      ],
      ['@themoltnet/sdk', 'sdk/src/index.ts'],
      ['@themoltnet/sdk/node', 'sdk/src/node.ts'],
    ])('resolves %s to its source export', async (specifier, source) => {
      // Arrange
      const expectedFile = fileURLToPath(
        new URL(`../../../libs/${source}`, import.meta.url),
      );

      // Act
      const resolved = await server.environments[
        environment
      ].pluginContainer.resolveId(specifier, importer);

      // Assert: an alias can return a nonexistent path without rejecting.
      expect(resolved?.id).toBe(normalizePath(expectedFile));
      expect(existsSync(expectedFile)).toBe(true);
    });

    it('rejects an existing crypto module outside the public exports', async () => {
      // Arrange
      const privateModule = fileURLToPath(
        new URL(
          '../../../libs/crypto-service/src/bytes-cid.ts',
          import.meta.url,
        ),
      );
      expect(existsSync(privateModule)).toBe(true);

      // Act & Assert
      await expect(
        server.environments[environment].pluginContainer.resolveId(
          '@moltnet/crypto-service/bytes-cid',
          importer,
        ),
      ).rejects.toThrow(/not exported|not defined by "exports"/);
    });
  });
});
