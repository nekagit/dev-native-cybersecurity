---
sidebar_position: 31
title: "MOCK-3.1 — SaaS Multi-Tenant Security Review"
---

# MOCK-3.1 — SaaS Multi-Tenant Security Review

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | TenantStack SaaS (fictional) |
| **Location** | Frankfurt, Germany |
| **Contact** | Elena Vogt, CPO — `e.vogt@tenantstack-demo.example` |
| **Size** | 16 employees, B2B multi-tenant |
| **Stack** | Rails, PostgreSQL row-level tenancy, Redis |
| **Pain** | Enterprise trial asked: "Prove tenant isolation" |
| **Quote** | **€3,200** fixed — 5 business days |
| **Lead** | Nenad |

### Practice test plan

1. Create `tenant-a@test.com` and `tenant-b@test.com`  
2. Attempt cross-tenant IDOR on `/api/projects/{id}`  
3. Review DB queries for missing `tenant_id` filter  

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-3.1` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

