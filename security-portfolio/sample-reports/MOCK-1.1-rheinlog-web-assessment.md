# Sample Report: Web Application Security Assessment

**Mock client:** MOCK-1.1 — RheinLog GmbH (fictional)  
**Contact:** Sarah Brenner, CTO — s.brenner@rheinlog-demo.example  
**Target:** https://example.com (lab stand-in for staging.rheinlog-demo.example)  
**Quote delivered:** €2,400 fixed  

---

## Executive summary

Automated and manual review identified **3 Medium** and **4 Low** findings. No Critical issues. Enterprise questionnaire can be answered with remediation timeline below.

## Findings

| ID | Severity | Title | Remediation |
|----|----------|-------|-------------|
| R-01 | Medium | Missing Content-Security-Policy | Add CSP via Next.js headers config |
| R-02 | Medium | Cookies without Secure flag on redirect | Enforce HTTPS-only cookies |
| R-03 | Medium | API rate limiting not evident | Add rate limit on /api/auth |
| R-04 | Low | Server header disclosure | Remove/obfuscate Server header |
| R-05 | Low | Missing Permissions-Policy | Add header |
| R-06 | Low | X-Content-Type-Options absent | Set nosniff |
| R-07 | Info | Technology fingerprint: Next.js | Informational |

## Tools used

- SecureScan automated scan (headers, SSL, OWASP basic probes)  
- OWASP ZAP passive scan  
- Manual review of auth flows  

## Re-test

Offer included re-test within 30 days after remediation (1 iteration).

---

*Practice report — fictional client for training.*
