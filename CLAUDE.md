@AGENTS.md

# WonderVastra

Online store at https://wondervastra.in: original branded clothing (thermals, leggings, night suits, socks,
innerwear) for men, women and kids, delivered in Delhi NCR. Next.js 16 on Cloudflare Workers (OpenNext),
Turso (libSQL) database, Drizzle ORM. The owner is not technical: write to them in plain words, and keep the
admin plain too (tick-boxes and buttons, field-named errors, no codes).

## Working on it
- Local database: no `.env` needed. The app falls back to `data/vastravibe.db`; `npm run db:setup` creates and seeds it.
- Checks before any push: `npx tsc --noEmit -p .`, `npx vitest run`, `npx playwright test` (the browser tests make their
  own throwaway database and fake services; they never touch live systems).
- New behaviour gets a test: unit tests in `tests/`, browser tests in `e2e/store.spec.ts`.

## How changes go live
- Push to `main` = deploy. GitHub Actions (`.github/workflows/deploy.yml`) runs every check, then deploys to Cloudflare.
  A failed check deploys nothing. Use a branch and a pull request for anything unfinished.
- Database changes: edit `src/db/schema.ts`, then `npx drizzle-kit generate --name what_it_does`, and commit the new
  `drizzle/*.sql`. The deploy applies changes that only ADD (tables, columns, indexes) by itself. Anything that renames,
  drops or rewrites data stops the deploy until the owner runs the "Live database update" workflow and types APPLY.
  Prefer add-only changes.

## Keys and safety
- Never commit keys, `.env*` files, `.dev.vars` or customer data. The repo is public on GitHub.
- Live keys live in Cloudflare (the running site) and GitHub Actions secrets (deploys). Claude cloud sessions have
  no live keys on purpose: don't ask for them, and don't add code that prints secrets or customer details to logs.
- Prices are in paise (₹1 = 100). Money maths lives in `src/lib/pricing.ts`; the cart, checkout and orders all use it.
- Never invent reviews, ratings, sales counts or "lowest price" claims (Google Merchant Center rejects them); say "below MRP".
