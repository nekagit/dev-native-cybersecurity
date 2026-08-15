# Sample Report: Dependency Audit

**Mock client:** MOCK-4.1 — Werkzeug Online Shop (fictional)  
**Contact:** Hans Meier, h.meier@werkzeug-demo.example  
**Date:** 2026-06-23  
**Engagement:** Dependency / Vulnerability Audit  
**Quote delivered:** €650 fixed  

---

## Executive summary

We scanned the WooCommerce custom plugin codebase and core dependencies. **2 High** and **5 Medium** vulnerabilities require action within 14 days. No Critical issues blocking production if High items are patched this sprint.

## Findings summary

| Severity | Count |
|----------|-------|
| Critical | 0 |
| High | 2 |
| Medium | 5 |
| Low | 8 |

## High findings

### H-1: lodash prototype pollution (CVE-2020-8203)

| Field | Detail |
|-------|--------|
| Package | lodash@4.17.15 |
| Fix | Upgrade to 4.17.21+ |
| CVSS | 7.4 |

### H-2: axios SSRF (CVE-2023-45857)

| Field | Detail |
|-------|--------|
| Package | axios@0.21.1 |
| Fix | Upgrade to 1.6.0+ |
| CVSS | 7.5 |

## Recommendations

1. Run `npm audit fix` where safe; test staging after each major bump  
2. Enable Dependabot on GitHub  
3. Add `npm audit --audit-level=high` to CI (see MOCK-4.3 DevSecOps playbook)  

## Out of scope

- WordPress core (managed by hosting provider)  
- Penetration testing  

---

*This is a **practice report** using realistic mock data for portfolio building.*
