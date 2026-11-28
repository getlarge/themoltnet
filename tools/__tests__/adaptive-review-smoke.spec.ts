import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

const workflow = parse(
  readFileSync(
    new URL(
      '../../.github/workflows/adaptive-review-smoke.yml',
      import.meta.url,
    ),
    'utf8',
  ),
);
const job = workflow.jobs.review;
const step = (name: string) => {
  const found = job.steps.find((item: { name?: string }) => item.name === name);
  if (!found) throw new Error(`Missing step: ${name}`);
  return found;
};

function fixture(run: (dir: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), 'adaptive-smoke-'));
  try {
    run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe('headless adaptive review source smoke', () => {
  it('executes only manually dispatched main source with read-only GitHub access', () => {
    expect(Object.keys(workflow.on)).toEqual(['workflow_dispatch']);
    expect(job.if).toBe("github.ref == 'refs/heads/main'");
    expect(
      job.steps.find((item: { uses?: string }) =>
        item.uses?.startsWith('actions/checkout@'),
      ).with,
    ).toMatchObject({
      ref: '${{ github.sha }}',
      'persist-credentials': false,
    });
    expect(job.permissions).toEqual({
      contents: 'read',
      'pull-requests': 'read',
    });
    expect(step('Mint read-only reviewer token').with).toMatchObject({
      'permission-contents': 'read',
      'permission-pull-requests': 'read',
    });
    expect(job.env.ADAPTIVE_PUBLICATION).toBe('report-only');
    expect(step('Run source host and workers').with['daemon-version']).toBe(
      'workspace',
    );
    expect(
      job.steps.some((item: { uses?: string }) =>
        item.uses?.startsWith('actions/upload-artifact@'),
      ),
    ).toBe(false);
  });

  it.each([
    '0',
    '-1',
    '1\nMOLTNET_CLI_VERSION=evil',
    '9007199254740992',
    '$(touch unsafe)',
  ])('rejects invalid PR %j without exporting execution state', (pr) =>
    fixture((dir) => {
      const output = join(dir, 'env');
      expect(() =>
        execFileSync('bash', ['-c', step('Validate smoke inputs').run], {
          env: {
            ...process.env,
            PATH: `${dir}:${process.env.PATH}`,
            ADAPTIVE_PR: pr,
            ADAPTIVE_MODE: 'shadow',
            GITHUB_ENV: output,
          },
          stdio: 'pipe',
        }),
      ).toThrow();
      expect(() => readFileSync(output)).toThrow();
    }),
  );

  it('uses a committed CLI pin and only exports a fresh execution ID', () =>
    fixture((dir) => {
      expect(job.env.MOLTNET_CLI_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
      const output = join(dir, 'env');
      execFileSync('bash', ['-c', step('Validate smoke inputs').run], {
        env: {
          ...process.env,
          ADAPTIVE_PR: '3103',
          ADAPTIVE_MODE: 'shadow',
          GITHUB_ENV: output,
        },
        stdio: 'pipe',
      });
      expect(readFileSync(output, 'utf8')).toMatch(
        /^ADAPTIVE_EXECUTION_ID=[a-f0-9-]{36}\n$/,
      );
    }));

  it('fails the smoke when the host returns no report and omits finding text from summaries', () =>
    fixture((dir) => {
      const report = join(dir, 'report.json');
      const summary = join(dir, 'summary');
      const run = () =>
        execFileSync('bash', ['-c', step('Summarize lane statuses').run], {
          env: {
            ...process.env,
            ADAPTIVE_REPORT: report,
            GITHUB_STEP_SUMMARY: summary,
          },
          stdio: 'pipe',
        });
      expect(run).toThrow();
      writeFileSync(
        report,
        JSON.stringify({
          results: [
            { lane: 'docs', status: 'clear', summary: 'private finding text' },
          ],
        }),
      );
      run();
      expect(readFileSync(summary, 'utf8')).toContain('docs: clear');
      expect(readFileSync(summary, 'utf8')).not.toContain(
        'private finding text',
      );
    }));
});
