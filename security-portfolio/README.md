# Security Portfolio

Public-facing work samples for [Company Name] — use in proposals, LinkedIn, and Upwork.

## Quick start

```bash
# Dependency audit (MOCK-4.1 — easiest first sale)
chmod +x scripts/*.sh
./scripts/run-mock-practice.sh MOCK-4.1 /path/to/node-project

# Web headers check (MOCK-1.1)
./scripts/run-mock-practice.sh MOCK-1.1 https://example.com

# Pre-launch bundle (MOCK-1.4)
./scripts/run-mock-practice.sh MOCK-1.4 https://example.com /path/to/repo
```

## Structure

```
security-portfolio/
├── scripts/           # Runnable audit tools (lead magnets)
├── sample-reports/    # Completed mock deliverables
├── proposals/         # Quote / SOW templates filled for mocks
└── checklists/        # OWASP quick references
```

## Mock customers

All 19 practice scenarios: [`.cursor/sales/mock-customers/`](../.cursor/sales/mock-customers/)

Sales playbook: [`.cursor/sales/CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md`](../.cursor/sales/CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md)

## SecureScan

Run scans for mock URLs at http://localhost:3003 (demo@securescan.local / password123).

Mock projects are pre-seeded — see **Practice Clients** in dashboard after `npm run db:seed -w @cybersec/securescan`.
