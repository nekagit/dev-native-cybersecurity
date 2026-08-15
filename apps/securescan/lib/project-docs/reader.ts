import fs from "node:fs";
import path from "node:path";
import { getMonorepoRoot } from "./monorepo-root";
import { stripFrontmatter } from "./markdown-utils";

export { stripFrontmatter };

const ALLOWED_PREFIXES = [
  "PROJECT.md",
  "cybersec-startup/",
  ".cursor/adr/",
  ".cursor/sales/",
  "security-portfolio/",
  "apps/learn/docs/",
  "apps/securescan/docs/",
];

export function resolveDocPath(relativePath: string): string | null {
  const root = getMonorepoRoot();
  const normalized = relativePath.replace(/\\/g, "/").replace(/^\/+/, "");

  if (normalized.includes("..")) return null;
  if (!normalized.endsWith(".md")) return null;

  const allowed = ALLOWED_PREFIXES.some(
    (p) => normalized === p.replace(/\/$/, "") || normalized.startsWith(p)
  );
  if (!allowed) return null;

  const full = path.resolve(root, normalized);
  if (!full.startsWith(root + path.sep) && full !== path.join(root, normalized)) {
    return null;
  }
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) return null;

  return full;
}

export function readDocContent(relativePath: string): { path: string; content: string } | null {
  const full = resolveDocPath(relativePath);
  if (!full) return null;

  const raw = fs.readFileSync(full, "utf8");
  return {
    path: relativePath.replace(/\\/g, "/"),
    content: stripFrontmatter(raw),
  };
}
