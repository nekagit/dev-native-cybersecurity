# Mock Customers — Practice Catalog

> **Fictional companies for training only.** Use to practice delivery, build portfolio samples, and draft proposals.  
> **Index:** [CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md](CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)  
> **Individual files:** [mock-customers/](mock-customers/) · **Runnable scripts:** [security-portfolio/](../../security-portfolio/)

**How to practice:** `npm run practice:mock -- MOCK-4.1` → save output → add to `security-portfolio/sample-reports/` → run scans in SecureScan **Practice Clients** org.

---

## MOCK-1.1 — Web Application Security Assessment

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

## MOCK-1.2 — API Security Review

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

## MOCK-1.3 — Secure Code Review (Sprint)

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

## MOCK-1.4 — Pre-Launch Security Audit (MVP)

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

## MOCK-1.5 — Mobile App Security Review

| Field | Mock data |
|-------|-----------|
| **Company** | FitTrack Mobile (fictional) |
| **Location** | München, Germany |
| **Contact** | Alex Nguyen, Mobile Lead — `alex@fittrack-demo.example` |
| **Size** | 9 employees |
| **Stack** | React Native, Firebase, REST API |
| **Pain** | App Store review flagged "data collection"; need MASVS checklist |
| **Quote** | **€1,600** fixed — 3 business days |
| **Lead** | Nenad |

### Practice commands

```bash
# Proxy setup practice (lab)
mitmproxy --mode regular@8080
# OWASP MASVS checklist: storage, transport, auth, reverse engineering
```

### Mock findings template

- MASVS-STORAGE-1: tokens in AsyncStorage (High)  
- MASVS-NETWORK-1: certificate pinning absent (Medium)  

---

## MOCK-1.6 — Limited-Scope Penetration Test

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

## MOCK-2.1 — Monthly Security Retainer

| Field | Mock data |
|-------|-----------|
| **Company** | CloudNine Software GmbH (fictional) |
| **Location** | Essen, Germany |
| **Contact** | Petra Wolf, VP Engineering — `p.wolf@cloudnine-demo.example` |
| **Size** | 35 devs, 4 products |
| **Pain** | Can't hire AppSec FTE; need monthly dependency + code review |
| **Quote** | **€2,200/month** — 12 hrs (Standard tier) |
| **Lead** | Both |

### Monthly deliverables (mock)

| Week | Task |
|------|------|
| 1 | Dependency scan all repos |
| 2 | Code review sprint (1 product) |
| 3 | Advisory call 1h |
| 4 | Monthly report PDF |

---

## MOCK-2.2 — Secure SDLC Advisory

| Field | Mock data |
|-------|-----------|
| **Company** | DataPipe GmbH (fictional) |
| **Location** | Hamburg, Germany |
| **Contact** | Stefan Richter, Head of Platform — `s.richter@datapipe-demo.example` |
| **Size** | 22 devs, Series A |
| **Pain** | Enterprise pilot requires documented secure SDLC |
| **Quote** | **€4,200** setup + optional €1,800/mo retainer |
| **Lead** | Both |

### Practice output

- OWASP SAMM maturity snapshot (spreadsheet)  
- Threat model for 1 critical user journey (diagram)  
- CI security gate PR to sample repo  

---

## MOCK-2.3 — Security Awareness Training

| Field | Mock data |
|-------|-----------|
| **Company** | CodeFabrik Dortmund (fictional) |
| **Location** | Dortmund, Germany |
| **Contact** | Ugur Yilmaz, Engineering Manager — `u.yilmaz@codefabrik-demo.example` |
| **Size** | 14 devs |
| **Pain** | 3 junior devs joined; no security onboarding |
| **Quote** | **€850** — 2h workshop + slides |
| **Lead** | Nenad |

### Practice

- Demo DVWA or Juice Shop XSS live  
- Slide deck: OWASP Top 10 with 1 code example each  

---

## MOCK-2.4 — Incident Response Readiness

| Field | Mock data |
|-------|-----------|
| **Company** | HealthTech Nord GmbH (fictional) |
| **Location** | Hannover, Germany |
| **Contact** | Dr. Lisa Braun, COO — `l.braun@healthtechnord-demo.example` |
| **Size** | 40 employees, processes health metadata |
| **Pain** | GDPR Art. 33 — no breach runbook |
| **Quote** | **€2,200** fixed — 4 business days |
| **Lead** | Both |

### Deliverable mock structure

1. Severity matrix (P1–P4)  
2. 72h notification template (German + English)  
3. Technical runbook: isolate → preserve logs → rotate secrets  

---

## MOCK-2.5 — Security Champion Program

| Field | Mock data |
|-------|-----------|
| **Company** | AutomateIO Labs (fictional) |
| **Location** | Remote (DE entity) |
| **Contact** | Chris Berger, CTO — `c.berger@automateio-demo.example` |
| **Size** | 25 devs across 3 squads |
| **Pain** | Security knowledge siloed in 1 senior dev leaving Q3 |
| **Quote** | **€2,000** setup + **€1,100/mo × 3** |
| **Lead** | Nenad + Ugur |

### Champion duties (mock)

- Run monthly Semgrep in squad repo  
- Triage Dependabot alerts  
- 30-min monthly call with [Company Name]  

---

## MOCK-3.1 — SaaS Multi-Tenant Security Review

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

## MOCK-3.2 — Auth & Session Security Audit

| Field | Mock data |
|-------|-----------|
| **Company** | BookLocal (fictional) |
| **Location** | Leipzig, Germany |
| **Contact** | Finn Krause, Full-stack — `f.krause@booklocal-demo.example` |
| **Size** | 6 employees |
| **Stack** | NextAuth.js, Prisma, magic links + Google OAuth |
| **Pain** | User reported "logged in as wrong account" once |
| **Quote** | **€1,500** fixed — 3 business days |
| **Lead** | Nenad |

### Practice commands

```bash
# Cookie flags
curl -sI https://example.com/login | grep -i set-cookie
# JWT alg none attack (lab)
# Session fixation test checklist
```

---

## MOCK-3.3 — Webhook & Integration Security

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

## MOCK-4.1 — Dependency / Vulnerability Audit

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

## MOCK-4.2 — Docker & Container Hardening

| Field | Mock data |
|-------|-----------|
| **Company** | StreamAPI GmbH (fictional) |
| **Location** | Nürnberg, Germany |
| **Contact** | Deniz Arslan, DevOps — `d.arslan@streamapi-demo.example` |
| **Size** | 13 employees |
| **Stack** | Docker Compose, 6 microservices, Hetzner |
| **Pain** | Containers run as root; images never scanned |
| **Quote** | **€1,350** fixed — 2 business days |
| **Lead** | Ugur |

### Practice commands

```bash
trivy image nginx:latest
hadolint Dockerfile
git clone https://github.com/docker/docker-bench-security.git
cd docker-bench-security && sudo sh docker-bench-security.sh
```

---

## MOCK-4.3 — DevSecOps Pipeline Setup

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

## MOCK-4.4 — SBOM Generation & Review

| Field | Mock data |
|-------|-----------|
| **Company** | IndustrieConnect GmbH (fictional) |
| **Location** | Stuttgart, Germany |
| **Contact** | Wolfgang Hartmann, Compliance — `w.hartmann@industrieconnect-demo.example` |
| **Size** | 120 employees, sells to automotive OEMs |
| **Pain** | OEM supplier questionnaire requires SBOM (CycloneDX) |
| **Quote** | **€950** fixed — 2 business days |
| **Lead** | Ugur |

### Practice commands

```bash
# Install syft
curl -sSfL https://raw.githubusercontent.com/anchore/syft/main/install.sh | sh -s -- -b /usr/local/bin
syft dir:/path/to/project -o cyclonedx-json > sbom.json
trivy sbom sbom.json
```

---

## MOCK-4.5 — OWASP Top 10 Remediation Sprint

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
