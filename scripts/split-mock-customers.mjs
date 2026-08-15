#!/usr/bin/env node
/**
 * Split MOCK_CUSTOMERS.md into individual files under .cursor/sales/mock-customers/
 * and generate Docusaurus pages under apps/learn/docs/sales/
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SOURCE = path.join(ROOT, ".cursor/sales/MOCK_CUSTOMERS.md");
const MOCK_DIR = path.join(ROOT, ".cursor/sales/mock-customers");
const DOCUS_DIR = path.join(ROOT, "apps/learn/docs/sales");

const content = fs.readFileSync(SOURCE, "utf8");
const sections = content.split(/\n(?=## MOCK-)/).filter((s) => s.startsWith("## MOCK-"));

fs.mkdirSync(MOCK_DIR, { recursive: true });
fs.mkdirSync(DOCUS_DIR, { recursive: true });

const indexLines = [
  "# Mock Customers Index",
  "",
  "> Fictional practice clients — one per sellable service.",
  "",
  "| ID | File |",
  "|----|------|",
];

for (const section of sections) {
  const idMatch = section.match(/^## (MOCK-[\d.]+)/);
  if (!idMatch) continue;
  const id = idMatch[1];
  const slug = id.toLowerCase().replace(/\./g, "-");
  const titleMatch = section.match(/^## MOCK-[\d.]+ — (.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : id;

  const header = `# ${id} — ${title}\n\n> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)\n\n`;
  const body = section.replace(/^## MOCK-[\d.]+ — .+\n/, "");

  const mockFile = path.join(MOCK_DIR, `${slug}.md`);
  fs.writeFileSync(mockFile, header + body.trim() + "\n");
  indexLines.push(`| ${id} | [${title}](${slug}.md) |`);

  const docusFrontmatter = `---
sidebar_position: ${parseInt(slug.split("-")[1]) * 10 + parseInt(slug.split("-")[2] ?? "0")}
title: "${id} — ${title}"
---

`;
  const docusFile = path.join(DOCUS_DIR, `${slug}.md`);
  const practiceNote =
    "\n\n## Portfolio assets\n\n" +
    `- Run: \`npm run practice:mock -- ${id}\` from repo root\n` +
    `- Sample reports: \`security-portfolio/sample-reports/\`\n` +
    `- SecureScan: http://localhost:3003 (Practice Clients org)\n`;

  fs.writeFileSync(docusFile, docusFrontmatter + header + body.trim() + practiceNote + "\n");
}

indexLines.push(
  "",
  "## Quick reference",
  "",
  "See [MOCK_CUSTOMERS.md](../MOCK_CUSTOMERS.md) for the full table.",
  ""
);

fs.writeFileSync(path.join(MOCK_DIR, "index.md"), indexLines.join("\n"));

// Sales index for Docusaurus
const salesIndex = `---
sidebar_position: 1
title: Sales Playbook
slug: /
---

# Sales & Customer Acquisition

**Income-first playbook** for [Company Name] — Dortmund cybersecurity consultancy.

## Documents

| Resource | Description |
|----------|-------------|
| [Customer acquisition catalog](customer-acquisition-catalog) | Channels, ranked services, EUR quotes |
| [Mock customers index](mock-customers-index) | 19 practice clients (one per service) |

## Practice workflow

1. Pick a mock (start with **MOCK-4.1** — €650 dependency audit)
2. Run \`npm run practice:mock -- MOCK-4.1\`
3. Save report to \`security-portfolio/sample-reports/\`
4. Add to GitHub portfolio → use in Upwork / LinkedIn proposals

## SecureScan

Demo login: \`demo@securescan.local\` / \`password123\` at http://localhost:3003

Practice client projects are pre-seeded after \`npm run db:seed -w @cybersec/securescan\`.
`;

fs.writeFileSync(path.join(DOCUS_DIR, "index.md"), salesIndex);

// Mock index page for docusaurus
const mockIndexDocus = `---
sidebar_position: 2
title: Mock Customers Index
---

# Mock Customers — Practice Catalog

${indexLines.slice(4).join("\n")}
`;
fs.writeFileSync(path.join(DOCUS_DIR, "mock-customers-index.md"), mockIndexDocus);

console.log(`Generated ${sections.length} mock customer files`);
console.log(`  ${MOCK_DIR}`);
console.log(`  ${DOCUS_DIR}`);
