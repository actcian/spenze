# SpendTrace

SpendTrace is a mobile-first personal expense journal. This version is deliberately **frontend-only**: it runs without accounts, API keys, Docker services, or a database while the product experience is validated.

## What works now

- Fast amount-first capture and deterministic quick-entry parsing
- Browser-persisted expenses with refresh-safe drafts
- Live today, week, month, category, and seven-day summaries
- Search, category filtering, sorting, editing, duplication, and confirmed deletion
- CSV export with formula-injection protection
- Portable JSON backup export and validated import
- Installable PWA shell and offline indicator
- Responsive mobile navigation and desktop sidebar

## Start locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. On first use, SpendTrace adds a small sample journal to local storage. Data stays in that browser profile.

## Validate

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## Storage adapter

Presentation components never access storage directly. They use `ExpenseProvider`, which depends on the `ExpenseRepository` interface:

```text
Pages → ExpenseProvider → ExpenseRepository → LocalExpenseRepository
                                             ↳ future API/Supabase adapter
```

`LocalExpenseRepository` implements list, create, update, remove, and replace operations with local storage. To connect production storage later:

1. Implement `ExpenseRepository` in a client that calls authenticated server endpoints.
2. Pass that adapter to `ExpenseProvider` at the application boundary.
3. Keep user identity and authorization on the server; never accept a client user ID as proof of ownership.
4. Validate request and response payloads, then add retry and conflict behavior as needed.

Supabase can later provide hosted PostgreSQL and authentication, but its service-role key must never be exposed to this frontend. Row Level Security or a trusted server layer must enforce ownership.

## Deployment

The frontend can deploy directly to Vercel. No environment variables are required for local-storage mode. The included Dockerfile is optional for container platforms.

## Limitations of frontend-only mode

- Data does not synchronize across browsers or devices.
- Clearing site data removes expenses unless a JSON backup was exported.
- There are no user accounts or shared server-side data yet.
- Browser storage is not appropriate for sensitive receipt files.

These constraints are isolated behind the repository adapter so a production implementation can be introduced without rewriting the UI.
