import { createConformanceRule } from '@nx/conformance';

import { findViolations } from '../check-node-toolchain';
import { workspaceFiles } from './workspace-files';

export default createConformanceRule({
  name: 'node-toolchain',
  category: 'consistency',
  description: 'Keep Node.js toolchain pins aligned with .tool-versions.',
  implementation: async (context) => ({
    severity: 'high',
    details: {
      violations: findViolations(
        workspaceFiles(context),
        (file) => context.tree.read(file, 'utf8') ?? '',
      ).map(({ file, message }) => ({
        file: file.replace(/:\d+$/, ''),
        message: `${file}: ${message}`,
      })),
    },
  }),
});
