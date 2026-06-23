# Learning Roadmap — 12 Weeks

Income-first learning plan. Every week ties study to a sellable skill or deliverable. Certifications enhance credibility but never gate revenue.

**Team:** Nenad Kalicanin + Ugur Özdamar  
**Time commitment:** 10–15 hours/week each (5 hrs learning + 5 hrs practice + 5 hrs selling/delivering)

---

## Phase Overview

| Phase | Weeks | Focus | Revenue Goal |
|-------|-------|-------|--------------|
| **Earn while learning** | 1–4 | OWASP, SAST/SCA, secure coding, ZAP | First paid client (€400–€2,000) |
| **Expand tooling** | 5–8 | Burp Suite, Nmap, Wireshark, Metasploit basics | €2,000–€5,000/mo combined |
| **Certify** | 9–12 | Google Cybersecurity Certificate | Raise rates 15%; cert on LinkedIn |
| **Post-week 12** | 13–20 | CompTIA Network+ | Enterprise-adjacent clients |

---

## Week 1: OWASP Top 10 + Threat Modeling Basics

| | Detail |
|---|--------|
| **Learn** | OWASP Top 10 (2021), basic threat modeling (STRIDE), security vs. functionality trade-offs |
| **Practice** | Review your own GitHub repos for OWASP issues; review 2 open-source web apps (e.g., OWASP Juice Shop, DVWA) |
| **Sell** | Offer free 30-min "security quick scan" to 5 contacts (LinkedIn, friends, former colleagues) |
| **Nenad focus** | Map OWASP categories to code patterns you already know (XSS in React, SQLi in APIs) |
| **Ugur focus** | Run `npm audit` and `pip audit` on 3 repos; document findings format |
| **Free resources** | [OWASP Top 10](https://owasp.org/Top10/), [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling), [TryHackMe — OWASP Top 10](https://tryhackme.com/room/owasptop10) (free tier) |
| **Paid resources** | — |
| **Tools to install** | Semgrep, npm audit (built-in), OWASP ZAP — see [TOOLS_AND_STACK.md](TOOLS_AND_STACK.md) |

---

## Week 2: SAST + Dependency Scanning

| | Detail |
|---|--------|
| **Learn** | Static analysis (Semgrep), dependency scanning (npm audit, OWASP Dependency-Check), CVSS scoring |
| **Practice** | Run Semgrep + npm audit on 5 repos (yours + open source); write a sample dependency audit report |
| **Sell** | **Pitch first paid dependency audit** (€400–€800) to contacts from Week 1 free scans |
| **Nenad focus** | Semgrep rules for JavaScript/TypeScript; write 3 custom rules |
| **Ugur focus** | OWASP Dependency-Check setup; Trivy for container images; lead audit delivery |
| **Free resources** | [Semgrep docs](https://semgrep.dev/docs/), [OWASP Dependency-Check](https://owasp.org/www-project-dependency-check/), [npm audit docs](https://docs.npmjs.com/cli/v8/commands/npm-audit) |
| **Paid resources** | — |
| **Tools to install** | OWASP Dependency-Check, Trivy |

---

## Week 3: Secure Coding Patterns + DevSecOps Intro

| | Detail |
|---|--------|
| **Learn** | Secure auth (JWT, sessions, OAuth), input validation, output encoding, secrets management |
| **Practice** | Fix 5 vulnerabilities in a deliberately vulnerable app (WebGoat or Juice Shop) |
| **Sell** | Pitch secure code review (€800–€1,500) and DevSecOps pipeline setup (€1,500–€3,000) |
| **Nenad focus** | Draft OWASP Top 10 Developer Guide outline (3 chapters); demo auth flaws with Burp |
| **Ugur focus** | Build first GitHub Actions security workflow (Semgrep + npm audit on push) |
| **Free resources** | [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/), [WebGoat](https://owasp.org/www-project-webgoat/), [PortSwigger — Authentication](https://portswigger.net/web-security/authentication) |
| **Paid resources** | — |
| **Tools to install** | GitHub Actions (account), truffleHog or git-secrets |

---

## Week 4: Automated Scanning + First Deliverables

| | Detail |
|---|--------|
| **Learn** | OWASP ZAP automated scanning, scan configuration, false positive triage, report writing |
| **Practice** | Run full ZAP scan on staging app; write a 5-page sample security report |
| **Sell** | Deliver first paid engagement; pitch security awareness training (€600–€1,200) |
| **Nenad focus** | Complete sample vulnerability report; refine report template |
| **Ugur focus** | Publish dependency audit script on GitHub (free lead magnet) |
| **Free resources** | [OWASP ZAP docs](https://www.zaproxy.org/docs/), [TryHackMe — Introduction to Web Application Security](https://tryhackme.com/room/introwebapplicationsecurity) |
| **Paid resources** | — |
| **Deliverable** | First paid client delivery + GitHub lead magnet live |

---

## Week 5: Burp Suite + Reconnaissance

| | Detail |
|---|--------|
| **Learn** | Burp Suite Community: proxy, repeater, intruder, scanner; Nmap basics; recon methodology |
| **Practice** | Complete 5 PortSwigger Web Academy labs; Nmap scan on HackTheBox or TryHackMe target |
| **Sell** | Pitch web app security assessment (€1,200–€3,000); launch Secure SDLC Checklist on Gumroad (€19) |
| **Nenad focus** | Burp Suite proxy setup; manual testing workflow; 5 PortSwigger labs |
| **Ugur focus** | Nmap installation and basic scans; network recon on lab environment |
| **Free resources** | [PortSwigger Web Academy](https://portswigger.net/web-security), [Nmap docs](https://nmap.org/book/man.html), [TryHackMe — Nmap](https://tryhackme.com/room/furthernmap) |
| **Paid resources** | TryHackMe Premium (€10/month) — optional |
| **Tools to install** | Burp Suite Community, Nmap |

---

## Week 6: Burp Deep Dive + API Security

| | Detail |
|---|--------|
| **Learn** | Burp active scanning, session handling, OWASP API Security Top 10 |
| **Practice** | Complete 10 PortSwigger labs (focus: injection, auth, access control); API testing with Postman + Burp |
| **Sell** | Pitch API security review (€1,000–€2,500); launch Dependency Audit SOP on Gumroad (€29) |
| **Nenad focus** | API security testing methodology; API Security Checklist draft |
| **Ugur focus** | Wireshark installation; capture HTTP/TLS traffic from a web app |
| **Free resources** | [OWASP API Security Top 10](https://owasp.org/API-Security/), [PortSwigger — API testing](https://portswigger.net/web-security/api-testing) |
| **Paid resources** | — |
| **Tools to install** | Wireshark, Postman |

---

## Week 7: Network Analysis + Container Security

| | Detail |
|---|--------|
| **Learn** | Wireshark protocol analysis (HTTP, TLS, DNS); Docker security (CIS benchmarks, Trivy); infrastructure basics |
| **Practice** | Analyze traffic from a web app login flow; harden a Dockerfile using CIS benchmarks |
| **Sell** | Pitch Docker hardening (€800–€2,000); launch Docker Playbook + API Checklist on Gumroad |
| **Nenad focus** | Complete 10 more PortSwigger labs (50 total); refine web app assessment methodology |
| **Ugur focus** | Docker Bench Security; Trivy image scanning; Infrastructure checklist v1 |
| **Free resources** | [Wireshark User Guide](https://www.wireshark.org/docs/wsug_html_chunked/), [CIS Docker Benchmark](https://www.cisecurity.org/benchmark/docker), [Trivy docs](https://aquasecurity.github.io/trivy/) |
| **Paid resources** | — |
| **Tools to install** | Docker Bench Security, Hadolint |

---

## Week 8: Reporting + Advanced Tooling

| | Detail |
|---|--------|
| **Learn** | Professional report writing, evidence collection, remediation prioritization; Metasploit basics (lab only) |
| **Practice** | Write a complete vulnerability assessment report (use real or lab findings); Metasploit on TryHackMe |
| **Sell** | Pitch limited-scope pentest (€3,000–€5,000); launch CI/CD Playbook + Report Template on Gumroad |
| **Nenad focus** | Vulnerability report template v1 (sellable product); Metasploit basics on TryHackMe |
| **Ugur focus** | CI/CD Security Gates Playbook finalization; Nessus Essentials scan on lab |
| **Free resources** | [TryHackMe — Metasploit Intro](https://tryhackme.com/room/rpmetasploit), [Nessus Essentials](https://www.tenable.com/products/nessus/nessus-essentials), [SANS report writing guide](https://www.sans.org/white-papers/33817/) |
| **Paid resources** | — |
| **Tools to install** | Metasploit (via TryHackMe or local), Nessus Essentials |

---

## Week 9: Google Cybersecurity Certificate — Part 1

| | Detail |
|---|--------|
| **Learn** | Coursera Google Cybersecurity Cert: Courses 1–2 (Foundations of Cybersecurity, Play It Safe: Defense) |
| **Practice** | Continue PortSwigger labs (5/week); apply cert concepts to current client work |
| **Sell** | Add "Google Cybersecurity Certificate — In Progress" to LinkedIn and proposals; raise rates +€10/hr |
| **Nenad focus** | Coursera courses + client report delivery |
| **Ugur focus** | Coursera courses + Incident Response Runbook draft |
| **Free resources** | — |
| **Paid resources** | Coursera subscription (~€40/month) |
| **Cert progress** | 2/8 courses complete |

---

## Week 10: Google Cybersecurity Certificate — Part 2

| | Detail |
|---|--------|
| **Learn** | Coursera Courses 3–4 (Connect and Protect, Tools of the Trade) |
| **Practice** | Linux command line security tasks; Python scripting for security automation |
| **Sell** | Launch Security RFP Template on Gumroad (€49); pitch monthly retainer to Week 1–4 contacts |
| **Nenad focus** | Coursera courses + publish free OWASP checklist on GitHub |
| **Ugur focus** | Coursera courses + Starter Pack Bundle on Gumroad (€99) |
| **Free resources** | [Professor Messer — Network+](https://www.professormesser.com/network-plus/n10-008/n10-008-video/) (preview for post-week 12) |
| **Paid resources** | Coursera subscription |
| **Cert progress** | 4/8 courses complete |

---

## Week 11: Google Cybersecurity Certificate — Part 3

| | Detail |
|---|--------|
| **Learn** | Coursera Courses 5–6 (Assets, Threats, and Vulnerabilities; Sound the Alarm) |
| **Practice** | SIEM concepts (Splunk/Chronicle labs in course); incident detection scenarios |
| **Sell** | Pitch incident response readiness (€1,500–€3,500); follow up all outstanding proposals |
| **Nenad focus** | Coursera courses + "Security for Startups" ebook (chapters 1–3) |
| **Ugur focus** | Coursera courses + launch Incident Response Runbook on Gumroad (€39) |
| **Paid resources** | Coursera subscription |
| **Cert progress** | 6/8 courses complete |

---

## Week 12: Google Cybersecurity Certificate — Part 4 + Completion

| | Detail |
|---|--------|
| **Learn** | Coursera Courses 7–8 (Put It to Work, Capstone) + complete certificate |
| **Practice** | Capstone project; update all profiles with completed cert |
| **Sell** | Raise rates to €100–€120/hr; add cert badge to Upwork, LinkedIn, proposals; begin Network+ study |
| **Nenad focus** | Complete capstone; finalize "Security for Startups" ebook outline |
| **Ugur focus** | Complete capstone; begin Network+ study plan (see [CERTIFICATIONS.md](CERTIFICATIONS.md)) |
| **Paid resources** | Coursera subscription (final month) |
| **Cert progress** | 8/8 courses — **CERTIFICATE COMPLETE** |

---

## Post-Week 12: CompTIA Network+ (Weeks 13–20)

See [CERTIFICATIONS.md](CERTIFICATIONS.md) for the full 8-week Network+ study plan.

| Week | Focus |
|------|-------|
| 13–14 | Network fundamentals, OSI model, TCP/IP, subnetting |
| 15–16 | Network infrastructure, routing, switching, VLANs |
| 17–18 | Network security, firewalls, VPNs, wireless |
| 19 | Practice exams, weak area review |
| 20 | **Take Network+ exam** |

**While studying:** Continue delivering client work, selling products, and raising rates. Network+ enhances infrastructure/DevSecOps positioning — it does not pause revenue.

---

## Resource Library

### Free Resources

| Resource | URL | Best For |
|----------|-----|----------|
| OWASP Top 10 | https://owasp.org/Top10/ | Week 1+ |
| PortSwigger Web Academy | https://portswigger.net/web-security | Weeks 5–8 |
| TryHackMe (free rooms) | https://tryhackme.com | Weeks 1–8 |
| OWASP Cheat Sheet Series | https://cheatsheetseries.owasp.org/ | Week 3+ |
| Semgrep docs | https://semgrep.dev/docs/ | Week 2+ |
| Professor Messer Network+ | https://www.professormesser.com/ | Weeks 13–20 |
| HackTheBox (free tier) | https://www.hackthebox.com | Weeks 5+ |
| OWASP WebGoat | https://owasp.org/www-project-webgoat/ | Week 3+ |

### Paid Resources

| Resource | Cost (EUR) | Best For |
|----------|------------|----------|
| Coursera (Google Cybersecurity Cert) | ~€40/month × 4 = €160 | Weeks 9–12 |
| TryHackMe Premium | €10/month | Weeks 5–8 (optional) |
| CompTIA Network+ exam voucher | ~€358 | Week 20 |
| Burp Suite Pro (optional) | €115/month | Month 4+ (Community is free) |
| HackTheBox VIP | €14/month | Weeks 5+ (optional) |

### Hands-On Labs

| Platform | When | Focus |
|----------|------|-------|
| TryHackMe | Weeks 1–8 | OWASP Top 10, Nmap, Metasploit intro, web security |
| PortSwigger Web Academy | Weeks 5–8 | Burp Suite, injection, auth, API testing |
| HackTheBox | Weeks 5+ | Realistic targets, privilege escalation basics |
| OWASP WebGoat / Juice Shop | Weeks 3–4 | Vulnerable app practice |
| Coursera labs | Weeks 9–12 | SIEM, Linux, Python, networking (cert-integrated) |

---

## Weekly Rhythm

| Day | Activity | Hours |
|-----|----------|-------|
| Monday | Learning (courses, docs, videos) | 2–3 |
| Tuesday | Hands-on practice (labs, tools) | 2–3 |
| Wednesday | Outreach + sales (LinkedIn, email, Upwork) | 2–3 |
| Thursday | Client delivery or product creation | 2–3 |
| Friday | Report writing, retro, plan next week | 1–2 |

---

## Related Documents

- [CERTIFICATIONS.md](CERTIFICATIONS.md) — Detailed cert study plans
- [TOOLS_AND_STACK.md](TOOLS_AND_STACK.md) — Tool install guide per week
- [SERVICES_CATALOG.md](SERVICES_CATALOG.md) — What to sell each week
- [PRODUCTS_CATALOG.md](PRODUCTS_CATALOG.md) — Products to create each week
- [Nenad.md](Nenad.md) / [Ugur.md](Ugur.md) — Personal weekly milestones
- [STEP_BY_STEP_GUIDE.md](STEP_BY_STEP_GUIDE.md) — Daily execution guide
