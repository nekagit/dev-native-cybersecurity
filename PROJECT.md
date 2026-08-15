# [Company Name] — Cybersecurity Startup Workspace

> **Single source of truth** for team structure, operating principles, and document index.

## Mission

A two-person, developer-native cybersecurity consultancy based in Dortmund, Germany. We sell security services and digital products to SMBs, startups, and dev agencies — earning revenue from day one by leveraging existing software engineering skills, not waiting for certifications.

## Team

| Person | Role | Focus | Profile |
|--------|------|-------|---------|
| **Nenad Kalicanin** | Co-founder, App Security Lead | Web app security, secure code review, API security, developer training | [Nenad.md](cybersec-startup/Nenad.md) |
| **Ugur Özdamar** | Co-founder, DevSecOps Lead | DevSecOps pipelines, dependency audits, infrastructure hardening, CI/CD security | [Ugur.md](cybersec-startup/Ugur.md) |

**Websites:** [nenadkalicanin.com](https://nenadkalicanin.com) · [uguroezdamar.com](https://uguroezdamar.com)

## Operating Principles

1. **Income before certifications** — Certs enhance credibility and pricing; they do not gate revenue.
2. **Developer-native positioning** — Our dev backgrounds are the competitive advantage, not a weakness.
3. **EUR pricing** — All client-facing prices in euros (German/EU market).
4. **Sell while learning** — Every week of the learning roadmap ties to a sellable deliverable.
5. **Scope discipline** — Written scope, fixed-price audits first, no over-promising.

## Document Index

| File | Purpose | Priority | Est. read time |
|------|---------|----------|----------------|
| [STEP_BY_STEP_GUIDE.md](cybersec-startup/STEP_BY_STEP_GUIDE.md) | Start here — daily actions | P0 | 15 min |
| [BUSINESS_PLAN.md](cybersec-startup/BUSINESS_PLAN.md) | Strategy, pricing, revenue targets | P0 | 20 min |
| [GTM_STRATEGY.md](cybersec-startup/GTM_STRATEGY.md) | First client in 30 days | P0 | 15 min |
| [SERVICES_CATALOG.md](cybersec-startup/SERVICES_CATALOG.md) | What to sell and how | P1 | 25 min |
| [Nenad.md](cybersec-startup/Nenad.md) | Nenad's focus, roadmap, milestones | P1 | 10 min |
| [Ugur.md](cybersec-startup/Ugur.md) | Ugur's focus, roadmap, milestones | P1 | 10 min |
| [LEARNING_ROADMAP.md](cybersec-startup/LEARNING_ROADMAP.md) | 12-week earn-while-learning plan | P1 | 20 min |
| [PRODUCTS_CATALOG.md](cybersec-startup/PRODUCTS_CATALOG.md) | Passive income digital products | P2 | 15 min |
| [TOOLS_AND_STACK.md](cybersec-startup/TOOLS_AND_STACK.md) | Tool install reference | P2 | 15 min |
| [CERTIFICATIONS.md](cybersec-startup/CERTIFICATIONS.md) | Google Cybersecurity + Network+ study plans | P2 | 15 min |
| [CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md](.cursor/sales/CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md) | Find customers, quotes, sources | P0 | 25 min |
| [MOCK_CUSTOMERS.md](.cursor/sales/MOCK_CUSTOMERS.md) | 19 practice clients with commands | P0 | 40 min |
| [mock-customers/](.cursor/sales/mock-customers/) | Individual mock client files (generated) | P0 | — |
| [security-portfolio/](security-portfolio/) | Runnable scripts, sample reports, proposals | P0 | 10 min |

## Recommended Reading Order

1. [STEP_BY_STEP_GUIDE.md](cybersec-startup/STEP_BY_STEP_GUIDE.md) — Do this today
2. [BUSINESS_PLAN.md](cybersec-startup/BUSINESS_PLAN.md) — Understand the model
3. [GTM_STRATEGY.md](cybersec-startup/GTM_STRATEGY.md) — Get the first client
4. Personal profile ([Nenad.md](cybersec-startup/Nenad.md) or [Ugur.md](cybersec-startup/Ugur.md))
5. [LEARNING_ROADMAP.md](cybersec-startup/LEARNING_ROADMAP.md) — Weekly learning + selling rhythm

## Revenue Targets (Combined, EUR)

| Period | Target |
|--------|--------|
| Month 1 | €1,500–€3,000 |
| Month 3 | €5,000–€8,000 |
| Month 6 | €10,000–€15,000 |
| Year 1 | €120,000–€180,000 |

## Monorepo Structure

| App | Path | Purpose |
|-----|------|---------|
| **Learn** (Docusaurus) | [apps/learn/](apps/learn/) | Step-by-step course (**134 chapters** A–J + sales) — **start here** |
| **SecureScan** (Next.js) | [apps/securescan/](apps/securescan/) | Security SaaS MVP (build alongside course) |
| **Security portfolio** | [security-portfolio/](security-portfolio/) | Practice scripts + sample deliverables for sales |
| **Startup docs** (canonical) | [cybersec-startup/](cybersec-startup/) | Business playbooks (source of truth) |

### Commands

```bash
npm install              # Install all workspaces
npm run learn            # Start Docusaurus at http://localhost:3000
npm run securescan       # Start Next.js at http://localhost:3003
npm run securescan:test  # Run Vitest
npm run practice:mock -- MOCK-4.1   # Dependency audit practice
npm run practice:mock -- MOCK-1.1 https://example.com  # Headers check
npm run generate:mock-customers     # Regenerate mock files from MOCK_CUSTOMERS.md
npm run db:seed -w @cybersec/securescan  # Demo + Practice Clients orgs
```

### Learning Workflow

1. Open `npm run learn` → chapter `intro/welcome`
2. Read → Practice → Build in SecureScan → Verify (TDD)
3. Canonical business data stays in `cybersec-startup/`; course enriches it with exercises

### Plan compliance (SecureScan Learning Platform)

| Plan item | Status | Location |
|-----------|--------|----------|
| npm workspaces monorepo | Done | Root `package.json` |
| Docusaurus 3 course | Done | `apps/learn/` — sections A–K |
| ~95+ chapters (A–I + J) | Done | 134 core + sales chapters |
| SecureScan Next.js MVP | Done | `apps/securescan/` port 3003 |
| NextAuth v5 + Prisma/SQLite | Done | `lib/auth.ts`, `prisma/schema.prisma` |
| TDD (Vitest + Playwright) | Done | `npm run verify` |
| Cursor rules (4 files) | Done | `.cursor/rules/securescan-*.mdc` |
| Internal docs | Done | `apps/securescan/docs/` |
| ADR 002 | Done | `.cursor/adr/002-securescan-learning-platform.md` |

## Architecture Decisions

- [ADR 001](.cursor/adr/001-cybersec-startup-workspace.md) — Startup doc workspace
- [ADR 002](.cursor/adr/002-securescan-learning-platform.md) — Learning platform + SecureScan
- [ADR 003](.cursor/adr/003-sales-playbook-mock-customers.md) — Sales playbook + mock customers
- [ADR 005](.cursor/adr/005-securescan-docs-browser.md) — SecureScan in-app docs browser (markdown sidebar)
