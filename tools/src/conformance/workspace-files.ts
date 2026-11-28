import type { ConformanceRuleContext } from '@nx/conformance';

/** Include root files as well as project files; omit deleted working-tree files. */
export function workspaceFiles({
  tree,
  fileMapCache,
}: Pick<ConformanceRuleContext, 'tree' | 'fileMapCache'>): string[] {
  const { nonProjectFiles, projectFileMap } = fileMapCache.fileMap;
  return [
    ...new Set(
      [...nonProjectFiles, ...Object.values(projectFileMap).flat()].map(
        ({ file }) => file,
      ),
    ),
  ].filter((file) => tree.exists(file));
}
