import fs from "node:fs";
import path from "node:path";
import { getMonorepoRoot } from "./monorepo-root";
import { extractTitle } from "./markdown-utils";
import {
  CATEGORY_ORDER,
  DOC_CATEGORIES,
  type DocCategory,
  type DocCategoryId,
} from "./category-meta";

export type { DocCategory, DocCategoryId } from "./category-meta";
export { DOC_CATEGORIES, CATEGORY_ORDER } from "./category-meta";

/** Canonical sources only — no duplicate Docusaurus sales mirror */
const SCAN_ROOTS = [
  "PROJECT.md",
  "cybersec-startup",
  ".cursor/adr",
  ".cursor/sales",
  "security-portfolio",
  "apps/learn/docs",
  "apps/securescan/docs",
] as const;

const EXCLUDED_PREFIXES = ["apps/learn/docs/sales/"];

const STARTUP_CATEGORY: Record<string, DocCategoryId> = {
  "STEP_BY_STEP_GUIDE.md": "a",
  "BUSINESS_PLAN.md": "b",
  "GTM_STRATEGY.md": "h",
  "SERVICES_CATALOG.md": "c",
  "PRODUCTS_CATALOG.md": "d",
  "LEARNING_ROADMAP.md": "e",
  "CERTIFICATIONS.md": "f",
  "TOOLS_AND_STACK.md": "g",
  "Nenad.md": "i",
  "Ugur.md": "i",
};

const LEARN_DIR_CATEGORY: Record<string, DocCategoryId> = {
  intro: "a",
  business: "b",
  services: "c",
  products: "d",
  "learning-roadmap": "e",
  certifications: "f",
  tools: "g",
  gtm: "h",
  team: "i",
  securescan: "j",
};

const SUBCATEGORY_SORT: Record<string, number> = {
  project: 0,
  adr: 1,
  canonical: 0,
  playbook: 0,
  "mock-index": 1,
  "mock-1": 2,
  "mock-2": 3,
  "mock-3": 4,
  "mock-4": 5,
  templates: 6,
  samples: 7,
  proposals: 8,
  checklists: 9,
  portfolio: 10,
  "build-course": 0,
  "app-docs": 1,
  course: 2,
  general: 99,
};

export type DocEntry = {
  path: string;
  title: string;
  categoryId: DocCategoryId;
  subcategoryId: string;
  subcategoryLabel: string;
};

export type DocSubcategoryGroup = {
  id: string;
  label: string;
  docs: DocEntry[];
};

export type DocCategoryGroup = {
  category: DocCategory;
  subcategories: DocSubcategoryGroup[];
  total: number;
};

export type DocCatalog = {
  groups: DocCategoryGroup[];
  total: number;
};

function walkMdFiles(dir: string, root: string, out: string[]) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      walkMdFiles(full, root, out);
    } else if (entry.name.endsWith(".md")) {
      out.push(path.relative(root, full).split(path.sep).join("/"));
    }
  }
}

function shouldInclude(relativePath: string): boolean {
  const normalized = relativePath.replace(/\\/g, "/");
  return !EXCLUDED_PREFIXES.some((p) => normalized.startsWith(p));
}

function titleFromPath(relativePath: string): string {
  const base = path.basename(relativePath, ".md");
  return base.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function readTitle(root: string, relativePath: string): string {
  try {
    const snippet = fs.readFileSync(path.join(root, relativePath), "utf8").slice(0, 900);
    return extractTitle(snippet, titleFromPath(relativePath));
  } catch {
    return titleFromPath(relativePath);
  }
}

export function assignSubcategory(
  relativePath: string
): { id: string; label: string } {
  const n = relativePath.replace(/\\/g, "/");

  if (n === "PROJECT.md") {
    return { id: "project", label: "Project Index" };
  }
  if (n.startsWith(".cursor/adr/")) {
    return { id: "adr", label: "Architecture Decisions" };
  }
  if (n.startsWith("cybersec-startup/")) {
    return { id: "canonical", label: "Canonical Playbooks" };
  }
  if (n.startsWith("apps/learn/docs/securescan/")) {
    return { id: "build-course", label: "Build Guide" };
  }
  if (n.startsWith("apps/learn/docs/")) {
    return { id: "course", label: "Course Chapters" };
  }
  if (n.startsWith("apps/securescan/docs/")) {
    return { id: "app-docs", label: "Technical Docs" };
  }

  if (n.startsWith(".cursor/sales/mock-customers/")) {
    const base = path.basename(n, ".md");
    if (base === "index") {
      return { id: "mock-index", label: "Mock Client Index" };
    }
    const series = base.match(/^mock-(\d+)/)?.[1];
    const seriesLabels: Record<string, string> = {
      "1": "App Security Mocks (1.x)",
      "2": "Retainer Mocks (2.x)",
      "3": "Specialized Mocks (3.x)",
      "4": "DevSecOps Mocks (4.x)",
    };
    return {
      id: `mock-${series ?? "1"}`,
      label: seriesLabels[series ?? "1"] ?? "Mock Clients",
    };
  }

  if (n.startsWith(".cursor/sales/templates/")) {
    return { id: "templates", label: "Outreach & Proposals" };
  }
  if (
    n.endsWith("CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md") ||
    n.endsWith("MOCK_CUSTOMERS.md")
  ) {
    return { id: "playbook", label: "Sales Playbook" };
  }
  if (n.startsWith(".cursor/sales/")) {
    return { id: "playbook", label: "Sales Playbook" };
  }

  if (n.startsWith("security-portfolio/sample-reports/")) {
    return { id: "samples", label: "Sample Reports" };
  }
  if (n.startsWith("security-portfolio/proposals/")) {
    return { id: "proposals", label: "Proposal Templates" };
  }
  if (n.startsWith("security-portfolio/checklists/")) {
    return { id: "checklists", label: "Checklists" };
  }
  if (n.startsWith("security-portfolio/")) {
    return { id: "portfolio", label: "Portfolio" };
  }

  return { id: "general", label: "General" };
}

export function assignCategory(relativePath: string): DocCategoryId {
  const normalized = relativePath.replace(/\\/g, "/");

  if (normalized === "PROJECT.md") return "root";
  if (normalized.startsWith(".cursor/adr/")) return "root";

  if (normalized.startsWith("cybersec-startup/")) {
    const file = path.basename(normalized);
    return STARTUP_CATEGORY[file] ?? "b";
  }

  if (normalized.startsWith("apps/learn/docs/")) {
    const section = normalized.split("/")[3];
    if (section && LEARN_DIR_CATEGORY[section]) {
      return LEARN_DIR_CATEGORY[section];
    }
  }

  if (
    normalized.startsWith(".cursor/sales/") ||
    normalized.startsWith("security-portfolio/")
  ) {
    return "k";
  }
  if (normalized.startsWith("apps/securescan/docs/")) return "j";

  return "root";
}

function sortDocs(a: DocEntry, b: DocEntry): number {
  const mockA = a.path.match(/mock-(\d+)-(\d+)/);
  const mockB = b.path.match(/mock-(\d+)-(\d+)/);
  if (mockA && mockB) {
    const major = Number(mockA[1]) - Number(mockB[1]);
    if (major !== 0) return major;
    return Number(mockA[2]) - Number(mockB[2]);
  }
  return a.title.localeCompare(b.title);
}

export function buildDocCatalog(): DocCatalog {
  const root = getMonorepoRoot();
  const paths: string[] = [];

  for (const scanRoot of SCAN_ROOTS) {
    const full = path.join(root, scanRoot);
    if (scanRoot.endsWith(".md")) {
      if (fs.existsSync(full)) paths.push(scanRoot);
    } else {
      walkMdFiles(full, root, paths);
    }
  }

  const filtered = paths.filter(shouldInclude).sort();
  const byCategory = new Map<DocCategoryId, DocEntry[]>();

  for (const docPath of filtered) {
    const categoryId = assignCategory(docPath);
    const sub = assignSubcategory(docPath);
    const entry: DocEntry = {
      path: docPath,
      title: readTitle(root, docPath),
      categoryId,
      subcategoryId: sub.id,
      subcategoryLabel: sub.label,
    };
    const list = byCategory.get(categoryId) ?? [];
    list.push(entry);
    byCategory.set(categoryId, list);
  }

  const groups: DocCategoryGroup[] = [];

  for (const categoryId of CATEGORY_ORDER) {
    const docs = byCategory.get(categoryId);
    if (!docs?.length) continue;

    const subMap = new Map<string, DocSubcategoryGroup>();
    for (const doc of docs) {
      const key = doc.subcategoryId;
      const existing = subMap.get(key);
      if (existing) {
        existing.docs.push(doc);
      } else {
        subMap.set(key, {
          id: key,
          label: doc.subcategoryLabel,
          docs: [doc],
        });
      }
    }

    const subcategories = [...subMap.values()]
      .map((sub) => ({
        ...sub,
        docs: [...sub.docs].sort(sortDocs),
      }))
      .sort(
        (a, b) =>
          (SUBCATEGORY_SORT[a.id] ?? 50) - (SUBCATEGORY_SORT[b.id] ?? 50)
      );

    groups.push({
      category: DOC_CATEGORIES[categoryId],
      subcategories,
      total: docs.length,
    });
  }

  return { groups, total: filtered.length };
}
