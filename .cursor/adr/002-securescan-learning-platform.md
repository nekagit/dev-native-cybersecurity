# ADR 002: SecureScan Learning Platform

**Status:** Accepted  
**Date:** 2026-06-23  
**Deciders:** Nenad Kalicanin, Ugur Özdamar

---

## Context

The cybersecurity startup workspace (`cybersec-startup/`) contains business playbooks, service catalogs, and learning roadmaps as static Markdown. The team wants to:

1. Learn step-by-step how to build a security SaaS product
2. Publish all startup resources as an interactive course (Docusaurus)
3. Build **SecureScan** — an automated web app security testing MVP — in sync with the course

## Decision

### Learning-first monorepo

```
apps/learn/       → Docusaurus 3 course (~95 chapters)
apps/securescan/  → Next.js 15 SaaS MVP (built chapter-by-chapter with TDD)
cybersec-startup/ → Canonical source docs (unchanged)
```

### Auth: NextAuth.js v5 (not Clerk)

| Factor | NextAuth v5 | Clerk |
|--------|-------------|-------|
| Cost | Free | ~€25+/mo at scale |
| Control | Full — sessions, callbacks, org logic in our DB | Hosted — faster setup but vendor lock-in |
| Learning value | High — understand auth flows deeply | Lower — abstracted away |
| Multi-tenancy | Custom via `OrganizationMember` + middleware | Built-in orgs |

**Chosen:** NextAuth v5 — aligns with learning goals and zero MVP cost.

### Database: SQLite + Prisma (MVP)

Single-file DB for local dev and early deployment. PostgreSQL migration documented for >100 customers.

### Scanner: In-memory queue (MVP)

BullMQ + Docker workers deferred. Read-only probes only (headers, SSL, basic OWASP checks). 5-minute timeout.

### Docusaurus as primary learning vehicle

Every `cybersec-startup/*.md` file is enriched into multiple chapters with objectives, exercises, checkpoints, and optional "Build in SecureScan" steps.

## Consequences

### Positive

- Single repo for business knowledge + product + course
- TDD per chapter reinforces learning
- Canonical docs preserved; course can evolve independently

### Negative

- Large repo (~95 doc files + full Next.js app)
- Chapter generation requires maintenance when source docs change

### Mitigations

- `scripts/generate-chapters.mjs` can re-sync structure from source
- `source:` frontmatter links each chapter to canonical section

---

## Related

- [ADR 001](001-cybersec-startup-workspace.md)
- [PROJECT.md](../../PROJECT.md)
