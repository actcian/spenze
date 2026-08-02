# AGENTS.md

## Cursor Cloud specific instructions

SpendTrace is a single **frontend-only Next.js 15 (App Router) + React 19** app. There is no backend, database, API keys, or environment variables — all expense data lives in the browser's `localStorage` (via `LocalExpenseRepository` behind `ExpenseProvider`). Nothing external needs to be provisioned to run or test it.

Standard commands are defined in `package.json` and documented in `README.md`. Run them from the repo root:

- `npm run dev` — dev server on `http://localhost:3000` (used for manual testing and by the Playwright config's `webServer`).
- `npm run build` — production build (`next build`).
- `npm run lint` / `npm run typecheck` — ESLint / `tsc --noEmit`.
- `npm test` — Vitest unit tests (`src/**/*.test.ts`).
- `npm run test:e2e` — Playwright e2e tests (`tests/e2e`).

Non-obvious notes:

- `npm run lint` currently reports one pre-existing error in the generated `next-env.d.ts` (a triple-slash-reference rule on a Next.js-managed "should not be edited" file). This is unrelated to environment setup; do not "fix" it by editing that generated file.
- Playwright e2e requires browser binaries. The update script runs `npx playwright install chromium`; if a run reports missing system libraries, re-run `npx playwright install --with-deps chromium` (needs root) once.
- The Playwright config uses `reuseExistingServer: true`, so `npm run test:e2e` will reuse an already-running `npm run dev` on port 3000 instead of starting its own.
- Amounts are formatted in THB with no decimal places, so `12.50` renders as `THB 13`. This is intentional display formatting, not a data bug.
