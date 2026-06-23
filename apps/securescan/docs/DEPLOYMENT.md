# SecureScan Deployment

## Environment variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET=""
NEXTAUTH_URL="https://your-domain.com"
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

## Vercel

1. Connect repo; set root to `apps/securescan`
2. Build: `prisma generate && next build`
3. Add env vars
4. Note: SQLite on Vercel is ephemeral — migrate to PostgreSQL for production persistence

## Local

```bash
npm run db:push
npm run db:seed
npm run dev
```

App: http://localhost:3001  
Docs: http://localhost:3000 (from repo root: `npm run learn`)
