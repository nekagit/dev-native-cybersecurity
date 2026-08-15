---
sidebar_position: 11
title: "MOCK-1.1 — Web Application Security Assessment"
---

# MOCK-1.1 — Web Application Security Assessment

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | RheinLog GmbH (fictional) |
| **Location** | Köln, Germany |
| **Contact** | Sarah Brenner, CTO — `s.brenner@rheinlog-demo.example` |
| **Size** | 28 employees, logistics SaaS |
| **Stack** | Next.js 14, PostgreSQL, AWS ECS, Auth0 |
| **Staging URL** | `https://staging.rheinlog-demo.example` (use `https://example.com` for labs) |
| **Pain** | Enterprise prospect (DHL subsidiary) sent 120-question security questionnaire |
| **Quote** | **€2,400** fixed — 5 business days |
| **Lead** | Nenad |

### Practice commands

```bash
# Automated pass
npx @zaproxy/zap-cli quick-scan --self-contained https://example.com
semgrep --config=auto /path/to/cloned-repo

# SecureScan
# Add project https://example.com at http://localhost:3003 → Run scan → Export PDF
```

### Deliverable checklist

- [ ] Executive summary (1 page)
- [ ] 5+ findings with severity (Critical/High/Medium/Low)
- [ ] Remediation per finding
- [ ] Re-test recommendations

### Sample finding (mock)

| Severity | Title | Evidence |
|----------|-------|----------|
| Medium | Missing Content-Security-Policy | Response headers from staging |
| Low | Server header disclosure | `Server: nginx/1.18` |

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-1.1` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

