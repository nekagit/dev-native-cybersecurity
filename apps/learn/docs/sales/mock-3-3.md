---
sidebar_position: 33
title: "MOCK-3.3 — Webhook & Integration Security"
---

# MOCK-3.3 — Webhook & Integration Security

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | SyncHub Integrations (fictional) |
| **Location** | Stuttgart, Germany |
| **Contact** | Mert Celik, Backend — `m.celik@synchub-demo.example` |
| **Size** | 11 employees |
| **Stack** | Python, FastAPI, Stripe + Slack webhooks |
| **Pain** | Found `STRIPE_SECRET_KEY` in Git history last month |
| **Quote** | **€1,200** fixed — 2 business days |
| **Lead** | Ugur |

### Practice commands

```bash
pip install trufflehog
trufflehog filesystem /path/to/repo
# Review webhook routes: signature validation, replay, IP allowlist
```

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-3.3` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

