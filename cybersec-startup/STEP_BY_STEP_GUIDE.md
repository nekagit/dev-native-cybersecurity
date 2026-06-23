# Step-by-Step Guide — Get Shit Done

The master execution walkthrough. Sequential, numbered, no fluff. Start here.

**Team:** Nenad Kalicanin + Ugur Özdamar  
**Company:** [Company Name]

---

## 1. Today (Day 0): Next 2 Hours

Do these in order. Do not skip.

### Hour 1: Orient + Pick Services

| Step | Action | Time |
|------|--------|------|
| 1.1 | Read [PROJECT.md](../PROJECT.md) (5 min) | 5 min |
| 1.2 | Skim [SERVICES_CATALOG.md](SERVICES_CATALOG.md) — focus on "Quick Reference" table at bottom (10 min) | 10 min |
| 1.3 | **Pick 2 services to pitch this week:** Nenad picks 1 app-security service; Ugur picks 1 DevSecOps/audit service | 5 min |
| 1.4 | Agree on pricing for each (use price ranges from catalog; start at lower end) | 5 min |
| 1.5 | Create shared Notion page: "Pipeline" with columns: Name, Company, Channel, Date, Status, Follow-up | 10 min |
| 1.6 | Install Week 1 tools: Semgrep (`pip install semgrep`), verify npm audit works | 15 min |
| 1.7 | Run `semgrep --config=auto` and `npm audit` on one of your own repos — see what output looks like | 10 min |

### Hour 2: First Outreach

| Step | Action | Time |
|------|--------|------|
| 2.1 | Update LinkedIn headline (see [GTM_STRATEGY.md](GTM_STRATEGY.md) Day 1 templates) | 10 min |
| 2.2 | Write list of 20 people to contact (former colleagues, dev friends, startup founders, agency owners) | 10 min |
| 2.3 | Send 10 LinkedIn messages using DM Template 1 or 2 from [GTM_STRATEGY.md](GTM_STRATEGY.md) | 30 min |
| 2.4 | Log all 10 in Notion Pipeline | 5 min |
| 2.5 | Schedule 30-min sync for tomorrow: review responses, plan Day 1–3 setup | 5 min |

**Day 0 done.** You have tools installed, services picked, and 10 outreach messages sent.

---

## 2. This Week: Foundation Setup (Days 1–7)

Follow [GTM_STRATEGY.md](GTM_STRATEGY.md) Days 1–7 in parallel with learning Week 1 from [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md).

### Checklist

- [ ] LinkedIn profiles optimized (both founders)
- [ ] GitHub `security-portfolio` repo created with README + 1 checklist
- [ ] Cal.com booking link live (free 30-min consultation)
- [ ] Landing page live (Carrd or GitHub Pages)
- [ ] Notion workspace: Pipeline, Clients, SOWs, Learning, Products
- [ ] 1-page SOW template created
- [ ] Pricing sheet with all services from [SERVICES_CATALOG.md](SERVICES_CATALOG.md)
- [ ] 50 LinkedIn DMs sent (10/day over 5 days)
- [ ] 20 cold emails to dev agencies sent
- [ ] Week 1 learning complete: OWASP Top 10 reviewed, 2 open-source apps assessed
- [ ] 5 free 30-min security scans offered to contacts

---

## 3. First Sale Checklist

Complete every item before calling the engagement "sold."

- [ ] **Discovery call completed** — understand client's stack, pain, and timeline
- [ ] **Service selected** — mapped from [SERVICES_CATALOG.md](SERVICES_CATALOG.md) using decision tree (Section 5 below)
- [ ] **Scope defined** — what's included, what's excluded, number of repos/apps/endpoints
- [ ] **SOW sent** — 1-page document with scope, deliverables, timeline, price, payment terms
- [ ] **SOW signed** — client confirms in email or digital signature
- [ ] **50% payment received** — for projects over €500 (bank transfer or Stripe invoice)
- [ ] **Access provided** — client grants repo access, staging URL, or VPN credentials
- [ ] **Engagement delivered** — report/checklist/fixes per SOW
- [ ] **Report reviewed internally** — other founder reviews before sending to client
- [ ] **Final report sent** — with executive summary, findings, remediation, severity ratings
- [ ] **Remaining 50% payment received**
- [ ] **Testimonial requested** — ask client for 2–3 sentences on LinkedIn or email
- [ ] **Case study written** — anonymized, added to portfolio repo

---

## 4. Weekly Operating Rhythm

Repeat this every week indefinitely.

| Day | Focus | Hours | Activities |
|-----|-------|-------|------------|
| **Monday** | Learning | 2–3 | Coursera courses (Weeks 9+), PortSwigger labs, TryHackMe, reading |
| **Tuesday** | Practice | 2–3 | Hands-on labs, tool practice, scan own repos, write product content |
| **Wednesday** | Outreach + Sales | 2–3 | LinkedIn DMs (10), emails (5), Upwork proposals (3), follow-ups |
| **Thursday** | Delivery | 2–3 | Client work, report writing, product creation, pipeline setup |
| **Friday** | Review + Plan | 1–2 | Weekly retro, update pipeline, plan next week, publish content |

### Weekly Retro Questions (Friday, 15 min)

1. How many outreach messages sent this week?
2. How many responses / calls booked?
3. Any proposals sent? Clients closed?
4. Revenue this week (EUR)?
5. What did we learn? What was hard?
6. What are the top 3 priorities for next week?

### Monthly Review (Last Friday of Month)

1. Revenue vs. target (see [BUSINESS_PLAN.md](BUSINESS_PLAN.md))
2. Pipeline health: how many leads at each stage?
3. Which services sold? Which didn't? Adjust pitch.
4. Product sales on Gumroad?
5. Learning progress vs. [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md)?
6. Rate adjustment needed?

---

## 5. Decision Tree: Which Service Do I Pitch?

Use this when a prospect responds or you identify a potential client.

```mermaid
flowchart TD
    Start[Prospect_Identified] --> Q1{What_is_their_situation?}

    Q1 -->|Pre_launch_startup| PreLaunch[Pre_Launch_Security_Audit_€800-2000]
    Q1 -->|Dev_agency_with_clients| Agency{What_do_they_need?}
    Q1 -->|Has_dev_team_no_security| DevTeam{What_is_the_pain?}
    Q1 -->|SaaS_product| SaaS{SaaS_type?}
    Q1 -->|Just_wants_cheapest_option| Cheap[Dependency_Audit_€400-800]

    Agency -->|Before_client_handoff| CodeReview[Secure_Code_Review_€800-2500]
    Agency -->|Ongoing_need| Retainer[Monthly_Retainer_€1500-4000]
    Agency -->|Pipeline_setup| DevSecOps[DevSecOps_Pipeline_€1500-4000]

    DevTeam -->|Vulnerable_dependencies| DepAudit[Dependency_Audit_€400-1200]
    DevTeam -->|No_CI_security| DevSecOps
    DevTeam -->|Team_needs_training| Training[Security_Training_€600-1200]
    DevTeam -->|Docker_in_production| Docker[Docker_Hardening_€800-2000]

    SaaS -->|Multi_tenant| MultiTenant[Multi_Tenant_Review_€2000-5000]
    SaaS -->|Auth_concerns| AuthAudit[Auth_Session_Audit_€1000-2500]
    SaaS -->|API_product| APIReview[API_Security_Review_€1000-3500]
    SaaS -->|General| WebApp[Web_App_Assessment_€1200-5000]
```

### Quick Pitch Guide

| If they say... | Pitch this | Price (EUR) | Lead |
|----------------|-----------|-------------|------|
| "We're launching next month" | Pre-launch security audit | €800–€2,000 | Both |
| "We use lots of npm packages" | Dependency audit | €400–€1,200 | Ugur |
| "Our client wants a security report" | Secure code review | €800–€2,500 | Nenad |
| "We have no security in our CI" | DevSecOps pipeline setup | €1,500–€4,000 | Ugur |
| "We need someone to check our web app" | Web app security assessment | €1,200–€5,000 | Nenad |
| "Our devs don't know about security" | Security awareness training | €600–€1,200 | Nenad |
| "We use Docker in production" | Docker hardening | €800–€2,000 | Ugur |
| "We want ongoing security support" | Monthly retainer | €1,500–€4,000/mo | Both |

---

## 6. Red Flags to Avoid

Stop and reassess if any of these appear.

### Underselling

| Red Flag | Why It's Bad | What to Do |
|----------|-------------|------------|
| Client asks for "quick look" on a large app | Scope will explode | Quote fixed price for defined scope; say no to open-ended |
| Agreeing to €200 for a full audit | Devalues market; unsustainable | Minimum engagement is €400 (dependency audit) |
| Free work beyond 30-min consultation | Attracts tire-kickers | 30 min free, then paid; no exceptions after Week 2 |

### Scope Creep

| Red Flag | Why It's Bad | What to Do |
|----------|-------------|------------|
| "Can you also check our mobile app?" mid-engagement | Unbilled work | "Happy to — let me send an addendum to the SOW" |
| "Can you fix the vulnerabilities too?" | Remediation is a separate service | Quote OWASP Top 10 Remediation Sprint separately |
| Client adds repos/URLs after SOW signed | Scope expansion | Change request with additional fee |

### Over-Promising

| Red Flag | Why It's Bad | What to Do |
|----------|-------------|------------|
| "We can do a full red-team pentest" (before Week 8) | Beyond current skill level | Offer limited-scope pentest or web app assessment instead |
| "We'll get you ISO 27001 certified" | Compliance is not our service | Refer to compliance specialist; offer secure SDLC advisory |
| "We guarantee no breaches" | Impossible to guarantee | "We identify and help remediate vulnerabilities; no one can guarantee zero risk" |
| "We need results in 24 hours" for large scope | Quality suffers | Negotiate realistic timeline or reduce scope |

### Bad Clients

| Red Flag | Why It's Bad | What to Do |
|----------|-------------|------------|
| Won't sign SOW or pay upfront | Payment risk | Do not start work |
| Won't provide repo/URL access | Can't deliver | Require access before starting |
| Asks to test production without staging | Dangerous and unprofessional | Insist on staging; document refusal if they insist |
| Compares your €1,500 audit to a €50 automated scan | Doesn't value manual review | Explain difference; if they don't get it, walk away |

---

## 7. Work Split: Nenad vs. Ugur per Engagement

### By Service Type

| Engagement Type | Nenad (Lead) | Ugur (Lead) | Split |
|----------------|:---:|:---:|:---:|
| Dependency audit | Support | **Lead** | 30/70 |
| Secure code review | **Lead** | Support (config/IaC) | 70/30 |
| Web app assessment | **Lead** | Support (ZAP, deps) | 65/35 |
| API security review | **Lead** | Support (infra headers) | 70/30 |
| DevSecOps pipeline | Support | **Lead** | 30/70 |
| Docker hardening | Support | **Lead** | 25/75 |
| Pre-launch audit | Shared | Shared | 50/50 |
| Security training | **Lead** | Co-deliver (DevSecOps section) | 60/40 |
| Monthly retainer | Code review + training | Scans + pipeline | 50/50 |
| Limited pentest | Web exploitation | Network recon | 50/50 |

### By Activity

| Activity | Nenad | Ugur |
|----------|-------|------|
| Client discovery calls | Both attend; Nenad leads conversation | Both attend; Ugur leads technical scoping |
| Report writing | Lead writer (executive summary, findings) | Technical sections (infra, deps, pipeline) |
| Sales outreach | 50% of messages | 50% of messages |
| Learning | Web/API security focus | DevSecOps/infra focus |
| Product creation | Content (guides, ebooks) | Build (playbooks, scripts, CI/CD templates) |
| Tool maintenance | Burp, ZAP, PortSwigger labs | Semgrep, Trivy, GitHub Actions, Docker tools |

### Engagement Workflow

```
1. Lead comes in (either founder)
2. Discovery call (both attend)
3. Scope + SOW drafted by lead founder
4. Other founder reviews SOW
5. SOW sent to client
6. Work split per table above
7. Lead founder manages client communication
8. Other founder reviews deliverable before sending
9. Report delivered; payment collected
10. Testimonial + case study (both contribute)
```

---

## 8. Next Steps After Reading This

| Priority | Action | Document |
|----------|--------|----------|
| **Now** | Execute Day 0 (Section 1) | This file |
| **This week** | Foundation setup (Section 2) | [GTM_STRATEGY.md](GTM_STRATEGY.md) |
| **This week** | Start Week 1 learning | [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md) |
| **This week** | Install tools | [TOOLS_AND_STACK.md](TOOLS_AND_STACK.md) |
| **When prospect appears** | Use decision tree (Section 5) | [SERVICES_CATALOG.md](SERVICES_CATALOG.md) |
| **Ongoing** | Weekly rhythm (Section 4) | This file |

---

## Related Documents

- [PROJECT.md](../PROJECT.md) — Workspace index
- [GTM_STRATEGY.md](GTM_STRATEGY.md) — 30-day client acquisition playbook
- [SERVICES_CATALOG.md](SERVICES_CATALOG.md) — Full service details and pricing
- [BUSINESS_PLAN.md](BUSINESS_PLAN.md) — Strategy and revenue targets
- [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md) — Weekly learning plan
- [TOOLS_AND_STACK.md](TOOLS_AND_STACK.md) — Tool install guide
- [Nenad.md](Nenad.md) / [Ugur.md](Ugur.md) — Personal profiles and milestones
