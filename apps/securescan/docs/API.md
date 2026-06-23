# SecureScan API (Server Actions)

| Action | File | Auth | Validates |
|--------|------|------|-----------|
| `registerUser` | `actions/auth.ts` | No | `registerSchema` |
| `createOrganizationForUser` | `actions/auth.ts` | No* | slug unique |
| `createProject` | `actions/scan.ts` | Yes | `createProjectSchema` |
| `createScan` | `actions/scan.ts` | Yes | `createScanSchema` + credits |
| `getScan` | `actions/scan.ts` | Yes | org membership |
| `updateVulnStatus` | `actions/scan.ts` | Yes | org membership |
| `exportScanPdf` | `actions/report.ts` | Yes | scan access |
| `getAuditLogs` | `actions/report.ts` | Yes | org scope |

*Called during registration flow before session exists.

## REST endpoints

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/auth/[...nextauth]` | GET/POST | NextAuth handlers |
| `/api/health` | GET | Health check |
| `/api/webhooks/stripe` | POST | Plan upgrades |
