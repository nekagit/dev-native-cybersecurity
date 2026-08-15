---
sidebar_position: 41
title: "MOCK-4.1 — Dependency / Vulnerability Audit"
---

# MOCK-4.1 — Dependency / Vulnerability Audit

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | Werkzeug Online Shop (fictional) |
| **Location** | Dortmund, Germany |
| **Contact** | Hans Meier, Shop Owner / technical — `h.meier@werkzeug-demo.example` |
| **Size** | 8 employees |
| **Stack** | WooCommerce, PHP 8.2, 40 plugins |
| **Pain** | Hosting provider sent "critical vulnerabilities detected" email |
| **Quote** | **€650** fixed — 1 business day |
| **Lead** | Ugur |

### Practice commands

```bash
cd /path/to/node-project
npm audit --json | jq '.metadata.vulnerabilities'
semgrep --config=p/owasp-top-ten .
trivy fs .
```

### Sample report row

| Package | CVE | Severity | Fix |
|---------|-----|----------|-----|
| lodash@4.17.15 | CVE-2020-8203 | High | Upgrade to 4.17.21 |

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-4.1` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

