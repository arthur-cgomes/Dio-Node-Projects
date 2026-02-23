# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo Structure

npm workspaces monorepo. All modules live under `modules/` and are managed from the root. Dependencies are hoisted to the root `node_modules/`.

```
modules/
  champions/   # Express REST API — players
  formula-1/   # Fastify API — F1 teams and drivers
  app-flow/    # Native Node.js HTTP server — podcasts
```

## Commands

### Run from root
```bash
npm run start:champions   # modules/champions — port 3000
npm run start:formula1    # modules/formula-1 — port 3333
npm run start:appflow     # modules/app-flow  — port 3000
```

### Run/build from within a module
```bash
npm run start:dev     # run with tsx (dev)
npm run start:watch   # run with tsx watch (hot reload)
npm run dist          # build with tsup
```

### Workspace-scoped commands from root
```bash
npm run <script> --workspace=modules/<name>
```

## Environment Variables

Each module requires its own `.env` file. Copy from root `.env.example`:

| Variable | Module | Default |
|----------|--------|---------|
| `PORT`   | champions, app-flow | `3000` |

`formula-1` has `PORT` hardcoded to `3333` in `server.ts` and does not read from env.

## Architecture

All modules follow the same layered pattern (where applicable):

```
src/
  server.ts        # Entry point — creates server, reads PORT, starts listening
  app.ts           # App factory (champions only)
  routes.ts        # Route definitions
  controllers/     # Handle request/response
  services/        # Business logic
  repositories/    # Data access (in-memory or JSON file)
  models/          # TypeScript interfaces/types
  utils/           # Shared helpers (http methods, status codes, content types)
```

### Module specifics

- **champions** — Express with a router factory. Data is in-memory in `players.repository.ts`. Standard MVC flow: route → controller → service → repository.
- **formula-1** — Fastify with inline route handlers in `server.ts`. Data is hardcoded in the same file (no separate repository layer).
- **app-flow** — Native `http.createServer`. Routes are matched manually in `server.ts` using the `Routes` enum. Data comes from `src/repositories/podcasts.json`.

## TypeScript

Each module has its own `tsconfig.json`. There is no root-level tsconfig. Build tool is `tsup`, runtime is `tsx`.
