---
sidebar_position: 43
title: "MOCK-4.3 — DevSecOps Pipeline Setup"
---

# MOCK-4.3 — DevSecOps Pipeline Setup

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | BrightApps Agentur (fictional) |
| **Location** | Düsseldorf, Germany |
| **Contact** | Laura Schmidt, Delivery Lead — `l.schmidt@brightapps-demo.example` |
| **Size** | 20 employees, 8 client projects |
| **Stack** | GitHub Actions, Node + PHP projects |
| **Pain** | Client asked for "security scanning in CI" proof |
| **Quote** | **€2,800** fixed — 5 business days |
| **Lead** | Ugur |

### Practice deliverable

PR to sample repo adding:

```yaml
# .github/workflows/security.yml (excerpt)
- uses: returntocorp/semgrep-action@v1
- run: npm audit --audit-level=high
- uses: aquasecurity/trivy-action@master
```

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-4.3` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

