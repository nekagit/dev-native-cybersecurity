---
title: "Service Decision Tree & Red Flags"
sidebar_position: 1
source: STEP_BY_STEP_GUIDE.md#5-6
completed: false
---

# Service Decision Tree & Red Flags

## Learning objectives

- Match client situation to service
- Avoid scope creep and over-promising

## Source reference

Canonical: [`STEP_BY_STEP_GUIDE.md#5-6`](../../../../cybersec-startup/STEP_BY_STEP_GUIDE.md)

## Concept

 Tree: Which Service Do I Pitch?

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



## Try it yourself

For 3 fictional prospects, pick the right service and EUR quote using the quick pitch guide.



## Checkpoint

You can say no to a full pentest for €500 without guilt.


---

**Next:** [Executive Summary](../business/executive-summary)

