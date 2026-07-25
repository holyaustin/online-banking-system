# Design and Implementation of Online Banking System
### Case Study: Poly Unwana Microfinance Bank, Afikpo, Ebonyi State

A fullstack Next.js application that digitises customer onboarding, account
management, transaction posting and loan processing — built with the same
architecture, tech stack and API pattern as the companion **Staff Directory
Information System** and **Drug Procurement & Distribution System**
projects.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, no `src` folder) |
| UI | React 19 + Tailwind CSS 3 (blue / black / white theme) |
| Icons | lucide-react |
| "Database" | JSON files in `/data`, read & written with Node's `fs/promises` |
| API | Next.js Route Handlers (`app/api/**/route.js`) |

There is no external database — every collection is a flat JSON file, and
`lib/db.js` provides generic `readCollection`, `writeCollection`,
`findById`, `insertRecord`, `updateRecord`, and `deleteRecord` helpers
that all API routes and pages build on.

## The 5 datasets (`/data`)

1. **branches.json** — bank branch network (Head Office, Unwana Campus, Afikpo Market, Amasiri, Edda)
2. **customers.json** — registered account holders (bio-data, branch, status)
3. **accounts.json** — Savings / Current / Fixed Deposit / Target Savings accounts, each with a live balance
4. **transactions.json** — deposits and withdrawals posted against an account
5. **loans.json** — loan applications moving through Pending → Approved → Disbursed → Repaid / Rejected

## Automated banking pipeline

This is the core of the system's "online banking" requirement:

- **Post a transaction** (`POST /api/transactions`): a `Deposit` increases
  the linked account's balance; a `Withdrawal` decreases it and is
  rejected if funds are insufficient or the account isn't `Active`.
  `balanceAfter` is stored on every transaction for a running ledger.
- **Delete a transaction**: reverses its effect and restores the balance
  (for correcting a mis-posted entry).
- **Loan → Disbursed**: when a loan's status is changed to `Disbursed`
  (`PUT /api/loans/[id]`), the requested amount is automatically credited
  into the customer's linked account — no manual balance edit required.
- **Dashboard**: total deposits, active loan count and account status are
  all computed live from the underlying records.

## API Routes

| Route | Methods | Purpose |
|---|---|---|
| `/api/customers` | GET, POST | List/search/filter customers, register a new one |
| `/api/customers/[id]` | GET, PUT, DELETE | View, update, delete a customer |
| `/api/branches` | GET | List bank branches |
| `/api/accounts` | GET, POST | List/filter accounts, open a new account |
| `/api/accounts/[id]` | GET, PUT, DELETE | View, update, delete an account |
| `/api/transactions` | GET, POST | List/filter transactions, post a deposit/withdrawal (auto balance update) |
| `/api/transactions/[id]` | GET, DELETE | View, delete (auto balance reversal) |
| `/api/loans` | GET, POST | List/filter loans, submit a new application |
| `/api/loans/[id]` | GET, PUT, DELETE | View, change status (auto disbursement), delete |
| `/api/stats` | GET | Aggregate dashboard figures |

## Pages

- `/` — dashboard: KPIs, recent transactions, loan pipeline
- `/customers` — searchable/filterable customer directory
- `/customers/[id]` — customer detail with linked accounts + loan history
- `/customers/new`, `/customers/[id]/edit` — register / edit a customer
- `/branches`, `/branches/[id]` — branch network and detail
- `/accounts`, `/accounts/[id]` — account listing and detail with transaction history
- `/accounts/new`, `/accounts/[id]/edit` — open / edit an account
- `/transactions`, `/transactions/new` — ledger and deposit/withdrawal form
- `/loans`, `/loans/new`, `/loans/[id]` — loan pipeline, new application, and detail with Approve/Disburse/Reject/Repaid actions

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000. All writes persist to the JSON files in
`/data` on disk — no external services or environment variables required.

> Because this uses the filesystem as its data store, it will work on any
> Node hosting that allows writes to the project directory (e.g. a VPS or
> `npm run build && npm start` locally). It will **not** persist writes on
> serverless/edge platforms with a read-only or ephemeral filesystem
> (e.g. Vercel's default deployment) — for those, swap `lib/db.js` for a
> real database while keeping every other layer identical.

## Project Structure

```
app/
  api/                → Route Handlers (the "backend")
  customers/           → customer bio-data pages
  branches/            → branch network pages
  accounts/            → bank account pages
  transactions/        → deposit/withdrawal ledger pages
  loans/               → loan application pipeline pages
  layout.js, page.js, globals.css
components/           → Header, Footer, forms, tables, cards, filters
lib/
  db.js                → generic JSON read/write "ORM"
  helpers.js            → domain helpers (enrich, formatting, status styles)
data/                 → the 5 JSON "tables"
```
