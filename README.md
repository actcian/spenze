# SpendTrace

Mobile-first personal expense journal. Frontend-only: no accounts, API keys, or database. Data stays in the browser.

## What works

- Amount-first capture with date and category
- Quick entry that applies amount, description, relative date (`yesterday`), and `#tags`
- Browser-persisted expenses with draft restore
- Today / week / month totals and seven-day + category insights
- History search, category filter, sort, full edit, duplicate, delete
- Shared categories (capture chips stay in sync; rename updates existing expenses)
- CSV export and validated JSON backup import/export
- Basic installable PWA shell and offline indicator

## Start locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Data stays in that browser profile.

## Validate

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## Storage adapter

UI code talks to `ExpenseProvider` → `ExpenseRepository`. The current adapter is `LocalExpenseRepository` (localStorage). A future API adapter can replace it at the provider boundary without rewriting screens.

## Limitations

- No sync across browsers or devices
- Clearing site data removes expenses unless you exported a JSON backup
- No accounts or shared server-side data
