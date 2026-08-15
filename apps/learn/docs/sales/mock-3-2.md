---
sidebar_position: 32
title: "MOCK-3.2 — Auth & Session Security Audit"
---

# MOCK-3.2 — Auth & Session Security Audit

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | BookLocal (fictional) |
| **Location** | Leipzig, Germany |
| **Contact** | Finn Krause, Full-stack — `f.krause@booklocal-demo.example` |
| **Size** | 6 employees |
| **Stack** | NextAuth.js, Prisma, magic links + Google OAuth |
| **Pain** | User reported "logged in as wrong account" once |
| **Quote** | **€1,500** fixed — 3 business days |
| **Lead** | Nenad |

### Practice commands

```bash
# Cookie flags
curl -sI https://example.com/login | grep -i set-cookie
# JWT alg none attack (lab)
# Session fixation test checklist
```

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-3.2` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

