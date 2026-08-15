# OWASP Top 10 — Quick Reference (Sales / Practice)

| # | Risk | What to check | Tool |
|---|------|---------------|------|
| A01 | Broken Access Control | IDOR, missing authz | Burp, manual |
| A02 | Cryptographic Failures | TLS, weak algorithms | SSL probe, testssl |
| A03 | Injection | SQLi, XSS in forms | Semgrep, ZAP |
| A04 | Insecure Design | Threat model gaps | Workshop |
| A05 | Security Misconfiguration | Headers, defaults | headers-check.sh, SecureScan |
| A06 | Vulnerable Components | CVEs in deps | dependency-audit.sh |
| A07 | Auth Failures | Sessions, JWT | Auth audit |
| A08 | Integrity Failures | CI/CD, unsigned updates | DevSecOps review |
| A09 | Logging Failures | No audit trail | Log review |
| A10 | SSRF | Internal URL fetch | Burp, API tests |

Source: [OWASP Top 10 2021](https://owasp.org/Top10/)
