import { describe, expect, it } from "vitest";
import {
  assignCategory,
  assignSubcategory,
  buildDocCatalog,
} from "@/lib/project-docs/categories";
import { resolveDocPath } from "@/lib/project-docs/reader";
import { getMonorepoRoot } from "@/lib/project-docs/monorepo-root";
import { stripFrontmatter } from "@/lib/project-docs/markdown-utils";

describe("project-docs", () => {
  it("resolves monorepo root from securescan cwd", () => {
    const root = getMonorepoRoot();
    expect(root).toMatch(/cybersecurity$/);
  });

  it("assigns categories by path", () => {
    expect(assignCategory("PROJECT.md")).toBe("root");
    expect(assignCategory("cybersec-startup/BUSINESS_PLAN.md")).toBe("b");
    expect(assignCategory(".cursor/adr/001-cybersec-startup-workspace.md")).toBe("root");
    expect(assignCategory("security-portfolio/README.md")).toBe("k");
    expect(assignCategory("apps/securescan/docs/ARCHITECTURE.md")).toBe("j");
  });

  it("assigns subcategories for sales mocks", () => {
    expect(assignSubcategory(".cursor/sales/mock-customers/mock-4-1.md").label).toBe(
      "DevSecOps Mocks (4.x)"
    );
    expect(assignSubcategory(".cursor/sales/templates/proposal-template.md").label).toBe(
      "Outreach & Proposals"
    );
  });

  it("deduplicates docusaurus sales mirror", () => {
    const catalog = buildDocCatalog();
    const paths = catalog.groups.flatMap((g) =>
      g.subcategories.flatMap((s) => s.docs.map((d) => d.path))
    );
    expect(paths.some((p) => p.startsWith("apps/learn/docs/sales/"))).toBe(false);
    expect(paths.filter((p) => p.includes("mock-4-1"))).toHaveLength(1);
  });

  it("groups catalog with subcategories", () => {
    const catalog = buildDocCatalog();
    const sales = catalog.groups.find((g) => g.category.id === "k");
    expect(sales).toBeDefined();
    expect(sales!.subcategories.length).toBeGreaterThan(1);
    const mock4 = sales!.subcategories.find((s) => s.id === "mock-4");
    expect(mock4?.docs.some((d) => d.title.includes("MOCK-4.1"))).toBe(true);
  });

  it("rejects path traversal", () => {
    expect(resolveDocPath("../../../etc/passwd")).toBeNull();
    expect(resolveDocPath("cybersec-startup/../../package.json")).toBeNull();
  });

  it("resolves valid markdown paths", () => {
    const resolved = resolveDocPath("PROJECT.md");
    expect(resolved).not.toBeNull();
    expect(resolved!.endsWith("PROJECT.md")).toBe(true);
  });

  it("strips yaml frontmatter", () => {
    const input = "---\ntitle: Foo\n---\n\n# Hello";
    expect(stripFrontmatter(input)).toBe("\n# Hello");
  });
});
