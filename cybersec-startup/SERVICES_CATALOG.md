# Services Catalog

Complete breakdown of every service [Company Name] offers. All prices in EUR.

**How to use this document:** When a prospect reaches out, find their situation in the categories below, pick the matching service, and quote from the price range. See [STEP_BY_STEP_GUIDE.md](STEP_BY_STEP_GUIDE.md) for the client-to-service decision tree.

---

## Category 1: Project-Specific Security

Per-engagement security consulting for a defined scope, deliverable, and deadline.

---

### 1.1 Web Application Security Assessment

| Field | Detail |
|-------|--------|
| **What it is** | Manual and automated security testing of a web application (staging or production). |
| **Who buys it** | Startups pre-launch, dev agencies delivering client projects, SMBs with customer-facing web apps. |
| **Why** | Find vulnerabilities before attackers do; satisfy investor or client security requirements. |
| **Nenad** | Lead: manual testing (Burp Suite), OWASP Top 10 review, report writing |
| **Ugur** | Support: automated scanning (ZAP), dependency check, CI context review |
| **Tools** | Burp Suite Community/Pro, OWASP ZAP, Nmap, browser dev tools |
| **Time to deliver** | 3–10 business days (depends on app size) |
| **Price range** | €1,200–€5,000 |
| **Learn first** | OWASP Top 10, PortSwigger Web Academy (10 labs), Burp Suite basics |

---

### 1.2 API Security Review

| Field | Detail |
|-------|--------|
| **What it is** | Security assessment of REST or GraphQL API endpoints, auth flows, and data exposure. |
| **Who buys it** | SaaS startups, mobile app backends, dev agencies building API-first products. |
| **Why** | APIs are the #1 attack surface for modern apps; auth flaws lead to data breaches. |
| **Nenad** | Lead: endpoint testing, auth/session review, BOLA/IDOR checks, report |
| **Ugur** | Support: rate limiting review, infrastructure headers, logging audit |
| **Tools** | Burp Suite, Postman, jwt.io, OWASP API Security Top 10 checklist |
| **Time to deliver** | 2–5 business days |
| **Price range** | €1,000–€3,500 |
| **Learn first** | OWASP API Security Top 10, PortSwigger API labs |

---

### 1.3 Secure Code Review (Sprint)

| Field | Detail |
|-------|--------|
| **What it is** | Line-by-line security review of application source code, focused on a sprint's worth of changes or a critical module. |
| **Who buys it** | Dev teams without security expertise, agencies before client handoff, startups before funding rounds. |
| **Why** | Catch vulnerabilities in code before deployment; cheaper than a full pentest. |
| **Nenad** | Lead: application code review (JS/TS, Java, Python), OWASP patterns |
| **Ugur** | Support: config files, Dockerfiles, CI/CD YAML, IaC review |
| **Tools** | Semgrep, manual review, git diff, IDE security plugins |
| **Time to deliver** | 1–3 business days |
| **Price range** | €800–€2,500 |
| **Learn first** | OWASP Secure Coding Practices, Semgrep rule writing |

---

### 1.4 Pre-Launch Security Audit (Startup MVP)

| Field | Detail |
|-------|--------|
| **What it is** | Lightweight security review of a minimum viable product before public launch. |
| **Who buys it** | Solo founders, early-stage startups, indie hackers shipping v1. |
| **Why** | Launch with confidence; avoid embarrassing breaches in week one. |
| **Nenad** | Lead: web app check, auth review, report with prioritized fixes |
| **Ugur** | Lead: dependency audit, Docker/infra check, CI/CD quick review |
| **Tools** | OWASP ZAP, npm audit, Semgrep, Trivy, checklist |
| **Time to deliver** | 1–2 business days |
| **Price range** | €800–€2,000 |
| **Learn first** | OWASP Top 10, OWASP ASVS Level 1 checklist |

---

### 1.5 Mobile App Security Review (Basic)

| Field | Detail |
|-------|--------|
| **What it is** | Checklist-based security review of mobile apps (iOS/Android) covering storage, transport, auth, and API communication. |
| **Who buys it** | Startups with mobile products, agencies building client apps. |
| **Why** | Mobile apps handle sensitive user data; OWASP MASVS provides a clear framework. |
| **Nenad** | Lead: API/backend communication review, auth flow testing |
| **Ugur** | Support: binary/storage checks, network traffic analysis (Wireshark) |
| **Tools** | OWASP MASVS checklist, Wireshark, mitmproxy, adb/Xcode tools |
| **Time to deliver** | 2–4 business days |
| **Price range** | €1,000–€3,000 |
| **Learn first** | OWASP MASVS, mobile proxy setup (mitmproxy) |

---

### 1.6 Limited-Scope Penetration Test

| Field | Detail |
|-------|--------|
| **What it is** | Targeted penetration test of a specific application or network segment (not full red-team). |
| **Who buys it** | SMBs needing compliance evidence, agencies with security-conscious clients. |
| **Why** | Demonstrates due diligence; satisfies ISO 27001 or client security questionnaire. |
| **Nenad** | Lead: web app exploitation, report with evidence |
| **Ugur** | Lead: network recon (Nmap), infrastructure testing, remediation guidance |
| **Tools** | Burp Suite, Nmap, Metasploit (lab-validated techniques only), Nessus Essentials |
| **Time to deliver** | 5–10 business days |
| **Price range** | €3,000–€8,000 |
| **Learn first** | PortSwigger labs (50+), TryHackMe Jr Pentester path, Metasploit basics — **offer only after Week 8** |

---

## Category 2: Work-Specific Security

Ongoing security support for development teams and organizations.

---

### 2.1 Monthly Security Retainer

| Field | Detail |
|-------|--------|
| **What it is** | Recurring monthly security support: dependency scans, advisory calls, ad-hoc reviews. |
| **Who buys it** | Startups with ongoing dev but no security hire, agencies with multiple client projects. |
| **Why** | Continuous security at a fraction of a full-time security engineer salary. |
| **Nenad** | Monthly code review sprint, advisory calls, training |
| **Ugur** | Dependency scans, pipeline maintenance, infrastructure checks |
| **Tools** | Semgrep, npm audit, Trivy, Notion for tracking |
| **Time to deliver** | Ongoing (8–32 hrs/month) |
| **Price range** | €1,500–€4,000/month |
| **Learn first** | Retainer SOW template, monthly reporting format |

---

### 2.2 Secure SDLC Advisory

| Field | Detail |
|-------|--------|
| **What it is** | Help a dev team integrate security into their software development lifecycle (design → deploy). |
| **Who buys it** | Growing startups (10–30 devs), agencies formalizing their process. |
| **Why** | Shift-left security reduces cost of fixes; investors and enterprise clients ask for it. |
| **Nenad** | Lead: threat modeling workshops, secure coding standards, code review process |
| **Ugur** | Lead: CI/CD security gates, automated scanning integration, pipeline templates |
| **Tools** | OWASP SAMM, threat modeling (OWASP Threat Dragon), Semgrep, GitHub Actions |
| **Time to deliver** | 2–4 weeks initial setup + optional retainer |
| **Price range** | €2,500–€6,000 (setup) + optional retainer |
| **Learn first** | OWASP SAMM, OWASP Threat Dragon, secure SDLC frameworks |

---

### 2.3 Security Awareness Training for Dev Teams

| Field | Detail |
|-------|--------|
| **What it is** | Interactive 2-hour workshop covering OWASP Top 10, secure coding, and real-world breach examples. |
| **Who buys it** | Dev agencies (team upskilling), startups onboarding new developers, SMBs with compliance needs. |
| **Why** | Developers are the first line of defense; 1 workshop prevents months of vulnerability fixes. |
| **Nenad** | Lead: presentation, live demo of common vulnerabilities, Q&A |
| **Ugur** | Co-deliver: DevSecOps section, pipeline security demo |
| **Tools** | Slide deck, DVWA or WebGoat demo, interactive exercises |
| **Time to deliver** | 2 hours (+ 2 hours prep first time) |
| **Price range** | €600–€1,200 per session |
| **Learn first** | OWASP Top 10, prepare 1 demo app with intentional vulnerabilities |

---

### 2.4 Incident Response Readiness

| Field | Detail |
|-------|--------|
| **What it is** | Create an incident response plan, runbooks, and communication templates for a dev team. |
| **Who buys it** | Startups preparing for scale, SMBs with compliance requirements (GDPR breach notification). |
| **Why** | Most startups have no plan for "what if we get breached"; GDPR requires 72-hour notification. |
| **Nenad** | Lead: communication templates, severity classification, stakeholder notification plan |
| **Ugur** | Lead: technical runbooks (log analysis, containment steps), tooling setup |
| **Tools** | Incident response template, logging review, runbook format |
| **Time to deliver** | 3–5 business days |
| **Price range** | €1,500–€3,500 |
| **Learn first** | NIST incident response framework, GDPR breach notification requirements |

---

### 2.5 Security Champion Program Setup

| Field | Detail |
|-------|--------|
| **What it is** | Designate and train 1–2 developers as internal security champions with ongoing support from us. |
| **Who buys it** | Dev agencies, mid-size startups building internal security culture. |
| **Why** | Scales security knowledge without hiring a full-time security engineer. |
| **Nenad** | Lead: champion training curriculum, monthly champion calls |
| **Ugur** | Support: tooling setup for champions, automated scan configuration |
| **Tools** | Training materials, Semgrep, monthly check-in template |
| **Time to deliver** | 1 week setup + 3 months support |
| **Price range** | €2,000 setup + €1,000/month (3-month minimum) |
| **Learn first** | Security champion program frameworks (OWASP SAMM) |

---

## Category 3: Service-Specific Security

Security for SaaS products, APIs, and platform services.

---

### 3.1 SaaS Multi-Tenant Security Review

| Field | Detail |
|-------|--------|
| **What it is** | Assessment of tenant isolation, data segregation, and access controls in a multi-tenant SaaS application. |
| **Who buys it** | B2B SaaS startups, platform companies onboarding enterprise clients. |
| **Why** | Tenant escape is a critical SaaS vulnerability; enterprise clients ask about it in security questionnaires. |
| **Nenad** | Lead: application-level isolation testing, IDOR/BOLA across tenants |
| **Ugur** | Support: database/config isolation review, infrastructure segmentation |
| **Tools** | Burp Suite, manual testing with multiple test accounts, OWASP ASVS |
| **Time to deliver** | 3–7 business days |
| **Price range** | €2,000–€5,000 |
| **Learn first** | SaaS security best practices, OWASP ASVS V4 access control |

---

### 3.2 Authentication & Session Security Audit

| Field | Detail |
|-------|--------|
| **What it is** | Deep review of authentication flows, session management, OAuth/OIDC implementation, and password policies. |
| **Who buys it** | Any app with user accounts; especially startups implementing auth for the first time. |
| **Why** | Broken auth is OWASP #1; most breaches start with credential or session compromise. |
| **Nenad** | Lead: auth flow testing, session fixation/hijacking checks, OAuth review |
| **Ugur** | Support: token storage review, cookie configuration, HTTPS enforcement |
| **Tools** | Burp Suite, jwt.io, OAuth debugger, browser dev tools |
| **Time to deliver** | 2–4 business days |
| **Price range** | €1,000–€2,500 |
| **Learn first** | OWASP Authentication Cheat Sheet, OAuth 2.0 security best practices |

---

### 3.3 Webhook & Integration Security Review

| Field | Detail |
|-------|--------|
| **What it is** | Security assessment of webhook endpoints, third-party integrations, and API key management. |
| **Who buys it** | SaaS platforms with integrations (Stripe, Slack, etc.), automation-heavy startups. |
| **Why** | Webhooks are often unauthenticated; integration keys leak in repos and logs. |
| **Nenad** | Lead: webhook auth testing, payload validation review |
| **Ugur** | Lead: API key rotation audit, secret scanning in repos, logging review |
| **Tools** | Burp Suite, truffleHog/git-secrets, webhook testing tools |
| **Time to deliver** | 1–3 business days |
| **Price range** | €800–€2,000 |
| **Learn first** | Webhook security best practices, secret scanning tools |

---

## Category 4: Product-Specific Security

Security for software products, infrastructure, and dependencies.

---

### 4.1 Dependency / Vulnerability Audit

| Field | Detail |
|-------|--------|
| **What it is** | Comprehensive scan of all project dependencies for known vulnerabilities, with triaged remediation report. |
| **Who buys it** | Any dev team with a codebase; especially before audits, funding rounds, or client deliveries. |
| **Why** | 80%+ of code in modern apps is third-party; known CVEs are the easiest attack vector. |
| **Nenad** | Support: review findings in application context |
| **Ugur** | Lead: SCA scanning, CVE triage, remediation prioritization, report |
| **Tools** | npm audit, OWASP Dependency-Check, Trivy, Snyk (free tier), pip-audit |
| **Time to deliver** | 1–2 business days |
| **Price range** | €400–€1,200 |
| **Learn first** | npm audit, OWASP Dependency-Check, CVE severity scoring (CVSS) — **sell from Week 2** |

---

### 4.2 Docker & Container Security Hardening

| Field | Detail |
|-------|--------|
| **What it is** | Audit and harden Dockerfiles, container images, and runtime configurations. |
| **Who buys it** | Teams using Docker in production, startups containerizing for the first time. |
| **Why** | Default Docker configs are insecure; container escapes and image vulnerabilities are common. |
| **Nenad** | Support: application-level container review |
| **Ugur** | Lead: Dockerfile hardening, Trivy image scan, CIS Docker Benchmark, report |
| **Tools** | Trivy, Docker Bench Security, Hadolint, CIS benchmarks |
| **Time to deliver** | 1–3 business days |
| **Price range** | €800–€2,000 |
| **Learn first** | CIS Docker Benchmark, Trivy, Dockerfile best practices |

---

### 4.3 DevSecOps Pipeline Setup

| Field | Detail |
|-------|--------|
| **What it is** | Integrate security scanning (SAST, SCA, secret detection) into CI/CD pipelines. |
| **Who buys it** | Startups and agencies wanting automated security in their build process. |
| **Why** | Catch vulnerabilities on every commit instead of once a year; required for mature SDLC. |
| **Nenad** | Support: Semgrep rule configuration for application code |
| **Ugur** | Lead: GitHub Actions / GitLab CI pipeline, tool integration, documentation |
| **Tools** | GitHub Actions, Semgrep, Trivy, truffleHog, OWASP Dependency-Check |
| **Time to deliver** | 3–7 business days |
| **Price range** | €1,500–€4,000 |
| **Learn first** | GitHub Actions security workflows, Semgrep CI integration — **sell from Week 3** |

---

### 4.4 SBOM Generation & Review

| Field | Detail |
|-------|--------|
| **What it is** | Generate a Software Bill of Materials (SBOM) for a project and review for critical vulnerabilities. |
| **Who buys it** | Companies facing supply chain compliance (EU Cyber Resilience Act prep), enterprise clients. |
| **Why** | SBOMs are becoming a legal and procurement requirement; early adopters win enterprise deals. |
| **Nenad** | Support: application context for dependency risk |
| **Ugur** | Lead: SBOM generation (CycloneDX/SPDX), vulnerability cross-reference, report |
| **Tools** | Syft, Trivy, OWASP Dependency-Track, CycloneDX |
| **Time to deliver** | 1–2 business days |
| **Price range** | €600–€1,500 |
| **Learn first** | CycloneDX format, Syft tool, EU Cyber Resilience Act basics |

---

### 4.5 OWASP Top 10 Remediation Sprint

| Field | Detail |
|-------|--------|
| **What it is** | Identify and fix the most critical OWASP Top 10 vulnerabilities in a codebase within a focused sprint. |
| **Who buys it** | Teams that failed a security audit, startups before launch, agencies with security-conscious clients. |
| **Why** | Fixes vulnerabilities AND delivers a cleaner codebase; tangible ROI. |
| **Nenad** | Lead: vulnerability identification, code fixes, verification |
| **Ugur** | Support: dependency updates, config fixes, CI/CD hardening |
| **Tools** | Semgrep, Burp Suite, OWASP ZAP, git |
| **Time to deliver** | 3–7 business days |
| **Price range** | €1,500–€4,000 |
| **Learn first** | OWASP Top 10, secure coding fixes for each category |

---

## Quick Reference: Service → Lead → Price

| Service | Lead | Price (EUR) | Sell From |
|---------|------|-------------|-----------|
| Dependency audit | Ugur | €400–€1,200 | Week 2 |
| Secure code review | Nenad | €800–€2,500 | Week 2 |
| Pre-launch audit | Both | €800–€2,000 | Week 3 |
| DevSecOps pipeline | Ugur | €1,500–€4,000 | Week 3 |
| Web app assessment | Nenad | €1,200–€5,000 | Week 5 |
| API security review | Nenad | €1,000–€3,500 | Week 6 |
| Security training | Nenad | €600–€1,200 | Week 4 |
| Monthly retainer | Both | €1,500–€4,000/mo | Month 3 |
| Limited pentest | Both | €3,000–€8,000 | Week 8+ |

---

## Related Documents

- [BUSINESS_PLAN.md](BUSINESS_PLAN.md) — Pricing strategy and revenue targets
- [PRODUCTS_CATALOG.md](PRODUCTS_CATALOG.md) — Digital product equivalents
- [TOOLS_AND_STACK.md](TOOLS_AND_STACK.md) — Tools for each service
- [STEP_BY_STEP_GUIDE.md](STEP_BY_STEP_GUIDE.md) — Client-to-service decision tree
- [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md) — When to learn each skill
