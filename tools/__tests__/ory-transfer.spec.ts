import { spawnSync } from 'node:child_process';
import * as fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import type { Identity } from '@ory/client-fetch';
import { describe, expect, it, vi } from 'vitest';

import {
  configuration,
  importIdentity,
  importMappedIdentity,
  mappingDescriptor,
  planBindings,
  planSchemaMappings,
  type Principal,
  verifySchemaMapping,
  verifySourceStability,
  writeMappingReceipt,
} from '../src/ory-transfer.js';

vi.mock('node:fs', async (importOriginal) => ({
  ...(await importOriginal<typeof fs>()),
  fstatSync: vi.fn(),
  writeFileSync: vi.fn(),
}));

const sourceId = '11111111-1111-4111-8111-111111111111';
const agentId = '22222222-2222-4222-8222-222222222222';
const staleId = '33333333-3333-4333-8333-333333333333';
const identity = (overrides: Partial<Identity> = {}): Identity => ({
  id: sourceId,
  schema_id: 'human',
  schema_url: 'https://example.invalid/schema',
  state: 'active',
  traits: { email: 'fixture@example.invalid' },
  ...overrides,
});

interface SchemaFixture {
  $id: string;
  properties: {
    traits: { properties: Record<string, unknown>; required: string[] };
  };
}
const agentSchema = JSON.parse(
  fs.readFileSync(
    new URL('../../infra/ory/identity-schema.json', import.meta.url),
    'utf8',
  ),
) as SchemaFixture;
const humanSchema = JSON.parse(
  fs.readFileSync(
    new URL('../../infra/ory/human-identity-schema.json', import.meta.url),
    'utf8',
  ),
) as SchemaFixture;
const legacySchema = structuredClone(agentSchema);
legacySchema.$id = 'https://schemas.themolt.net/agent.json';
legacySchema.properties.traits.properties.voucher_code = {
  description:
    'Single-use voucher code from an existing registered agent (web-of-trust gate)',
  maxLength: 64,
  minLength: 1,
  title: 'Voucher Code',
  type: 'string',
};
legacySchema.properties.traits.required.push('voucher_code');

describe('explicit schema mapping', () => {
  const modern = { sourceId: 'source-agent', targetId: 'moltnet_agent' };
  const legacy = {
    sourceId: 'source-legacy',
    targetId: 'moltnet_agent',
    migration: 'legacy-agent-v1-to-v2' as const,
  };

  it('allows complete modern and legacy mappings to the same target', () => {
    const mappings = planSchemaMappings(
      [modern.sourceId, legacy.sourceId, modern.sourceId],
      [modern, legacy],
    );
    expect([...mappings.values()]).toEqual([modern, legacy]);
    verifySchemaMapping(modern, agentSchema, structuredClone(agentSchema));
    verifySchemaMapping(
      { sourceId: 'source-human', targetId: 'moltnet_human' },
      humanSchema,
      structuredClone(humanSchema),
    );
    verifySchemaMapping(legacy, legacySchema, agentSchema);
  });

  it.each([
    undefined,
    [],
    [modern, modern],
    [{ ...modern, sourceId: 'unknown-source' }],
    [{ ...modern, targetId: '' }],
    [{ ...modern, migration: 'ignore-schema' }],
    [{ ...modern, ignoreDifferences: true }],
  ])('rejects missing, duplicate or unknown mapping input %#', (input) => {
    expect(() => planSchemaMappings([modern.sourceId], input)).toThrow();
  });

  it('requires exact definitions and deliberate hash-pinned legacy opt-in', () => {
    expect(() =>
      verifySchemaMapping(modern, legacySchema, agentSchema),
    ).toThrow();
    expect(() =>
      verifySchemaMapping(legacy, agentSchema, agentSchema),
    ).toThrow();
    expect(() =>
      verifySchemaMapping(legacy, legacySchema, humanSchema),
    ).toThrow();
    const changed = structuredClone(legacySchema);
    changed.$id += '?changed';
    expect(() => verifySchemaMapping(legacy, changed, agentSchema)).toThrow();
    const changedTarget = structuredClone(agentSchema);
    changedTarget.properties.traits.required = [];
    expect(() =>
      verifySchemaMapping(legacy, legacySchema, changedTarget),
    ).toThrow();
    expect(() =>
      verifySchemaMapping(modern, changedTarget, changedTarget),
    ).toThrow();
    const changedHuman = structuredClone(humanSchema);
    changedHuman.$id += '?changed';
    expect(() =>
      verifySchemaMapping(modern, changedHuman, humanSchema),
    ).toThrow();
  });

  it('changes only modern schema IDs, preserving all existing credential semantics', () => {
    const original = identity({ schema_id: modern.sourceId });
    const before = structuredClone(original);
    expect(importMappedIdentity(original, modern, false)).toEqual({
      ...importIdentity(original, false),
      schema_id: modern.targetId,
    });
    expect(original).toEqual(before);
  });

  it('removes only the legacy voucher, retaining key bytes and inactive reenrolment', () => {
    const original = identity({
      schema_id: legacy.sourceId,
      traits: {
        public_key: 'ed25519:fixture-key',
        voucher_code: 'retired-proof',
      },
      metadata_public: { purpose: 'fixture' },
      credentials: {
        password: {
          type: 'password',
          config: { hashed_password: 'fixture-hash' },
        },
        oidc: {
          type: 'oidc',
          config: {
            providers: [{ provider: 'github', subject: 'fixture-subject' }],
          },
        },
        totp: { type: 'totp', config: { fixture: 'reenrol' } },
      },
    });
    const before = structuredClone(original);
    expect(() => importMappedIdentity(original, legacy, false)).toThrow();
    const body = importMappedIdentity(original, legacy, true);
    expect(body).toEqual({
      ...importIdentity(original, true),
      schema_id: legacy.targetId,
      traits: { public_key: 'ed25519:fixture-key' },
    });
    expect(body.state).toBe('inactive');
    const readback = JSON.parse(
      JSON.stringify({ ...body, id: sourceId }),
    ) as Identity;
    expect(importIdentity(readback, false)).toEqual(body);
    expect(original).toEqual(before);
  });

  it.each([
    {
      public_key: 'fixture-key',
      voucher_code: 'retired-proof',
      unexpected: 'drop-me',
    },
    { public_key: 'fixture-key' },
    { voucher_code: 'retired-proof' },
  ])('rejects unexpected or missing legacy traits %#', (traits) => {
    expect(() =>
      importMappedIdentity(
        identity({ schema_id: legacy.sourceId, traits }),
        legacy,
        false,
      ),
    ).toThrow();
  });
});

describe('source GET-only transport', () => {
  it('checks the effective Request method before calling fetch', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response());
    vi.stubGlobal('fetch', fetch);
    try {
      const url = 'https://fixture.projects.oryapis.com/';
      const transport = configuration(url, true).fetchApi;
      expect(transport).toBeDefined();
      if (!transport) throw new Error('Missing fixture transport');
      const post = new Request(url, { method: 'POST' });
      expect(() => transport(post)).toThrow();
      expect(fetch).not.toHaveBeenCalled();
      await transport(new Request(url, { method: 'GET' }));
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(() => transport(new Request(url), { method: 'POST' })).toThrow();
      expect(fetch).toHaveBeenCalledTimes(1);
      await transport(post, { method: 'get' });
      expect(fetch).toHaveBeenCalledTimes(2);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('encrypted mapping receipt outlet', () => {
  it.each(['0', '1', '2', '-1', '3.5', '', '9007199254740992'])(
    'rejects invalid descriptor %s',
    (value) => {
      expect(() => mappingDescriptor([`--mapping-fd=${value}`])).toThrow();
    },
  );

  it('rejects duplicate, closed and regular-file descriptors', () => {
    expect(() =>
      mappingDescriptor(['--mapping-fd=3', '--mapping-fd=4']),
    ).toThrow();
    vi.mocked(fs.fstatSync).mockImplementationOnce(() => {
      throw new Error('closed fixture descriptor');
    });
    expect(() => mappingDescriptor(['--mapping-fd=3'])).toThrow();
    vi.mocked(fs.fstatSync).mockReturnValue({
      isFIFO: () => false,
      isSocket: () => false,
    } as fs.Stats);
    expect(() => mappingDescriptor(['--mapping-fd=3'])).toThrow();
  });

  it.each(['pipe', 'socket'])('accepts an already-open %s', (kind) => {
    vi.mocked(fs.fstatSync).mockReturnValue({
      isFIFO: () => kind === 'pipe',
      isSocket: () => kind === 'socket',
    } as fs.Stats);
    expect(mappingDescriptor(['--mapping-fd=3'])).toBe(3);
  });

  it('emits only old/new UUIDs and propagates write failure', () => {
    writeMappingReceipt(3, sourceId, agentId);
    expect(fs.writeFileSync).toHaveBeenLastCalledWith(
      3,
      `${JSON.stringify({ old_id: sourceId, new_id: agentId })}\n`,
    );
    vi.mocked(fs.writeFileSync).mockImplementationOnce(() => {
      throw new Error('closed fixture encryption pipe');
    });
    expect(() => writeMappingReceipt(3, sourceId, agentId)).toThrow();
    expect(() => writeMappingReceipt(3, 'not-a-uuid', agentId)).toThrow();
  });

  it('preserves behavior without the optional descriptor', () => {
    expect(mappingDescriptor([])).toBeUndefined();
    vi.mocked(fs.writeFileSync).mockClear();
    writeMappingReceipt(undefined, sourceId, agentId);
    expect(fs.writeFileSync).not.toHaveBeenCalled();
  });

  it('writes a receipt through a real inherited pipe without command output', () => {
    const script = `
      import { mappingDescriptor, writeMappingReceipt } from ${JSON.stringify(new URL('../src/ory-transfer.ts', import.meta.url).href)};
      writeMappingReceipt(mappingDescriptor(['--mapping-fd=3']), '${sourceId}', '${agentId}');
    `;
    const result = spawnSync(
      process.execPath,
      ['--import', 'tsx', '--input-type=module', '-e', script],
      {
        cwd: fileURLToPath(new URL('../../', import.meta.url)),
        env: { PATH: process.env.PATH },
        stdio: ['ignore', 'pipe', 'pipe', 'pipe'],
        encoding: 'utf8',
        timeout: 10_000,
      },
    );
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(result.stdout).toBe('');
    expect(result.stderr).toBe('');
    expect(result.output[3]).toBe(
      `${JSON.stringify({ old_id: sourceId, new_id: agentId })}\n`,
    );
  });
});

describe('command output privacy', () => {
  it.each([
    ['invalid JSON', '{private-fixture-input', []],
    ['unknown option', 'private-fixture-input', ['--unknown']],
    [
      'invalid source',
      JSON.stringify({
        sourceUrl: 'https://fixture.invalid',
        sourceToken: 'private-fixture-input',
        // secretlint-disable-next-line @secretlint/secretlint-rule-database-connection-string -- Synthetic DSN verifies error redaction.
        databaseUrl: 'postgresql://fixture:private-fixture-input@127.0.0.1/db',
        traits: { email: 'private-fixture-input' },
        hashed_password: 'private-fixture-input',
      }),
      [],
    ],
  ])('suppresses sensitive input on %s', (_name, input, args) => {
    const result = spawnSync(
      process.execPath,
      [
        '--import',
        'tsx',
        fileURLToPath(new URL('../src/ory-transfer.ts', import.meta.url)),
        ...args,
      ],
      {
        cwd: fileURLToPath(new URL('../../', import.meta.url)),
        env: { PATH: process.env.PATH },
        input,
        encoding: 'utf8',
        timeout: 10_000,
      },
    );
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
    expect(JSON.parse(result.stdout)).toEqual({
      failed: true,
      phase: 'input',
      detailsSuppressed: true,
      keepTargetQuarantined: true,
    });
    expect(result.stderr).toBe('');
    expect(result.stdout).not.toContain('private-fixture-input');
  });
});

describe('credential transfer', () => {
  it('retains login hashes, provider subjects and verified addresses without provider tokens', () => {
    const body = importIdentity(
      identity({
        external_id: 'durable-fixture',
        metadata_admin: { purpose: 'fixture' },
        credentials: {
          password: {
            type: 'password',
            config: { hashed_password: 'fixture-hash' },
          },
          oidc: {
            type: 'oidc',
            config: {
              providers: [
                {
                  provider: 'github',
                  subject: 'fixture-subject',
                  initial_access_token: 'discard-me',
                },
              ],
            },
          },
        },
        verifiable_addresses: [
          {
            id: staleId,
            value: 'fixture@example.invalid',
            via: 'email',
            verified: true,
            status: 'completed',
          },
        ],
      }),
      false,
    );
    expect(body.external_id).toBe('durable-fixture');
    expect(body.metadata_admin).toEqual({ purpose: 'fixture' });
    expect(body.credentials?.password?.config?.hashed_password).toBe(
      'fixture-hash',
    );
    expect(body.credentials?.oidc?.config?.providers).toEqual([
      {
        provider: 'github',
        subject: 'fixture-subject',
        organization: undefined,
        use_auto_link: undefined,
      },
    ]);
    expect(body.verifiable_addresses?.[0]).toMatchObject({
      verified: true,
      status: 'completed',
      value: 'fixture@example.invalid',
    });
    expect(body.verifiable_addresses?.[0].id).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain('discard-me');
  });

  it.each(['totp', 'passkey', 'webauthn', 'lookup_secret', 'saml'] as const)(
    'refuses to silently discard %s; explicit reenrolment keeps the account inactive',
    (type) => {
      const original = identity({
        credentials: { [type]: { type, config: { fixture: 'credential' } } },
      });
      expect(() => importIdentity(original, false)).toThrow();
      const body = importIdentity(original, true);
      expect(body.state).toBe('inactive');
      expect(JSON.stringify(body.credentials)).not.toContain('credential');
      expect(original.state).toBe('active');
    },
  );

  it('does not invent passwords for key-based agents or activate disabled identities', () => {
    const body = importIdentity(
      identity({
        state: 'inactive',
        credentials: { password: { type: 'password', config: {} } },
      }),
      false,
    );
    expect(body.state).toBe('inactive');
    expect(body.credentials?.password).toBeUndefined();
  });
});

describe('application identity bindings', () => {
  const agent: Principal = {
    kind: 'agent',
    id: agentId,
    identity_id: sourceId,
    public_key: 'fixture-public-key',
  };
  const sourceAgent = identity({ traits: { public_key: agent.public_key } });

  it('maps only live bindings and leaves durable identities, stale bindings and pending humans intact', () => {
    const principals = [
      agent,
      {
        kind: 'human' as const,
        id: staleId,
        identity_id: staleId,
        public_key: null,
      },
      {
        kind: 'human' as const,
        id: sourceId,
        identity_id: null,
        public_key: null,
      },
    ];
    const before = structuredClone(principals);
    const plan = planBindings(
      [
        sourceAgent,
        identity({ id: staleId.replace('3333-4333', '4444-4444') }),
      ],
      principals,
    );
    expect(plan).toEqual({
      bindings: [agent],
      unbound: 1,
      stale: 1,
      orphanIdentities: 1,
    });
    expect(principals).toEqual(before);
  });

  it('rejects a source key that differs from the durable agent key', () => {
    expect(() =>
      planBindings(
        [identity({ traits: { public_key: 'different-key' } })],
        [agent],
      ),
    ).toThrow();
  });

  it('rejects one source identity bound to two principals', () => {
    expect(() =>
      planBindings([sourceAgent], [agent, { ...agent, id: staleId }]),
    ).toThrow();
  });

  it('rejects binding a human to an agent identity and duplicate source IDs', () => {
    expect(() =>
      planBindings([sourceAgent], [{ ...agent, kind: 'human' }]),
    ).toThrow();
    expect(() => planBindings([sourceAgent, sourceAgent], [agent])).toThrow();
  });
});

describe('source stability gate', () => {
  it('requires stable identities and permissions by default', () => {
    expect(verifySourceStability(true, true)).toBe(true);
    expect(() => verifySourceStability(true, false)).toThrow();
    expect(() => verifySourceStability(false, true)).toThrow();
  });

  it('reports permission drift in an explicit rehearsal', () => {
    expect(verifySourceStability(true, false, true)).toBe(false);
    expect(verifySourceStability(true, true, true)).toBe(true);
  });

  it('still rejects identity drift during a rehearsal', () => {
    expect(() => verifySourceStability(false, true, true)).toThrow();
    expect(() => verifySourceStability(false, false, true)).toThrow();
  });
});
