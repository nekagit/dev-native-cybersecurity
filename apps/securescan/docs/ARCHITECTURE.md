# SecureScan Architecture

## Overview

SecureScan is a multi-tenant SaaS for automated web application security scanning.

## Stack

- Next.js 15+ App Router
- Prisma + SQLite (MVP)
- NextAuth.js v5 (Credentials)
- In-memory scan queue
- Read-only scanner probes

## Modules

| Module | Path |
|--------|------|
| Auth | `lib/auth.ts`, `middleware.ts` |
| Multi-tenancy | `Organization`, `OrganizationMember` |
| Scanner | `lib/scanner/` |
| Billing | `lib/billing.ts` |
| Reports | `lib/report-pdf.ts` |
| Audit | `lib/audit.ts` |

## Data flow

```
User → createScan → consumeCredit → enqueueScan → probes → Vulnerability rows
```

See [SECURITY.md](./SECURITY.md) for threat model.
