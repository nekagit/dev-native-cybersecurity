---
sidebar_position: 45
title: "MOCK-4.5 — OWASP Top 10 Remediation Sprint"
---

# MOCK-4.5 — OWASP Top 10 Remediation Sprint

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | TourGuide App (fictional) |
| **Location** | Bremen, Germany |
| **Contact** | Nina Peters, CTO — `n.peters@tourguide-demo.example` |
| **Size** | 7 employees |
| **Pain** | Failed MOCK-1.4-style audit with 3 High findings; launch delayed |
| **Quote** | **€2,600** fixed — 5 business days (includes re-test) |
| **Lead** | Nenad + Ugur |

### Practice workflow

1. Import prior findings CSV  
2. Fix + PR per finding  
3. Re-run Semgrep + ZAP  
4. Sign-off memo  

---

## Quick reference: Mock → Service → Quote

| Mock ID | Service | Quote EUR | Best channel to find similar |
|---------|---------|-----------|------------------------------|
| MOCK-1.1 | Web app assessment | €2,400 | Enterprise sales cycle at startups |
| MOCK-1.2 | API security | €1,800 | Fintech / API-first LinkedIn |
| MOCK-1.3 | Code review | €1,400 | Dev agencies (Dortmund/NRW) |
| MOCK-1.4 | Pre-launch audit | €1,100 | Founder communities |
| MOCK-1.5 | Mobile review | €1,600 | App startups |
| MOCK-1.6 | Limited pentest | €5,500 | SMB ISO prep |
| MOCK-2.1 | Retainer | €2,200/mo | Scale-ups 20–50 devs |
| MOCK-2.2 | SDLC advisory | €4,200 | Series A B2B |
| MOCK-2.3 | Training | €850 | Agencies |
| MOCK-2.4 | IR readiness | €2,200 | Health/GDPR-sensitive |
| MOCK-2.5 | Champion program | €2,000+ | Mid-size dev orgs |
| MOCK-3.1 | Multi-tenant | €3,200 | B2B SaaS |
| MOCK-3.2 | Auth audit | €1,500 | Any app with login bugs |
| MOCK-3.3 | Webhook security | €1,200 | Integration-heavy SaaS |
| MOCK-4.1 | Dependency audit | €650 | **Start here — easiest close** |
| MOCK-4.2 | Docker hardening | €1,350 | DevOps-heavy teams |
| MOCK-4.3 | DevSecOps pipeline | €2,800 | Agencies + scale-ups |
| MOCK-4.4 | SBOM | €950 | Automotive/supply chain |
| MOCK-4.5 | Remediation sprint | €2,600 | Upsell after audit |

---

## Related

- [CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md](CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)  
- [cybersec-startup/SERVICES_CATALOG.md](../../cybersec-startup/SERVICES_CATALOG.md)

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-4.5` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

