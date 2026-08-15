---
sidebar_position: 13
title: "MOCK-1.3 — Secure Code Review (Sprint)"
---

# MOCK-1.3 — Secure Code Review (Sprint)

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | PixelWerk Agentur (fictional) |
| **Location** | Dortmund, Germany |
| **Contact** | Tim Horst, Tech Lead — `t.horst@pixelwerk-demo.example` |
| **Size** | 18 employees, dev agency |
| **Stack** | React, Laravel, MySQL |
| **Repo** | `github.com/example-org/client-shop-beta` (use any public repo for practice) |
| **Pain** | Client retail chain requires security sign-off before go-live Friday |
| **Quote** | **€1,400** fixed — 2 business days |
| **Lead** | Nenad |

### Practice commands

```bash
git clone https://github.com/juice-shop/juice-shop.git /tmp/practice-review
cd /tmp/practice-review
semgrep --config=auto .
npm audit --json > /tmp/npm-audit.json
```

### Focus files (typical)

- Auth middleware, payment routes, file upload handlers, SQL query builders

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-1.3` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

