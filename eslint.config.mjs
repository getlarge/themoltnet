import eslint from '@eslint/js';
import nxPlugin from '@nx/eslint-plugin';
import * as jsoncParser from 'jsonc-eslint-parser';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';
import globals from 'globals';

// Keep the existing rule namespace so inline suppressions and project
// overrides survive the switch to the ESLint 10-compatible implementation.
export const accessibilityConfig = {
  ...jsxA11y.configs.recommended,
  plugins: { 'jsx-a11y': jsxA11y },
  rules: Object.fromEntries(
    Object.entries(jsxA11y.configs.recommended.rules).map(([name, value]) => [
      name.replace('jsx-a11y-x/', 'jsx-a11y/'),
      value,
    ]),
  ),
};

export const jsonConfig = {
  files: ['**/*.json', '**/*.jsonc'],
  languageOptions: {
    parser: jsoncParser,
    parserOptions: { jsonSyntax: 'JSONC' },
  },
  plugins: {
    workspace: {
      rules: {
        'no-duplicate-json-keys': {
          meta: {
            type: 'problem',
            schema: [],
            messages: {
              duplicate:
                'Duplicate JSON key "{{key}}"; formatting can silently discard the overwritten value.',
            },
          },
          create(context) {
            return {
              JSONObjectExpression(node) {
                const seen = new Set();
                for (const property of node.properties) {
                  const key = String(
                    property.key.type === 'JSONIdentifier'
                      ? property.key.name
                      : property.key.value,
                  );
                  if (seen.has(key)) {
                    context.report({
                      node: property.key,
                      messageId: 'duplicate',
                      data: { key },
                    });
                  }
                  seen.add(key);
                }
              },
            };
          },
        },
      },
    },
  },
  rules: { 'workspace/no-duplicate-json-keys': 'error' },
};

export const moduleBoundaryOptions = {
  enforceBuildableLibDependency: false,
  allow: [],
  depConstraints: [
    // Apps may depend on anything except other apps and tools.
    {
      sourceTag: 'type:app',
      onlyDependOnLibsWithTags: [
        'type:feature',
        'type:runtime',
        'type:sandbox',
        'type:data-access',
        'type:client',
        'type:ui',
        'type:util',
      ],
    },
    // Features (domain services) may depend on lower layers only.
    {
      sourceTag: 'type:feature',
      onlyDependOnLibsWithTags: [
        'type:feature',
        'type:data-access',
        'type:client',
        'type:util',
      ],
    },
    // Runtime libs (agent runtime, bootstrap, pi-extension) may use
    // features and lower; bootstrap legitimately needs data-access.
    {
      sourceTag: 'type:runtime',
      onlyDependOnLibsWithTags: [
        'type:feature',
        'type:runtime',
        'type:sandbox',
        'type:data-access',
        'type:client',
        'type:util',
      ],
    },
    // Sandbox backends are infrastructure leaves. They may share sandbox
    // implementation code and depend on portable utilities, but not on agent
    // runtimes, applications, or domain services.
    {
      sourceTag: 'type:sandbox',
      onlyDependOnLibsWithTags: ['type:sandbox', 'type:util'],
    },
    // Data-access is leaf-ish: only utils.
    {
      sourceTag: 'type:data-access',
      onlyDependOnLibsWithTags: ['type:util'],
    },
    // UI libs may depend on UI, clients, and utils.
    {
      sourceTag: 'type:ui',
      onlyDependOnLibsWithTags: ['type:ui', 'type:client', 'type:util'],
    },
    // Public API clients (sdk, api-client, cli, legreffier) may depend
    // on utils, other clients, and ui (the design-system has CLI/React
    // surfaces consumed by interactive CLIs).
    {
      sourceTag: 'type:client',
      onlyDependOnLibsWithTags: ['type:client', 'type:ui', 'type:util'],
    },
    // Utils are leaves — they depend only on other utils.
    {
      sourceTag: 'type:util',
      onlyDependOnLibsWithTags: ['type:util'],
    },
    // Tools is a leaf — internal CLIs may consume anything but
    // nothing depends on them (enforced by tools NOT being in any
    // other rule's onlyDependOnLibsWithTags list).
    {
      sourceTag: 'type:tool',
      onlyDependOnLibsWithTags: [
        'type:feature',
        'type:runtime',
        'type:sandbox',
        'type:data-access',
        'type:client',
        'type:util',
      ],
    },
    // Browser code cannot pull in server-only libs, nor server-only
    // npm packages. Banned externals are picked to surface the most
    // common foot-guns (Node servers, DB drivers, server frameworks,
    // workflow engines). Add to the list as new server deps appear.
    {
      sourceTag: 'platform:browser',
      onlyDependOnLibsWithTags: ['platform:browser', 'platform:isomorphic'],
      bannedExternalImports: [
        'fastify',
        '@fastify/*',
        'pg',
        'pg-pool',
        'drizzle-orm',
        'drizzle-orm/*',
        '@dbos-inc/*',
        '@ory/client',
        '@earendil-works/pi-*',
        '@earendil-works/pi-*/*',
      ],
    },
    // Server code cannot pull in browser-only libs nor browser-only
    // npm packages. `react` is intentionally NOT banned — Ink-based
    // CLIs render React in a terminal. `react-dom` is the real
    // browser marker.
    {
      sourceTag: 'platform:server',
      onlyDependOnLibsWithTags: ['platform:server', 'platform:isomorphic'],
      bannedExternalImports: ['react-dom', 'react-dom/*'],
    },
    // CLI binaries can use server, cli, extension, and isomorphic libs.
    // (agent-daemon is a CLI app that drives the Pi runtime.)
    {
      sourceTag: 'platform:cli',
      onlyDependOnLibsWithTags: [
        'platform:cli',
        'platform:server',
        'platform:extension',
        'platform:isomorphic',
      ],
    },
    // Pi extension code may reach for CLI/server libraries exposed to its
    // extension context. Sandbox backends are classified independently.
    {
      sourceTag: 'platform:extension',
      onlyDependOnLibsWithTags: [
        'platform:extension',
        'platform:cli',
        'platform:server',
        'platform:isomorphic',
      ],
    },
    // Isomorphic libs may only depend on other isomorphic libs and
    // must not pull in platform-specific npm packages (server
    // frameworks, DB drivers, browser renderers, etc).
    {
      sourceTag: 'platform:isomorphic',
      onlyDependOnLibsWithTags: ['platform:isomorphic'],
      bannedExternalImports: [
        'fastify',
        '@fastify/*',
        'pg',
        'pg-pool',
        'drizzle-orm',
        'drizzle-orm/*',
        '@dbos-inc/*',
        '@ory/client',
        'react-dom',
        'react-dom/*',
      ],
    },
  ],
};

export function createNxDependencyChecksConfig(options = {}) {
  return {
    files: ['**/*.json'],
    plugins: {
      '@nx': nxPlugin,
    },
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          ignoredFiles: [
            '{projectRoot}/eslint.config.{js,cjs,mjs,ts,cts,mts}',
            '{projectRoot}/vite.config.{js,ts,mjs,mts}',
            '{projectRoot}/vitest.config.{js,ts,mjs,mts}',
            '{projectRoot}/vitest.setup.{js,ts,mjs,mts}',
            '{projectRoot}/openapi-ts.config.{js,ts,mjs,mts}',
            '{projectRoot}/drizzle.config.{js,ts,mjs,mts}',
            '{projectRoot}/**/*.spec.{js,jsx,ts,tsx,mjs}',
            '{projectRoot}/__tests__/**',
            '{projectRoot}/demo/**',
            '{projectRoot}/scripts/**',
          ],
          ...options,
        },
      ],
    },
    languageOptions: {
      parser: jsoncParser,
    },
  };
}

export default tseslint.config(
  // Global ignores (replaces .eslintignore and ignorePatterns)
  {
    ignores: [
      '**/dist/**',
      '**/out-tsc/**',
      '**/node_modules/**',
      '**/.vitepress/cache/**',
      // Local Node-RED dev userDir created by the dev runner (runtime artifact).
      '**/.node-red-dev/**',
      '**/src/generated/**',
      'infra/ory/permissions.ts',
      // Standalone node dev script (spins up a local Node-RED for the
      // node-red-contrib-core nodes); not part of the typed source graph.
      '**/scripts/dev.mjs',
      // Standalone node dev scripts that regenerate the vendored GTFOBins
      // dataset and refresh the grammar wasm; not part of the typed source
      // graph.
      '**/scripts/generate-gtfobins.mjs',
      '**/scripts/sync-wasm.mjs',
    ],
  },

  // Preserve the ESLint 9 policy while upgrading the engine. These three
  // rules joined recommended in v10; adopting them is a separate policy change.
  {
    ...eslint.configs.recommended,
    rules: {
      ...eslint.configs.recommended.rules,
      'no-unassigned-vars': 'off',
      'no-useless-assignment': 'off',
      'preserve-caught-error': 'off',
    },
  },
  ...tseslint.configs.recommended,
  jsonConfig,

  // Plain JavaScript files are Node scripts and configs; TypeScript resolves
  // globals itself, but JS needs them declared for no-undef.
  {
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    languageOptions: {
      globals: globals.node,
    },
  },

  // The published CLI bootstrap and install hook run as CommonJS on Node >=18.
  // JSON-aware project inference must not impose ESM on these entry points.
  {
    files: ['packages/cli/bin/moltnet.js', 'packages/cli/install.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },

  // Workspace boundary rules — driven by Nx project tags declared in each
  // package.json `nx.tags` block. Tag dimensions:
  //   type:     app | feature | runtime | data-access | client | ui | util | tool
  //   scope:    identity | diary | crypto | agent | task | platform | public | tooling | shared
  //   platform: server | browser | cli | extension | isomorphic
  //
  // Rules below encode the layered architecture. The lang:go tag exists for Go
  // projects (handled by golangci-lint depguard, not this rule).
  {
    files: [
      'apps/*/src/**/*.ts',
      'apps/*/src/**/*.tsx',
      'libs/*/src/**/*.ts',
      'libs/*/src/**/*.tsx',
      'tools/src/**/*.ts',
      'packages/*/src/**/*.ts',
      'packages/*/src/**/*.tsx',
      // Project-local flat configs resolve patterns from the project root.
      'src/**/*.ts',
      'src/**/*.tsx',
    ],
    plugins: {
      '@nx': nxPlugin,
    },
    rules: {
      '@nx/enforce-module-boundaries': ['error', moduleBoundaryOptions],
    },
  },

  // E2E projects are intentionally bound to their app project. Keep the
  // exception narrow: daemon e2e may import daemon app internals only through
  // npm-scope subpaths, while relative cross-project imports remain forbidden.
  {
    files: ['apps/agent-daemon-e2e/src/**/*.ts'],
    plugins: {
      '@nx': nxPlugin,
    },
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          ...moduleBoundaryOptions,
          allow: [...moduleBoundaryOptions.allow, '@themoltnet/agent-daemon/*'],
        },
      ],
    },
  },

  // All TypeScript files — shared rules
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
      ],
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      // One import statement per module; a separate `import type` is allowed.
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
      'no-console': 'warn',
      'no-async-promise-executor': 'error',
      'no-promise-executor-return': 'error',
      'no-return-await': 'error',
    },
  },

  // Source files — type-checked rules (stricter)
  {
    files: [
      'libs/*/src/**/*.ts',
      'libs/*/src/**/*.tsx',
      'apps/*/src/**/*.ts',
      'apps/*/src/**/*.tsx',
      // Project-local flat configs resolve patterns from the project root.
      'src/**/*.ts',
      'src/**/*.tsx',
    ],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/require-await': 'warn',
      '@typescript-eslint/no-unnecessary-type-assertion': 'warn',
      '@typescript-eslint/no-redundant-type-constituents': 'warn',
      '@typescript-eslint/return-await': ['error', 'in-try-catch'],
      '@typescript-eslint/no-base-to-string': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
      ],
      'no-return-await': 'off',
    },
  },

  // Packages that need relaxed unsafe-* rules (auto-instrumentation, TypeBox, React)
  {
    files: [
      'libs/observability/src/**/*.ts',
      'libs/models/src/**/*.ts',
      'libs/pi-extension/src/**/*.ts',
    ],
    rules: {
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unsafe-enum-comparison': 'off',
    },
  },

  // Forbid direct process.env access in source files — use config module instead
  {
    files: [
      'libs/*/src/**/*.ts',
      'libs/*/src/**/*.tsx',
      'apps/*/src/**/*.ts',
      'apps/*/src/**/*.tsx',
      // Project-local flat configs resolve patterns from the project root.
      'src/**/*.ts',
      'src/**/*.tsx',
    ],
    ignores: ['**/config.ts', 'libs/pi-extension/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "MemberExpression[object.name='process'][property.name='env']",
          message:
            'Use the config module instead of accessing process.env directly.',
        },
      ],
    },
  },

  // React hooks rules for TSX files
  {
    files: ['**/*.tsx'],
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },

  // Test files — relaxed rules
  {
    files: [
      '**/__tests__/**/*.ts',
      '**/__tests__/**/*.tsx',
      '**/*.spec.ts',
      '**/*.spec.tsx',
    ],
    rules: {
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
);
