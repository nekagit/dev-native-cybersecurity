# ADR 003: Sales Playbook and Mock Customer Catalog

**Status:** Accepted  
**Date:** 2026-06-23

## Context

Team needs actionable guidance to find paying cybersecurity clients, quote services with evidence, and practice delivery before real engagements.

## Decision

Add `.cursor/sales/` with:

- `CUSTOMER_ACQUISITION_AND_SALES_CATALOG.md` — ranked channels, full catalog with EUR quotes and external sources
- `MOCK_CUSTOMERS.md` — 19 fictional EU/German clients (one per service) with practice commands

Expose entry point in Docusaurus section **K — Sales & Mock Customers** linking to repo files.

## Consequences

- Mock companies are fictional; clearly labeled for training only
- Sources are industry references (OWASP, GDPR, ENISA, Verizon DBIR) — not income guarantees
- Canonical pricing remains in `cybersec-startup/SERVICES_CATALOG.md`; sales catalog adds recommended quotes and demand signals
