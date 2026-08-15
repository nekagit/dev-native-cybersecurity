---
sidebar_position: 12
title: "MOCK-1.2 — API Security Review"
---

# MOCK-1.2 — API Security Review

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | PayFlow UG (fictional) |
| **Location** | Berlin, Germany |
| **Contact** | Jonas Keitel, Lead Backend — `j.keitel@payflow-demo.example` |
| **Size** | 12 employees, fintech API |
| **Stack** | Node.js, Fastify, PostgreSQL, Stripe webhooks |
| **API base** | `https://api.payflow-demo.example/v1` |
| **Pain** | PCI-adjacent flows; investor asked for API security attestation |
| **Quote** | **€1,800** fixed — 3 business days |
| **Lead** | Nenad |

### Practice commands

```bash
# Import OpenAPI if available, else manual
curl -sI https://example.com/api/health
# Burp: test BOLA — change /users/123 to /users/124 with another user's token

# JWT inspection (mock token)
echo "eyJhbGciOiJIUzI1NiIs..." | cut -d. -f2 | base64 -d 2>/dev/null | jq .
```

### Mock test cases

1. Access other user's resource (IDOR) — `GET /v1/invoices/{id}`  
2. Missing rate limit on `/v1/auth/login`  
3. Webhook signature bypass attempt  

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-1.2` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

