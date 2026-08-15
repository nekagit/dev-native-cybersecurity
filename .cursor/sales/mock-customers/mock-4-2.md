# MOCK-4.2 — Docker & Container Hardening

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | StreamAPI GmbH (fictional) |
| **Location** | Nürnberg, Germany |
| **Contact** | Deniz Arslan, DevOps — `d.arslan@streamapi-demo.example` |
| **Size** | 13 employees |
| **Stack** | Docker Compose, 6 microservices, Hetzner |
| **Pain** | Containers run as root; images never scanned |
| **Quote** | **€1,350** fixed — 2 business days |
| **Lead** | Ugur |

### Practice commands

```bash
trivy image nginx:latest
hadolint Dockerfile
git clone https://github.com/docker/docker-bench-security.git
cd docker-bench-security && sudo sh docker-bench-security.sh
```

---
