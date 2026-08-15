---
sidebar_position: 44
title: "MOCK-4.4 — SBOM Generation & Review"
---

# MOCK-4.4 — SBOM Generation & Review

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | IndustrieConnect GmbH (fictional) |
| **Location** | Stuttgart, Germany |
| **Contact** | Wolfgang Hartmann, Compliance — `w.hartmann@industrieconnect-demo.example` |
| **Size** | 120 employees, sells to automotive OEMs |
| **Pain** | OEM supplier questionnaire requires SBOM (CycloneDX) |
| **Quote** | **€950** fixed — 2 business days |
| **Lead** | Ugur |

### Practice commands

```bash
# Install syft
curl -sSfL https://raw.githubusercontent.com/anchore/syft/main/install.sh | sh -s -- -b /usr/local/bin
syft dir:/path/to/project -o cyclonedx-json > sbom.json
trivy sbom sbom.json
```

---

## Portfolio assets

- Run: `npm run practice:mock -- MOCK-4.4` from repo root
- Sample reports: `security-portfolio/sample-reports/`
- SecureScan: http://localhost:3003 (Practice Clients org)

