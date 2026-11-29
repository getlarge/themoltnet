import { resolve } from 'node:path';

import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

import { jsonConfig } from '../../eslint.config.mjs';
import staged from '../../.lintstagedrc.mjs';

const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [jsonConfig],
});
const lint = async (source, filePath = 'package.json') =>
  (await eslint.lintText(source, { filePath }))[0].messages;

describe('shared JSON duplicate-key rule', () => {
  it('reports the overwritten property', async () => {
    const messages = await lint('{"scripts":{"test":"first","test":"second"}}');
    expect(messages).toHaveLength(1);
    expect(messages[0]).toMatchObject({
      ruleId: 'workspace/no-duplicate-json-keys',
      severity: 2,
      message: expect.stringContaining('"test"'),
    });
  });

  it('normalizes escaped property keys', async () => {
    expect(await lint('{"name":1,"\\u006eame":2}')).toHaveLength(1);
  });

  it('allows equal keys in independent objects', async () => {
    expect(await lint('{"left":{"name":1},"right":{"name":2}}')).toEqual([]);
    expect(await lint('[{"name":1},{"name":2}]')).toEqual([]);
  });

  it('accepts JSONC comments and trailing commas but not duplicate keys', async () => {
    expect(await lint('{/* comment */"a":1,}', 'tsconfig.jsonc')).toEqual([]);
    expect(
      await lint('{/* comment */"a":1,"a":2,}', 'tsconfig.jsonc'),
    ).toHaveLength(1);
  });

  it('reports invalid JSON as a parse error', async () => {
    expect((await lint('{"key":'))[0]).toMatchObject({
      fatal: true,
      severity: 2,
    });
  });

  it('does not apply the JSON rule to JavaScript', async () => {
    const messages = await lint('const a = { key: 1, key: 2 };', 'example.js');
    expect(
      messages.some(
        (message) => message.ruleId === 'workspace/no-duplicate-json-keys',
      ),
    ).toBe(false);
  });
});

describe('staged JSON validation', () => {
  it('keeps staged JSON lint and formatting in the same sequential task', () => {
    const commands = staged['*.{json,jsonc}'](['/tmp/file with spaces.json']);
    expect(commands).toHaveLength(2);
    expect(commands[0]).toBe(
      'eslint --no-warn-ignored "/tmp/file with spaces.json"',
    );
    expect(commands[1]).toMatch(/^nx format:write /);
    expect(staged['*.{json,md,html}']).toBeUndefined();
  });
});

describe('JSON-aware CLI lint adoption', () => {
  const root = resolve(import.meta.dirname, '../..');
  const projectLinter = new ESLint({
    cwd: root,
    overrideConfigFile: resolve(root, 'eslint.config.mjs'),
  });

  it('accepts the actual published CommonJS bootstrap and install hook', async () => {
    const results = await projectLinter.lintFiles([
      'packages/cli/bin/moltnet.js',
      'packages/cli/install.js',
    ]);
    expect(results).toHaveLength(2);
    for (const result of results) {
      expect(result.messages).toEqual([]);
    }
  });

  it('retains the require-import restriction outside the CLI entry points', async () => {
    const [result] = await projectLinter.lintText(
      'const fs = require("node:fs"); console.log(fs);',
      { filePath: resolve(root, 'tools/__tests__/require-probe.mjs') },
    );
    expect(result.messages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          ruleId: '@typescript-eslint/no-require-imports',
          severity: 2,
        }),
      ]),
    );
  });
});
