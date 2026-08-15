---
sidebar_position: 14
title: "MOCK-1.4 — Pre-Launch Security Audit (MVP)"
---

# MOCK-1.4 — Pre-Launch Security Audit (MVP)

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | GreenCart Startup (fictional) |
| **Location** | Dortmund, Germany |
| **Contact** | Maria Özdemir, Co-founder — `maria@greencart-demo.example` |
| **Size** | 4 people, B2C marketplace MVP |
| **Stack** | Next.js, Supabase, Vercel |
| **URL** | `https://greencart-demo.vercel.app` |
| **Pain** | Public launch in 10 days; no security review yet |
| **Quote** | **€1,100** fixed — 2 business days |
| **Lead** | Both |

### Practice commands

```bash
npm audit
semgrep --config=p/owasp-top-ten /path/to/repo
# SecureScan quick scan on staging URL
```

### Deliverable

1-page "launch readiness" memo: 🔴 block launch / 🟡 fix within 7 days / 🟢 acceptable risk

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-1.4` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

