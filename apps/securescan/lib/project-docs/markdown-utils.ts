/** Strip YAML frontmatter from Docusaurus / MDX files */
export function stripFrontmatter(content: string): string {
  if (!content.startsWith("---\n")) return content;
  const end = content.indexOf("\n---\n", 4);
  if (end === -1) return content;
  return content.slice(end + 5);
}

export function extractTitle(content: string, fallback: string): string {
  const body = stripFrontmatter(content);
  const match = body.match(/^#\s+(.+?)\s*$/m);
  if (!match) return fallback;
  const title = match[1].trim();
  return title.length > 52 ? `${title.slice(0, 49)}…` : title;
}
