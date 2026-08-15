# Customer Acquisition & Sales Catalog

> **Purpose:** Find paying customers, know what to sell, quote with confidence, and practice on mock clients before real outreach.  
> **Mock practice data:** [.cursor/sales/MOCK_CUSTOMERS.md](MOCK_CUSTOMERS.md) (one scenario per service)  
> **Canonical services:** [cybersec-startup/SERVICES_CATALOG.md](../../cybersec-startup/SERVICES_CATALOG.md)

---

## Part 1 — Best Ways to Find Customers Who Pay (Ranked)

Ranked for a **2-person dev-native security consultancy** in Dortmund/EU, selling €400–€8,000 projects first.

| Rank | Channel | Why it works | Effort | Typical deal | Source / evidence |
|------|---------|--------------|--------|--------------|-------------------|
| **1** | **Cold outreach to dev agencies (NRW + DACH)** | Agencies need security for client handoffs but rarely employ security staff; your dev background = trust | High | €800–€2,500/audit | [GTM_STRATEGY.md](../../cybersec-startup/GTM_STRATEGY.md); agency margin on security add-ons is 30–50% |
| **2** | **LinkedIn DMs to startup CTOs / founders** | Founders buy before launch and before funding; pain is urgent | High | €800–€2,000 | 70% of startups lack dedicated security ([Hiscox Cyber Readiness](https://www.hiscox.co.uk/cyberreadiness)) |
| **3** | **Upwork / Malt.de (fixed-price audits)** | Buyers already have budget; search intent is high | Medium | €500–€3,000 | Platform intent data; see [Upwork cybersecurity category](https://www.upwork.com/freelance-jobs/cybersecurity/) |
| **4** | **Founder networks & accelerators (NRW)** | Warm intros; startups need due diligence for grants/investors | Medium | €1,000–€3,500 | Startup Dortmund, TechFounders, local IHK events |
| **5** | **GitHub free tools → inbound** | `dependency-audit.sh`, OWASP checklist builds credibility | Medium (delayed) | €400–€1,200 | Open-source security tools drive consulting ([FOSS security adoption](https://owasp.org/www-project-dependency-check/)) |
| **6** | **SecureScan SaaS (product-led)** | Low-touch scans → upsell manual review | Medium | €49/mo + €1,500 audit | Your app at `localhost:3003` |
| **7** | **IHK / Mittelstand digitalization programs** | SMBs with compliance pressure (GDPR, NIS2 supply chain) | Low–medium | €1,500–€5,000 | [NIS2 directive](https://digital-strategy.ec.europa.eu/en/policies/nis2-directive) affects supply chains |
| **8** | **Toptal / premium marketplaces** | Higher rates after 3+ case studies | Low (gated) | €3,000–€8,000 | Apply after portfolio |

### Weekly acquisition rhythm (minimum)

| Day | Action | Target |
|-----|--------|--------|
| Mon | Research 10 prospects (agency or startup) | List in Notion |
| Tue | Send 10 LinkedIn DMs + 5 emails | Use templates in [GTM_STRATEGY.md](../../cybersec-startup/GTM_STRATEGY.md) |
| Wed | 3 Upwork/Malt proposals (fixed price) | Dependency or pre-launch audit |
| Thu | Deliver / practice on [MOCK_CUSTOMERS.md](MOCK_CUSTOMERS.md) | Build portfolio artifact |
| Fri | Follow up all non-responders (touch 2) | Book 1 call |

### Best first customers (highest close rate)

1. **Dev agency** delivering a client web app — needs pre-handoff security review  
2. **Pre-seed startup** launching MVP in 4–8 weeks  
3. **SMB with internal dev team** — no security hire, npm/Docker in production  
4. **SaaS startup** filling enterprise security questionnaire  

---

## Part 2 — Full Sales Catalog (What People Really Need)

**Demand signal key:**  
- 🔥 **Very high** — buyers actively search; easy to explain ROI  
- ⭐ **High** — common RFP / investor / compliance trigger  
- ✓ **Medium** — needs education; longer sales cycle  

All prices **EUR**, fixed-quote recommended. Sources tie demand to industry data.

### Category 1 — Project-specific

| ID | Service | Demand | Quote (EUR) | Why they pay | Source |
|----|---------|--------|-------------|--------------|--------|
| 1.1 | Web Application Security Assessment | 🔥 | €1,800–€4,500 | OWASP Top 10 risks dominate web breaches | [OWASP Top 10 2021](https://owasp.org/Top10/) |
| 1.2 | API Security Review | 🔥 | €1,200–€3,000 | APIs are primary B2B attack surface | [OWASP API Top 10](https://owasp.org/API-Security/) |
| 1.3 | Secure Code Review (Sprint) | 🔥 | €1,000–€2,200 | Cheaper than breach; required before funding | Dev security shift-left ([Google SRE](https://sre.google/workbook/non-abstract-design/)) |
| 1.4 | Pre-Launch Security Audit (MVP) | 🔥 | €900–€1,800 | Launch risk; investor due diligence | Startup security checklists common in VC DD |
| 1.5 | Mobile App Security Review | ⭐ | €1,200–€2,500 | MASVS for app store / enterprise clients | [OWASP MASVS](https://mas.owasp.org/) |
| 1.6 | Limited-Scope Penetration Test | ⭐ | €3,500–€7,000 | ISO 27001 / enterprise client requirement | [PTES standard](http://www.pentest-standard.org/) |

### Category 2 — Work-specific (ongoing)

| ID | Service | Demand | Quote (EUR) | Why they pay | Source |
|----|---------|--------|-------------|--------------|--------|
| 2.1 | Monthly Security Retainer | ⭐ | €1,800–€3,500/mo | FTE security engineer costs €70k+/yr in DE | [StepStone IT salaries DE](https://www.stepstone.de) |
| 2.2 | Secure SDLC Advisory | ⭐ | €3,000–€5,500 setup | Enterprise clients require secure SDLC evidence | [OWASP SAMM](https://owaspsamm.org/) |
| 2.3 | Security Awareness Training (2h) | 🔥 | €750–€1,100/session | Human error in 68% of breaches | [Verizon DBIR](https://www.verizon.com/business/resources/reports/dbir/) |
| 2.4 | Incident Response Readiness | ⭐ | €1,800–€3,000 | GDPR 72h breach notification (Art. 33) | [GDPR Art. 33](https://gdpr-info.eu/art-33-gdpr/) |
| 2.5 | Security Champion Program | ✓ | €2,000 + €1,100/mo × 3 | Scale security without full-time hire | OWASP SAMM governance |

### Category 3 — Service-specific (SaaS)

| ID | Service | Demand | Quote (EUR) | Why they pay | Source |
|----|---------|--------|-------------|--------------|--------|
| 3.1 | SaaS Multi-Tenant Security Review | ⭐ | €2,500–€4,500 | Enterprise security questionnaires | B2B SaaS procurement requirements |
| 3.2 | Auth & Session Security Audit | 🔥 | €1,200–€2,200 | Broken access control = OWASP #1 | [OWASP Top 10 A01:2021](https://owasp.org/Top10/A01_2021-Broken_Access_Control/) |
| 3.3 | Webhook & Integration Security | ⭐ | €900–€1,800 | Webhook abuse / secret leaks in CI | GitHub secret scanning trends |

### Category 4 — Product / infrastructure

| ID | Service | Demand | Quote (EUR) | Why they pay | Source |
|----|---------|--------|-------------|--------------|--------|
| 4.1 | Dependency / Vulnerability Audit | 🔥 | €500–€1,000 | Supply chain attacks rising | [ENISA Threat Landscape](https://www.enisa.europa.eu/publications) |
| 4.2 | Docker & Container Hardening | ⭐ | €1,000–€1,800 | Container misconfig = common cloud breach | [CIS Docker Benchmark](https://www.cisecurity.org/benchmark/docker) |
| 4.3 | DevSecOps Pipeline Setup | 🔥 | €2,000–€3,500 | Automate security on every commit | GitHub Actions security ecosystem |
| 4.4 | SBOM Generation & Review | ⭐ | €700–€1,400 | EU Cyber Resilience Act supply chain rules | [EU CRA](https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act) |
| 4.5 | OWASP Top 10 Remediation Sprint | ⭐ | €1,800–€3,500 | Failed audit → need fixes fast | Post-assessment upsell |

### Digital products (passive) — quick catalog

| Product | Quote (EUR) | Demand | Source catalog |
|---------|-------------|--------|----------------|
| Dependency audit SOP | €29 | 🔥 | [PRODUCTS_CATALOG.md](../../cybersec-startup/PRODUCTS_CATALOG.md) |
| CI/CD security gates playbook | €49 | 🔥 | Same |
| Dev Team Security Starter Pack | €99 | ⭐ | Same |

---

## Part 3 — Quotation templates

### Fixed-price proposal (copy-paste)

```text
Subject: Security [SERVICE NAME] for [CLIENT] — €[AMOUNT] fixed

Hi [Name],

Following our call, here is the scope for [SERVICE]:

Scope:
- [Bullet 1 — e.g. OWASP Top 10 review of staging app]
- [Bullet 2]
- Written report with severity ratings + remediation steps

Out of scope:
- Production destructive testing
- Compliance certification (ISO 27001)

Timeline: [X] business days from repo/URL access
Price: €[AMOUNT] (50% upfront, 50% on delivery)
Valid: 14 days

Next step: Sign attached 1-page SOW + 50% invoice.

Best,
[Your name]
```

### Rate card (internal)

| Tier | Hourly (EUR) | Use when |
|------|--------------|----------|
| Entry | €75–€85 | First 3 clients, portfolio building |
| Standard | €90–€100 | Google cert in progress |
| Certified | €105–€120 | Google cert + case studies |

**Rule:** Prefer fixed price = hours × €90 × 1.2 buffer.

---

## Part 4 — Practice workflow

1. Pick a service from the catalog above  
2. Open [MOCK_CUSTOMERS.md](MOCK_CUSTOMERS.md) → find matching **Mock ID** (e.g. `MOCK-1.1`)  
3. Run the **Practice commands** on mock repo or SecureScan  
4. Save deliverable to `security-portfolio/sample-reports/`  
5. Use mock data in Upwork proposal / LinkedIn post  

### SecureScan integration

For web-related mocks, run a scan in the app:

```bash
npm run securescan   # http://localhost:3003
# Login: demo@securescan.local / password123
# Add project URL from mock customer → Run scan → Export PDF
```

---

## Part 5 — Where to find real prospects (action list)

### Dev agencies (Germany)

Search: `"Softwareagentur" + "Dortmund"`, `"Webentwicklung Agentur" + NRW`, Clutch.co filter Germany

| Signal they need you | What to pitch |
|---------------------|---------------|
| Portfolio shows client projects, no security page | Pre-handoff code review €1,000 |
| Hiring full-stack devs | DevSecOps pipeline €2,000 |
| Microsoft/Google partner badge | Dependency audit €600 |

### Startups

| Signal | Pitch |
|--------|-------|
| "Launching soon" on LinkedIn | Pre-launch audit €900 |
| Raised pre-seed / grant | Web app assessment €1,800 |
| B2B SaaS, enterprise logos | Multi-tenant review €2,500 |

### Platforms

| Platform | URL | Best service to list |
|----------|-----|----------------------|
| Upwork | upwork.com | Dependency audit, code review |
| Malt.de | malt.de | DevSecOps, retainers |
| LinkedIn Services | linkedin.com | All services |
| Freelancer.de | freelancer.de | German SMB audits |

---

## Related documents

- [MOCK_CUSTOMERS.md](MOCK_CUSTOMERS.md) — 19 mock clients with commands & data  
- [cybersec-startup/GTM_STRATEGY.md](../../cybersec-startup/GTM_STRATEGY.md)  
- [cybersec-startup/SERVICES_CATALOG.md](../../cybersec-startup/SERVICES_CATALOG.md)  
- [cybersec-startup/BUSINESS_PLAN.md](../../cybersec-startup/BUSINESS_PLAN.md)  
- [PROJECT.md](../../PROJECT.md)
