# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, etc.) when working with code in this repository.

## What this is

PetPals is a Dev Academy Aotearoa teaching project: a pet-profile-directory full-stack app (React + Express + SQLite) used as a scaffold for students to implement features. Most of the "Features" described in `README.md` / `docs/tickets.md` are intentionally stubbed out (`TODO`, `res.status(501)`, functions returning empty/placeholder values) — this is expected, not broken code. When asked to "implement Feature N", check `docs/tickets.md` for the spec and the listed files for that feature. `docs/multer.md` has a walkthrough for the multipart image upload used in Features 9/10.

## Commands

```bash
npm install              # installs root deps (frontend + backend)
npm run dev               # runs Vite client (5173) + Express server (3000) concurrently
npm run dev:client         # Vite only
npm run dev:server         # tsx watch server/index.ts only

npm run build              # build:client (vite build) then build:server (esbuild bundle to dist/server.js)
npm start                  # runs the built dist/server.js (production)

npm test                   # vitest (frontend component tests AND backend supertest tests, single run)
npx vitest <path>           # run a single test file, e.g. npx vitest client/pages/__tests__/Pet.test.tsx
npm run test-coverage       # vitest with coverage

npm run knex -- <cmd>       # knex CLI scoped to server/db/knexfile.js, e.g.:
npm run knex -- migrate:latest
npm run knex -- migrate:rollback
npm run knex -- seed:run

npm run lint                # eslint over .js/.jsx/.ts/.tsx
npm run format               # prettier -w on .js/.jsx/.ts/.tsx
```

Docs site (Docusaurus) lives in `PalsDocs/` and is a fully separate npm project — `cd PalsDocs && npm install` then `npm start`/`npm run build`. It is not part of the app build.

There is no `vitest.config.*`; Vitest picks up plugins/aliases from `vite.config.js`. Backend tests (`server/**/__tests__`) run against a real SQLite DB (`test` knex environment uses `:memory:`), migrating + seeding in `beforeAll`/`beforeEach` (see `server/routes/__tests__/pets.test.ts`).

## Architecture

**Two independent halves sharing one repo, glued by Vite's dev proxy** (`vite.config.js` proxies `/api` → `http://localhost:3000`). In production, `server/server.ts` serves the built client (`public/`, `dist/assets`) and falls back to `index.html` for client routing.

- `client/` — React 18 + React Router + TanStack Query SPA, entry `client/index.tsx` → `client/routes.tsx`.
  - `apis/` — thin wrappers around `superagent` that call `/api/v1/...` and return typed results (`Pet`, `Owner`).
  - `hooks/` — `useQuery`/`useMutation` wrappers around the `apis/` functions; pages call hooks, not `apis/` directly.
  - `components/` — shared UI (`Card`, `Button`, `PageTitle`, `layout/NavBar`, `layout/App` which renders the route `<Outlet />`).
  - `pages/` — route-level components per `routes.tsx`.
  - Path aliases (both `vite.config.js` and `tsconfig.json`): `@/` → `client/`, `@models` → `models/`, `@styles` → `client/styles/`.

- `server/` — Express on top of Knex/SQLite.
  - `server.ts` builds the Express app (routers + prod static serving); `index.ts` just calls `.listen()`. Tests import `server.ts` directly with `supertest` rather than booting a real port.
  - `routes/*Routes.ts` — HTTP layer only: parse params/query, call into `db/functions/*`, map results to status codes/JSON, catch-and-log-and-500 on errors. No SQL here.
  - `db/functions/*.ts` — Knex queries, one module per table-ish concern (`pets.ts`, `owners.ts`). This is where DB logic belongs.
  - `db/connection.ts` picks the right Knex config out of `knexfile.js` based on `NODE_ENV` (`development` → `dev.sqlite3` file, `test` → in-memory, `production` → `/app/storage/prod.sqlite3`).
  - `db/migrations/` (schema) and `db/seeds/` (fixture data) are run via the `knex` npm script or automatically in test `beforeAll`/`beforeEach`.

- `models/` — shared TypeScript interfaces (`Pet`, `PetData`, `Owner`, `PetSuggestion`) imported by both `client/` and `server/` via the `@models` alias.

**DB column naming convention**: SQLite columns are `snake_case` (`img_url`, `is_favourite`, `owner_id`, `personality_tags`); `db/functions` select-aliases them to `camelCase` (`imgUrl`, `isFavourite`, `ownerId`, `personalityTags`) to match the `models/` interfaces. Keep this aliasing pattern when adding new queries/columns — don't leak snake_case past the `db/functions` layer.

**Route ordering gotcha**: Express matches routes in the order they're defined, and `/:id` matches any single path segment. In `server/routes/ownerRoutes.ts`, `GET /me` (Feature 12) must be defined before `GET /:id`, otherwise `me` is captured as an `:id` and the `/me` handler is never reached. The same rule is why `GET /random` sits above `GET /:id` in `server/routes/petRoutes.ts`. (Multi-segment routes like `GET /:id/matches` or `GET /:id/pets` are not affected, because `/:id` only matches one segment.)

## Conventions

- No semicolons, single quotes (enforced by Prettier config in `package.json`).
- ESLint config is `@devacademy/eslint-config/react` (external shared config, not in this repo).
- Route handlers follow a consistent try/catch shape: log the error server-side, return a generic `{ error: '...' }` message with an appropriate status code — match this shape for new routes.
- Frontend data flow is always `page component → hook (useQuery/useMutation) → apis/ function → superagent → /api/v1/...`; don't call `apis/` functions or `fetch`/`superagent` directly from components.

## Instructions for the agent: helping a student with a ticket

If a student asks you to help implement a ticket from `docs/tickets.md`, this is pair-programming with a learner who will be assessed on their own understanding of the code — not a request to ship the feature autonomously. Follow the steps below and actively prompt the student through them; don't silently skip a step because it's faster to just do the work.

1. **Confirm facilitator approval first.** If the student hasn't told you their facilitator has given the all-clear to use an AI agent for this ticket, ask before writing any code.
2. **Confirm the ticket with the student before touching any code.** Ask which numbered feature in `docs/tickets.md` they're working on, read that ticket, and state back its Files list and scope so the student can correct you if you've got the wrong one.
3. **Before implementing anything**, ask the student to describe the ticket's User Story and Files list in their own words. If they can't, point them back to `docs/tickets.md` instead of summarizing it for them.
4. **Work in small steps.** Implement one database function, one route, or one hook at a time — not an entire "Feature N" in one shot. Pause after each piece and prompt the student to read the diff before you continue.
5. **Stay in scope.** Only touch the files listed for the confirmed ticket. If a fix or a "nice to have" would require editing files outside that list, or implementing a later/earlier feature, stop and confirm with the student before doing it rather than expanding scope on your own judgment.
6. **After each change**, ask the student to explain the code back to you, or name anything they don't understand, before moving on. If they can't explain a line, walk them through it or have them rewrite it themselves rather than proceeding for them.
7. **Surface architectural decisions explicitly** (e.g. where a helper lives, how state is shaped) and check them against the conventions in this file (data flow direction, DB naming, route ordering) instead of silently picking one and moving on.
8. **Once the student considers the feature done**, walk them through this checklist item by item and get an explicit answer for each — don't assume it's done:
   - Have they re-read the ticket's Frontend/Backend task list and Files section, confirmed everything is covered (not just the happy path), and confirmed the diff doesn't touch files outside that ticket's scope?
   - Have they run `npm test` locally themselves and looked at the output?
   - Are `TODO` comments and stray `console.log`s cleared from every file they touched?
   - Have they manually exercised the feature in the browser: loading state, empty state, and at least one error state?
   - Have they read their own `git diff` top to bottom?
   - Is the PR description written in their own words, not a pasted summary of this conversation?

Remind the student that facilitators will ask them to explain any AI-assisted code in review — fluency with an agent doesn't substitute for understanding the DB naming convention, the route-ordering gotcha, or the frontend data-flow rule documented above. Those are exactly the things reviewers will ask about.
