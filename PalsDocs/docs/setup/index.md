---
sidebar_position: 4
---

# Project Setup and Running

This guide will walk you through setting up and running the PetPals project locally.

## Prerequisites

*   **Node.js and npm:** Ensure you have Node.js and npm installed on your system. You can download them from [nodejs.org](https://nodejs.org/).

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd PetPals
    ```

2.  **Install dependencies:**
    Navigate to the project's root directory and run:
    ```bash
    npm install
    ```
    This command will install all the necessary Node.js packages listed in `package.json` and `package-lock.json` (both the React client and the Express server).

## Running the Application

### Main App Development Server

From the project root, run:
```bash
npm run dev
```
This uses `npm-run-all` to start both halves concurrently:
*   **Client (Vite):** `http://localhost:5173` — proxies any `/api` request to the backend (see `vite.config.js`).
*   **Server (Express, via `tsx watch`):** `http://localhost:3000`.

You can also run each half on its own with `npm run dev:client` or `npm run dev:server`.

### Database Setup

*   The database configuration is in `server/db/knexfile.js`, selected per `NODE_ENV` in `server/db/connection.ts`.
*   In development, data lives in `server/db/dev.sqlite3`.
*   Migrations: `npm run knex -- migrate:latest` (schema is in `server/db/migrations/`).
*   Seeds: `npm run knex -- seed:run` (fixture data is in `server/db/seeds/`).

### Documentation Site (this site)

The Docusaurus docs are a separate npm project and are not required to run the main app:
```bash
cd PalsDocs
npm install
npm start
```
Note that Docusaurus's default port (`3000`) collides with the Express server — pass `--port 3001` (e.g. `npm start -- --port 3001`) if you're running both at once.

### Production Build

```bash
npm run build   # builds the client (Vite) then bundles the server (esbuild) into dist/server.js
npm start       # runs the built server, which also serves the built client
```

## Current Implementation Status

Most "Features" in `docs/tickets.md` are intentionally stubbed out (`TODO` comments, `501 Not Implemented` routes, or functions returning empty/placeholder values) — this is a teaching scaffold, not broken code. See [Features](../features/index.md) for what's implemented, partially implemented, and still planned.
