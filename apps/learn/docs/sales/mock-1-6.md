---
sidebar_position: 16
title: "MOCK-1.6 — Limited-Scope Penetration Test"
---

# MOCK-1.6 — Limited-Scope Penetration Test

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | Mittelstand Maschinenbau Schulz GmbH (fictional) |
| **Location** | Bochum, Germany |
| **Contact** | Klaus Schulz, IT-Leiter — `k.schulz@schulz-mb-demo.example` |
| **Size** | 85 employees |
| **Scope** | External web app + VPN portal only |
| **Pain** | ISO 27001 prep; auditor requested pentest evidence |
| **Quote** | **€5,500** fixed — 8 business days |
| **Lead** | Both (Week 8+ only) |

### Practice (lab only)

```bash
nmap -sV -p 80,443 staging.example.com
# PortSwigger labs for validated web exploitation techniques
```

**Never run exploitation on client production without written rules of engagement.**

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-1.6` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

