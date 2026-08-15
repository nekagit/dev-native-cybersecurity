# MOCK-1.5 — Mobile App Security Review

> **Fictional — practice only.** [Index](index.md) · [Sales catalog](../CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

| Field | Mock data |
|-------|-----------|
| **Company** | FitTrack Mobile (fictional) |
| **Location** | München, Germany |
| **Contact** | Alex Nguyen, Mobile Lead — `alex@fittrack-demo.example` |
| **Size** | 9 employees |
| **Stack** | React Native, Firebase, REST API |
| **Pain** | App Store review flagged "data collection"; need MASVS checklist |
| **Quote** | **€1,600** fixed — 3 business days |
| **Lead** | Nenad |

### Practice commands

```bash
# Proxy setup practice (lab)
mitmproxy --mode regular@8080
# OWASP MASVS checklist: storage, transport, auth, reverse engineering
```

### Mock findings template

- MASVS-STORAGE-1: tokens in AsyncStorage (High)  
- MASVS-NETWORK-1: certificate pinning absent (Medium)  

---
