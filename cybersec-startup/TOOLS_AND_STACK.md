# Tools & Stack

Complete list of tools to install, learn, and use. Organized by install week (aligned with [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md)) and category.

**Platform:** Linux (Ubuntu/Debian) — both founders' dev machines in Dortmund.

---

## Install Schedule by Week

| Week | Tools to Install |
|------|-----------------|
| 1 | Semgrep, OWASP ZAP, git-secrets |
| 2 | OWASP Dependency-Check, Trivy |
| 3 | GitHub Actions (account setup), truffleHog |
| 5 | Burp Suite Community, Nmap |
| 6 | Wireshark, Postman |
| 7 | Docker Bench Security, Hadolint |
| 8 | Metasploit (via TryHackMe or local), Nessus Essentials |

---

## Reconnaissance

### Nmap

| Field | Detail |
|-------|--------|
| **What it does** | Network scanner — discovers hosts, open ports, services, and OS fingerprints |
| **Install** | `sudo apt install nmap` |
| **Verify** | `nmap --version` |
| **Beginner resource** | [TryHackMe — Nmap room](https://tryhackme.com/room/rpnmap) (free) |
| **Use in services** | Web app assessment, limited pentest, infrastructure review |

### Shodan

| Field | Detail |
|-------|--------|
| **What it does** | Search engine for internet-connected devices — finds exposed services, databases, cameras |
| **Install** | Web-based (https://shodan.io) — CLI: `pip install shodan` (requires API key) |
| **Verify** | `shodan init YOUR_API_KEY` |
| **Beginner resource** | [Shodan Academy](https://academy.shodan.io/) (free courses) |
| **Use in services** | Pre-engagement recon, external attack surface mapping |

### theHarvester

| Field | Detail |
|-------|--------|
| **What it does** | OSINT tool — collects emails, subdomains, hosts, and employee names from public sources |
| **Install** | `sudo apt install theharvester` or `pip install theHarvester` |
| **Verify** | `theHarvester -d example.com -b google` |
| **Beginner resource** | [theHarvester GitHub](https://github.com/laramies/theHarvester) |
| **Use in services** | Pre-engagement recon, phishing assessment prep |

---

## Web Application Security

### Burp Suite Community

| Field | Detail |
|-------|--------|
| **What it does** | Web application security testing platform — proxy, scanner, repeater, intruder |
| **Install** | Download from https://portswigger.net/burp/communitydownload (requires Java: `sudo apt install default-jre`) |
| **Verify** | Launch Burp → Proxy → Intercept is working |
| **Beginner resource** | [PortSwigger Web Academy](https://portswigger.net/web-security) (free, best resource) |
| **Use in services** | Web app assessment, API review, auth testing, code review support |
| **Note** | Community edition is free; Pro (€115/month) adds automated scanning — not needed initially |

### OWASP ZAP (Zed Attack Proxy)

| Field | Detail |
|-------|--------|
| **What it does** | Free, open-source web app scanner — automated and manual testing |
| **Install** | `sudo snap install zaproxy` or download from https://www.zaproxy.org/download/ |
| **Verify** | Launch ZAP → Automated Scan → enter URL |
| **Beginner resource** | [ZAP Getting Started Guide](https://www.zaproxy.org/getting-started/) |
| **Use in services** | Web app assessment (automated scan), pre-launch audit |

---

## Network Analysis

### Wireshark

| Field | Detail |
|-------|--------|
| **What it does** | Network protocol analyzer — captures and inspects network traffic in real time |
| **Install** | `sudo apt install wireshark` (add user to wireshark group: `sudo usermod -aG wireshark $USER`) |
| **Verify** | Launch Wireshark → capture on loopback → browse to http://localhost |
| **Beginner resource** | [Wireshark User Guide](https://www.wireshark.org/docs/wsug_html_chunked/) |
| **Use in services** | API security review, mobile app testing, infrastructure audit |

### Nessus Essentials

| Field | Detail |
|-------|--------|
| **What it does** | Vulnerability scanner — finds known CVEs on hosts and networks |
| **Install** | Register at https://www.tenable.com/products/nessus/nessus-essentials → download → install |
| **Verify** | Run basic scan on localhost |
| **Beginner resource** | [Nessus Essentials docs](https://docs.tenable.com/nessus/Content/GetStarted.htm) |
| **Use in services** | Limited pentest, infrastructure review |
| **Note** | Free for 16 IPs; sufficient for client engagements with scoping |

---

## Exploitation (Lab Use Only)

### Metasploit Framework

| Field | Detail |
|-------|--------|
| **What it does** | Penetration testing framework — exploits, payloads, post-exploitation modules |
| **Install** | Via TryHackMe rooms (recommended) or `curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && chmod 755 msfinstall && ./msfinstall` |
| **Verify** | `msfconsole` → `help` |
| **Beginner resource** | [TryHackMe — Metasploit Intro](https://tryhackme.com/room/rpmetasploit) |
| **Use in services** | Limited pentest only — **lab use and validated techniques only; never on client production without explicit written authorization** |

---

## SAST / SCA (Static Analysis / Software Composition Analysis)

### Semgrep

| Field | Detail |
|-------|--------|
| **What it does** | Static analysis tool — finds security bugs in code using pattern matching |
| **Install** | `pip install semgrep` or `python3 -m pip install semgrep` |
| **Verify** | `semgrep --config=auto /path/to/repo` |
| **Beginner resource** | [Semgrep docs](https://semgrep.dev/docs/), [Semgrep rules registry](https://semgrep.dev/explore) |
| **Use in services** | Secure code review, DevSecOps pipeline, pre-launch audit |

### npm audit

| Field | Detail |
|-------|--------|
| **What it does** | Built-in Node.js dependency vulnerability scanner |
| **Install** | Built into npm (comes with Node.js) |
| **Verify** | `cd project && npm audit` |
| **Beginner resource** | [npm audit docs](https://docs.npmjs.com/cli/v8/commands/npm-audit) |
| **Use in services** | Dependency audit |

### OWASP Dependency-Check

| Field | Detail |
|-------|--------|
| **What it does** | Scans project dependencies for known CVEs across multiple languages |
| **Install** | Download from https://owasp.org/www-project-dependency-check/ or `sudo apt install dependency-check` |
| **Verify** | `dependency-check --scan /path/to/project --format HTML` |
| **Beginner resource** | [OWASP Dependency-Check docs](https://jeremylong.github.io/DependencyCheck/) |
| **Use in services** | Dependency audit, SBOM generation |

### Trivy

| Field | Detail |
|-------|--------|
| **What it does** | Comprehensive security scanner — container images, filesystems, git repos, IaC |
| **Install** | `sudo apt install wget apt-transport-https gnupg lsb-release` → see https://aquasecurity.github.io/trivy/latest/getting-started/installation/ |
| **Verify** | `trivy image nginx:latest` |
| **Beginner resource** | [Trivy docs](https://aquasecurity.github.io/trivy/) |
| **Use in services** | Dependency audit, Docker hardening, DevSecOps pipeline |

### truffleHog / git-secrets

| Field | Detail |
|-------|--------|
| **What it does** | Scans git repos for accidentally committed secrets (API keys, passwords, tokens) |
| **Install** | `pip install truffleHog` or `git clone https://github.com/awslabs/git-secrets && cd git-secrets && sudo make install` |
| **Verify** | `trufflehog filesystem /path/to/repo` |
| **Beginner resource** | [truffleHog docs](https://github.com/trufflesecurity/trufflehog) |
| **Use in services** | DevSecOps pipeline, code review, pre-launch audit |

---

## Container Security

### Hadolint

| Field | Detail |
|-------|--------|
| **What it does** | Dockerfile linter — checks for best practices and security issues |
| **Install** | `wget -O hadolint https://github.com/hadolint/hadolint/releases/latest/download/hadolint-Linux-x86_64 && chmod +x hadolint && sudo mv hadolint /usr/local/bin/` |
| **Verify** | `hadolint Dockerfile` |
| **Beginner resource** | [Hadolint GitHub](https://github.com/hadolint/hadolint) |
| **Use in services** | Docker hardening |

### Docker Bench Security

| Field | Detail |
|-------|--------|
| **What it does** | Checks Docker daemon and container configurations against CIS benchmarks |
| **Install** | `git clone https://github.com/docker/docker-bench-security.git` |
| **Verify** | `cd docker-bench-security && sudo sh docker-bench-security.sh` |
| **Beginner resource** | [Docker Bench Security GitHub](https://github.com/docker/docker-bench-security) |
| **Use in services** | Docker hardening, infrastructure review |

---

## Reporting & Documentation

### Markdown Templates

| Field | Detail |
|-------|--------|
| **What it does** | Write security findings in portable, version-controlled format |
| **Install** | Any text editor (VS Code recommended) |
| **Verify** | Create and preview a `.md` file |
| **Use in services** | All deliverables — reports, checklists, proposals |

### Notion

| Field | Detail |
|-------|--------|
| **What it does** | Project management, client tracking, report templates, knowledge base |
| **Install** | https://notion.so (free tier for individuals) |
| **Verify** | Create workspace with Clients, Pipeline, Deliverables pages |
| **Use in services** | Internal PM, client-facing report templates (export to PDF) |

### Obsidian (Optional)

| Field | Detail |
|-------|--------|
| **What it does** | Local-first knowledge base — good for personal learning notes and lab write-ups |
| **Install** | https://obsidian.md (free for personal use) |
| **Verify** | Create vault, write a note, link to another note |
| **Use in services** | Personal learning journal, lab documentation |

---

## Business Tools

### Notion (Project Management)

| Field | Detail |
|-------|--------|
| **What it does** | Client pipeline, engagement tracking, SOW templates, learning progress |
| **Install** | https://notion.so — shared workspace for both founders |
| **Setup** | Pages: Pipeline, Clients, SOWs, Learning, Products, Finances |

### Stripe

| Field | Detail |
|-------|--------|
| **What it does** | Payment processing for client invoices |
| **Install** | https://stripe.com — create account, set up invoicing |
| **Use** | Send invoices for engagements > €500 |

### Gumroad

| Field | Detail |
|-------|--------|
| **What it does** | Sell digital products (checklists, playbooks, ebooks) |
| **Install** | https://gumroad.com — create account, upload products |
| **Use** | All products from [PRODUCTS_CATALOG.md](PRODUCTS_CATALOG.md) |

### Lemon Squeezy (Backup)

| Field | Detail |
|-------|--------|
| **What it does** | Alternative digital product platform with EU VAT handling |
| **Install** | https://lemonsqueezy.com |
| **Use** | Backup for Gumroad; better EU tax compliance |

### Cal.com

| Field | Detail |
|-------|--------|
| **What it does** | Free booking/scheduling for client consultations |
| **Install** | https://cal.com — free tier, connect Google Calendar |
| **Use** | "Book a free 30-min security consultation" link in all outreach |

### LinkedIn Sales Navigator (Optional, Month 3+)

| Field | Detail |
|-------|--------|
| **What it does** | Advanced LinkedIn search and lead tracking for outreach |
| **Install** | https://business.linkedin.com/sales-solutions/sales-navigator (~€80/month) |
| **Use** | Scale outreach after initial 30-day GTM sprint |

---

## Quick Install Script (Week 1 Essentials)

Run this on a fresh Ubuntu/Debian machine to install Week 1–2 tools:

```bash
#!/bin/bash
# Security tooling setup — Week 1-2 essentials

# System packages
sudo apt update && sudo apt install -y nmap wireshark git default-jre

# Python tools
pip install semgrep truffleHog

# Node.js tools (if not installed)
# curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
# sudo apt install -y nodejs

# Trivy
sudo apt-get install wget apt-transport-https gnupg lsb-release
wget -qO - https://aquasecurity.github.io/trivy-repo/deb/public.key | sudo apt-key add -
echo "deb https://aquasecurity.github.io/trivy-repo/deb $(lsb_release -sc) main" | sudo tee /etc/apt/sources.list.d/trivy.list
sudo apt-get update && sudo apt-get install trivy

# OWASP ZAP
sudo snap install zaproxy

# Hadolint
wget -O /tmp/hadolint https://github.com/hadolint/hadolint/releases/latest/download/hadolint-Linux-x86_64
chmod +x /tmp/hadolint && sudo mv /tmp/hadolint /usr/local/bin/hadolint

# git-secrets
git clone https://github.com/awslabs/git-secrets.git /tmp/git-secrets
cd /tmp/git-secrets && sudo make install

echo "Done. Install Burp Suite manually from https://portswigger.net/burp/communitydownload"
echo "Install OWASP Dependency-Check from https://owasp.org/www-project-dependency-check/"
```

---

## Tool → Service Matrix

| Tool | Dependency Audit | Code Review | Web App Assessment | DevSecOps | Docker Hardening |
|------|:---:|:---:|:---:|:---:|:---:|
| Semgrep | | ✓ | ✓ | ✓ | |
| npm audit | ✓ | | | ✓ | |
| OWASP Dependency-Check | ✓ | | | ✓ | |
| Trivy | ✓ | | | ✓ | ✓ |
| Burp Suite | | ✓ | ✓ | | |
| OWASP ZAP | | | ✓ | | |
| Nmap | | | ✓ | | ✓ |
| Wireshark | | | ✓ | | |
| truffleHog | ✓ | ✓ | | ✓ | |
| Hadolint | | | | | ✓ |
| Docker Bench | | | | | ✓ |
| Nessus | | | ✓ | | ✓ |

---

## Related Documents

- [LEARNING_ROADMAP.md](LEARNING_ROADMAP.md) — When to install and learn each tool
- [SERVICES_CATALOG.md](SERVICES_CATALOG.md) — Which tools each service uses
- [STEP_BY_STEP_GUIDE.md](STEP_BY_STEP_GUIDE.md) — Day 0 tool setup
- [GTM_STRATEGY.md](GTM_STRATEGY.md) — Business tools setup (Days 1–3)
