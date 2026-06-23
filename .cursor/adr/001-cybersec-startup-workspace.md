# ADR 001: Cybersecurity Startup Workspace Structure

**Status:** Accepted  
**Date:** 2026-06-23  
**Deciders:** Nenad Kalicanin, Ugur Özdamar

---

## Context

Two full-stack developers based in Dortmund, Germany want to pivot into cybersecurity as a business — starting immediately. They have strong software engineering foundations (web development, DevOps, deployment pipelines) but no formal security certifications yet. They need a structured, executable workspace that enables revenue from Week 1 while building security expertise over 12 weeks.

Key constraints:
- Income must come before certifications
- All pricing in EUR (German/EU market)
- Services must be deliverable with current dev skills plus 1–4 weeks of security learning
- No fluff — every document item must be actionable
- Developer-native security is the fastest market entry path

---

## Decision

### 1. Document Workspace Structure

Create 10 core documents in `cybersec-startup/` plus `PROJECT.md` as the single source of truth:

| Document | Role |
|----------|------|
| PROJECT.md | Index, principles, team overview |
| STEP_BY_STEP_GUIDE.md | Master execution (start here) |
| BUSINESS_PLAN.md | Strategy, pricing, revenue targets |
| GTM_STRATEGY.md | 30-day first-client playbook |
| SERVICES_CATALOG.md | Sellable services with pricing |
| PRODUCTS_CATALOG.md | Passive income digital products |
| LEARNING_ROADMAP.md | 12-week income-first learning plan |
| CERTIFICATIONS.md | Google Cybersecurity + Network+ study plans |
| TOOLS_AND_STACK.md | Tool install and usage reference |
| Nenad.md / Ugur.md | Personal profiles, focus areas, milestones |

### 2. Income-First Operating Model

Certifications (Google Cybersecurity Certificate, CompTIA Network+) enhance credibility and pricing but **never gate revenue**. Services are sellable from Week 1–2 using existing dev skills layered with basic security knowledge.

### 3. Developer-Native Positioning

Target markets where dev backgrounds are a competitive advantage:
- Secure code review (not generic pentesting)
- DevSecOps pipeline setup (not enterprise GRC)
- Dependency/vulnerability audits (not compliance audits)
- Web app security assessments (not red-team operations)

### 4. Role Split

| Founder | Lead Areas |
|---------|-----------|
| Nenad Kalicanin | Web app security, secure code review, API security, developer training, client reports |
| Ugur Özdamar | DevSecOps, dependency audits, infrastructure/container hardening, CI/CD security, digital products |

Shared: client calls, sales outreach, learning, certifications.

### 5. Brand

Use placeholder `[Company Name]` until founders agree on a final brand. All client-facing documents reference the placeholder consistently.

### 6. Pricing

All prices in EUR. Entry hourly rate €75–€85; standard €85–€100 after cert in progress; certified €100–€120.

---

## Consequences

### Positive

- Founders can start outreach and selling on Day 0
- Clear role split prevents overlap and gaps
- 12-week learning roadmap ties every study hour to a sellable skill
- Cross-referenced documents form a coherent operating system
- Revenue targets are realistic for a 2-person dev-native consultancy

### Negative / Risks

- Placeholder brand must be replaced before significant client-facing work
- Income-first model risks over-promising if founders skip learning weeks
- 2-person team limits concurrent engagements to 2–3 clients
- No legal entity established yet — founders must consult Steuerberater before invoicing

### Mitigations

- Red flags section in STEP_BY_STEP_GUIDE.md prevents over-promising
- SERVICES_CATALOG.md includes "sell from Week X" gates for advanced services
- SOW template and 50% upfront payment required for all projects > €500
- Legal structure recommendation (Freiberufler → GbR) documented in BUSINESS_PLAN.md

---

## Alternatives Considered

| Alternative | Why Rejected |
|-------------|-------------|
| Cert-first approach (no selling until certified) | Delays revenue 3–6 months; unnecessary for dev-security niche |
| Generic cybersecurity consultancy positioning | Dev-native niche is faster to market and higher margin |
| Single shared profile (no role split) | Nenad and Ugur have complementary skills; split enables parallel delivery |
| USD pricing | Both founders based in Germany; EUR is natural for target market |
| Fewer documents (3–4 files) | Insufficient structure for two founders operating independently on sales and delivery |

---

## Related Documents

- [PROJECT.md](../PROJECT.md) — Workspace index
- [BUSINESS_PLAN.md](../cybersec-startup/BUSINESS_PLAN.md) — Business model
- [STEP_BY_STEP_GUIDE.md](../cybersec-startup/STEP_BY_STEP_GUIDE.md) — Execution guide
