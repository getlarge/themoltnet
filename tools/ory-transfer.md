# One-way Ory transfer

Run `node --import tsx tools/src/ory-transfer.ts` from a pinned product checkout.
The default is a read-only plan. `--apply` copies into an empty target and
rebinds the restored application's Kratos IDs. It uses `@ory/client-fetch`.

Run the reviewed tool from its pinned operator checkout, independently of the
runtime archive's source commit. Check the restored application's schema and
identity schemas against that checkout before connecting. No product release
is required to run this operator tool. Plans and errors print only counts and
fixed status fields; they never print identity mappings or input values.

A reviewed operator wrapper supplies JSON on stdin with `sourceUrl`,
`sourceToken`, `kratosAdminUrl`, `kratosPublicUrl`, `ketoReadUrl`, `ketoWriteUrl`,
`databaseUrl`, `databaseSystemId`, `databaseName`, and `schemaMappings`. Never put credentials in
arguments or print the input. Source must be HTTPS Ory Network; target URLs and
PostgreSQL must use verified loopback tunnels to the intended host. Verify the
PostgreSQL system identifier independently before supplying it.

Before apply, quarantine target writers/ingress, stop source writes for the
final copy, retain encrypted backups, and verify matching source/target OPL.
Apply also refuses other clients connected to the target application database.
Identity schemas must pass the explicit mapping checks below. Source requests are GET-only; output
contains counts and fixed phases only. Permissions are compared as complete
sets. Source drift or changed application bindings aborts the transfer.

`schemaMappings` is an array of `{ "sourceId": "...", "targetId": "..." }`
entries covering exactly the observed source schema IDs. Missing, duplicate or
unknown source entries fail before import. Multiple source IDs may map to the
same target. Modern mappings require full source/target definition equality,
including JSON Schema `$id`, against the pinned agent-v2 or human definition.
Registry schema IDs themselves need not match. Plans report only numeric
`mappedSchemas` and `legacyAgentIdentities` alongside the existing counts;
they do not establish matching OPL or authentication acceptance.

Only the known legacy voucher schema may use a migration entry:
`{ "sourceId": "...", "targetId": "...", "migration": "legacy-agent-v1-to-v2" }`.
There is no additional CLI flag. This requires the exact historical source
definition from `b6e477fb3^:infra/ory/identity-schema.json` and exact RC2
agent-v2 target definition: SHA-256 `50a3115c4550735aee5852a9afdbb332faf5fe188ff3c151a3df742d9a74a466`
and `aa589e0ff7dd0b18e34736f46a1d76c589ac68c2e237a31ab21929823e89d358`,
respectively, over compact UTF-8 JSON with recursively sorted object keys and
unchanged array order. It removes only obsolete `traits.voucher_code`, preserves
`public_key` byte-for-byte and existing credential handling, and assigns the
mapped target schema ID. Unexpected trait keys fail; no arbitrary schema
differences are ignored. Source snapshots remain untouched for drift checks;
target readback must match the explicitly transformed body.

For an isolated rehearsal only, `--rehearsal` permits source permission changes
between snapshot and readback, reporting the actual `sourceUnchanged` result.
Source identities must still stay unchanged, and target permissions must match
the copied snapshot exactly. Never promote this rehearsal copy: freeze source
writers and repeat the final transfer from a fresh database restore without
`--rehearsal`.

The released Kratos import API preserves password hashes and OIDC subjects,
but does not accept all credential types. The command rejects unsupported
credential material by default. Only after an explicit re-enrolment decision,
`--reenroll-mfa` omits those credentials and leaves affected target identities
inactive. Verify replacement authentication before reopening those accounts.
Existing inactive identities stay inactive. Sessions and Hydra client secrets
are not copied; agent recovery uses the retained signing keys after relinking.

Every source identity is copied, including identities without an application
binding. Existing stale application bindings and pending NULL bindings are
reported and retained, not silently repaired. Agent keys must match. Only
`agents.identity_id` and `humans.identity_id` are updated, together in a guarded
transaction; durable IDs and keys stay unchanged.

On failure, keep the target quarantined. There is no automatic reset, rollback
of Ory writes, or resume. For a disposable rehearsal, explicitly prepare a new
empty target before retrying. After an uncertain database commit, inspect the
bindings before any action. Successful transfer still requires application,
permission, human-login and real-agent recovery smoke tests before admission.
Live operator procedures and target inventory are maintained privately.

For retained recovery evidence, pass `--mapping-fd=3` with descriptor 3 already
opened by the reviewed operator wrapper as a pipe to existing `age` encryption
with the reviewed public recipient. The descriptor must be at least 3 and refer
to a pipe or socket; regular files, stdout and stderr are rejected. The tool
manages no encryption keys, paths or encryption processes. Without the flag,
the mapping remains in memory only, preserving the original behavior.

The receipt is newline-delimited JSON containing only `old_id` and `new_id` UUIDs
for each returned identity creation, emitted before readback or further writes.
It may be partial and does not itself prove readback, relinking, successful
transfer, login or Owner linkage. A receipt write failure aborts the transfer
and leaves the target quarantined. The wrapper must verify both tool and
encryption process success and retain the encrypted receipt before admission.
Do not infer mappings from email or `external_id`, or print receipts to logs.
