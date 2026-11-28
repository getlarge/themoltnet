import { createConformanceRule } from '@nx/conformance';

import { findViolations } from '../check-test-conventions';
import { workspaceFiles } from './workspace-files';

export default createConformanceRule({
  name: 'test-conventions',
  category: 'consistency',
  description: 'Keep tests and support code in the established project layout.',
  implementation: async (context) => ({
    severity: 'medium',
    details: {
      violations: findViolations(
        workspaceFiles(context),
        (file) => context.tree.read(file, 'utf8') ?? '',
      ).map(({ file, rule }) => ({ file, message: rule })),
    },
  }),
});
