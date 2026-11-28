# Branchy

Personal financial ledger modeled on Git version control. Models transactions as a directed acyclic graph (DAG) to branch spending scenarios, calculate timeline diffs, and project cash flow without mutating the main financial history.

## Monorepo Architecture

Managed with [Turborepo](https://turbo.build/) and [pnpm](https://pnpm.io/).

```text
branchy/
├── apps/
│   ├── api/        # Hono REST API running on Cloudflare Workers
│   └── web/        # Next.js 16 (App Router) dashboard
└── packages/
    ├── git-engine/ # Zero-dependency TypeScript DAG engine (nodes, branches, diffs)
    ├── db/         # Drizzle ORM schema for Cloudflare D1
    ├── ui/         # Shared UI components
    └── typescript-config/ # Shared tsconfig bases
```

## Core Features

- **Branching Engine**: Fork financial timelines from any commit or checkpoint node.
- **Ledger Diffing**: Compare spending across scenarios (`aheadBy`, `behindBy`, net impact).
- **Safe-to-Spend Projection**: Calculate spendable funds above a configured reserve floor.
- **Edge Deployment**: Serverless architecture built for Cloudflare Workers and D1 without external AI dependencies.

## Prerequisites

- Node.js >= 22
- pnpm >= 11

## Local Development

Install workspace dependencies and configure the local D1 binding:

```bash
pnpm install
cp apps/api/wrangler.toml.example apps/api/wrangler.toml
pnpm --filter @branchy/api exec wrangler d1 migrations apply branchy-db --local
```

Start the Hono API Worker in one terminal:

```bash
pnpm --filter @branchy/api dev
```

Start the Next.js web app in another terminal (the local Worker URL is the default):

```bash
pnpm --filter @branchy/web dev
```

Set `NEXT_PUBLIC_API_URL` when the API Worker uses a different origin. In PowerShell, run `$env:NEXT_PUBLIC_API_URL = "http://localhost:8787"` before starting the web app.

The web app sends workspace requests directly to the Worker. Local development allows `http://localhost:3000` and `http://127.0.0.1:3000` by default. For a deployed web app, set the Worker `WEB_ORIGIN` variable to its origin; multiple comma-separated origins are supported.

The D1 binding and migration are configured for local development. The current `FinancialGitService` still keeps ledger state in memory and does not read or write D1, so Worker restarts reset that state. Persistent storage is a separate follow-up task.

## Checks

Run the full workspace type check and test suites:

```bash
pnpm run check-types
pnpm test
```

GitHub Actions runs both commands on pushes and pull requests targeting `development` or `main`.

Build all packages and applications:

```bash
pnpm run build
```

## API Endpoints

The API service runs on `apps/api` using Hono:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health status |
| `GET` | `/api/branches` | List all branches and the active branch ID |
| `POST` | `/api/branches` | Create a new branch (`{ name, baseBranchId? }`) |
| `POST` | `/api/branches/fork` | Fork a new branch from a node/head (`{ fromBranchId, newBranchName, fromNodeId? }`) |
| `POST` | `/api/branches/checkout` | Switch the active branch (`{ branchId }`) |
| `POST` | `/api/branches/commit` | Append a transaction commit to a branch |
| `POST` | `/api/branches/virtual-commit` | Append a projected / virtual commit to a branch (`{ branchId, ...payload }`) |
| `POST` | `/api/branches/merge` | Merge a source branch into a target branch |
| `POST` | `/api/commits` | Append a transaction to a branch |
| `POST` | `/api/commits/revert` | Append a counter-transaction for an existing commit |
| `GET` | `/api/diff` | Compare two branch heads (`sourceBranchId`, optional `targetBranchId`) |
| `POST` | `/api/simulate-diff` | Compare commit histories between two heads |
| `POST` | `/api/safe-to-spend` | Calculate minimum balance runway over projected deltas |
| `POST` | `/api/project-timeline` | Project daily cashflow timeline for a branch (`{ branchId, days?, startDate? }`) |
| `POST` | `/api/check-runway` | Check cashflow runway and detect first deficit / buffer breach (`{ branchId?, timeline?, days?, safetyBuffer? }`) |
| `POST` | `/api/webhooks/cross-repo-pr` | Webhook receiver for cross-scenario merge requests |

## License

GNU Affero General Public License v3.0 ([AGPL-3.0](LICENSE)).
