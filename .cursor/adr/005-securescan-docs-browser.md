# ADR 005: In-App Project Docs Browser with Markdown Renderer

**Status:** Accepted  
**Date:** 2026-06-23

## Context

Team needs quick access to all monorepo markdown (startup playbooks, course chapters, sales mocks, ADRs) from SecureScan without switching to Docusaurus or the filesystem.

## Decision

Extend SecureScan dashboard sidebar with:

1. **`lib/project-docs/`** — scans allowed monorepo paths, assigns colored categories (A–K + root, ADR, portfolio)
2. **`DocsSidebar`** — collapsible category tree in the `aside` (widened to `w-80`)
3. **`/dashboard/docs/[[...slug]]`** — server-rendered markdown via `react-markdown` + `remark-gfm`
4. Path whitelist only — no arbitrary filesystem reads

## Consequences

- ~200+ docs visible when monorepo is present; sidebar scrolls independently
- Requires monorepo root resolvable from `apps/securescan` cwd
- Docusaurus frontmatter stripped before render
- `@tailwindcss/typography` added for prose styling

## Alternatives considered

- iframe to Docusaurus — rejected (second server, auth mismatch)
- Sync docs into DB — rejected (duplication)
