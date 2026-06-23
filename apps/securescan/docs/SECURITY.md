# SecureScan Security

## Threat model (MVP)

| Threat | Mitigation |
|--------|------------|
| Unauthorized data access | Org-scoped queries via membership |
| SQL injection | Prisma parameterized queries |
| XSS | React escaping; sanitize if adding rich text |
| Scan abuse | Credit limits; 5-min timeout |
| Scanning arbitrary sites | Ownership verification (future: DNS/meta tag) |
| Credential theft | bcrypt hashes; NEXTAUTH_SECRET |

## Scanner safety

- Read-only HTTP probes only
- No destructive payloads in MVP
- Runs server-side only

## Production checklist

- [ ] Rotate NEXTAUTH_SECRET
- [ ] Enable Stripe webhook signature verification
- [ ] Add rate limiting on `/api/*`
- [ ] CSP headers in `next.config.ts`
