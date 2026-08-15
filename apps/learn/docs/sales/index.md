---
sidebar_position: 1
title: Sales Playbook
slug: /
---

# Sales & Customer Acquisition

**Income-first playbook** for [Company Name] — Dortmund cybersecurity consultancy.

## Documents

| Resource | Description |
|----------|-------------|
| [Customer acquisition catalog](customer-acquisition-catalog) | Channels, ranked services, EUR quotes |
| [Mock customers index](mock-customers-index) | 19 practice clients (one per service) |

## Practice workflow

1. Pick a mock (start with **MOCK-4.1** — €650 dependency audit)
2. Run `npm run practice:mock -- MOCK-4.1`
3. Save report to `security-portfolio/sample-reports/`
4. Add to GitHub portfolio → use in Upwork / LinkedIn proposals

## SecureScan

Demo login: `demo@securescan.local` / `password123` at http://localhost:3003

Practice client projects are pre-seeded after `npm run db:seed -w @cybersec/securescan`.
