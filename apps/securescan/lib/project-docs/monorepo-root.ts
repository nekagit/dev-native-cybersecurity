import path from "node:path";

/** Resolve monorepo root whether cwd is apps/securescan or repo root */
export function getMonorepoRoot(): string {
  const cwd = process.cwd();
  if (cwd.endsWith(`${path.sep}apps${path.sep}securescan`)) {
    return path.resolve(cwd, "../..");
  }
  return cwd;
}
