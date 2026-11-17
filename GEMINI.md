# GEMINI.md

This document provides an overview of the PetPals project, its architecture, development setup, and key conventions.

## Project Overview

PetPals is a full-stack web application designed as a social platform for pet owners. It allows users to create and manage pet profiles, browse pet collections, view random pets, favourite pets, and connect with other pet enthusiasts. The project comprises a React frontend powered by Vite and a Node.js/Express backend with a SQLite database.

## Technology Stack

### Frontend
- **Framework/Library:** React
- **Language:** TypeScript
- **Bundler:** Vite
- **State Management:** React Query (for data fetching and caching)
- **Routing:** React Router
- **Styling:** Tailwind CSS, PostCSS, CSS Modules (for Docusaurus)
- **UI Components:** FontAwesome, RadixUI, Headless UI React, Heroicons, Custom components (`Button.tsx`, `Card.tsx`, `layout/NavBar.tsx`, etc.)
- **API Client:** SuperAgent, used on the client in `client/apis/` to call the `/api/v1/...` endpoints. Components never call it directly: the data flow is page component → hook (`client/hooks/`, React Query) → `client/apis/` function → SuperAgent.

### Backend
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** SQLite3
- **ORM/Query Builder:** Knex.js
- **API Routes:** Located in `server/routes/` for pets and owners.
- **Database Functions:** Logic for interacting with the database is in `server/db/functions/`.
- **Migrations & Seeds:** Managed in `server/db/migrations/` and `server/db/seeds/`.

### Documentation
- **Tool:** Docusaurus
- **Location:** `PalsDocs/` directory

### Testing
- **Frontend:** Vitest, Testing Library, Nock (mocks API responses)
- **Backend:** Vitest, Supertest (against an in-memory SQLite database)

## Project Structure

- `/client`: Frontend application code.
  - `/apis`: API client definitions.
  - `/components`: Reusable UI components.
  - `/hooks`: Custom React hooks.
  - `/pages`: Page-level components.
  - `/styles`: Global styles.
- `/server`: Backend application code.
  - `/db`: Database-related logic (connection, migrations, seeds, functions).
  - `/routes`: API route handlers.
- `/PalsDocs`: Docusaurus documentation.
- `public/`: Static assets for the frontend.
- `models/`: TypeScript interfaces/types for data models.

## Building and Running

### Development Environment

1.  **Install Dependencies:**
    Run this command in the project root to install both frontend and backend dependencies:
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    Run the following command in the project root:
    ```bash
    npm run dev
    ```
    This command concurrently starts the Vite development server for the frontend and the Express server for the backend.
    -   **Frontend:** Typically accessible at `http://localhost:5173`.
    -   **Backend:** Typically accessible at `http://localhost:3000`.

### Running Docusaurus Documentation

1.  **Navigate to Documentation Directory:**
    ```bash
    cd PalsDocs
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Start Documentation Server:**
    ```bash
    npm start --port 3001
    ```
    The documentation will be available at `http://localhost:3001`.

## Database Schema

The database schema is defined in `server/db/migrations/` and can be visualized as follows:

**Pets Table:**
- `id` (PK)
- `owner_id` (FK to owners.id)
- `name`, `bio`, `species`, `breed`, `age`, `img_url`, `personality_tags`, `is_favourite`
- `created_at`, `updated_at`

**Owners Table:**
- `id` (PK)
- `name`, `email`, `profile_image`
- `created_at`, `updated_at`

## API Routes

### Pets API
- `GET /api/v1/pets/random`: Get random pets.
- `GET /api/v1/pets`: Retrieves a list of pets (supports filtering).
- `GET /api/v1/pets/:id`: Get a specific pet by ID.
- `POST /api/v1/pets`: Add a new pet.
- `PUT /api/v1/pets/:id`: Update an existing pet's details.
- `PATCH /api/v1/pets/:id/favourite`: Toggle favourite status of a pet.
- `PATCH /api/v1/pets/:id`: Mark a pet for adoption.
- `GET /api/v1/pets/:id/matches`: Get pets that match a specific pet.

Only `GET /api/v1/pets/random` is implemented; the rest are stubs returning 501 for students to implement (see `docs/tickets.md`).

### Owners API
- `GET /api/v1/owners/:id`: Get a specific owner profile (implemented).
- `GET /api/v1/owners/:id/pets`: Get all pets for an owner (route wired up; `getPetsByOwnerId()` is a stub, Feature 7).
- `GET /api/v1/owners/me`: Get the signed-in owner, protected by `checkJwt` (Feature 12, not yet created). Must be defined before `GET /:id`.
- `POST /api/v1/owners`: Register a new owner, protected by `checkJwt` (Feature 12, not yet created).

## Development Conventions & Best Practices

-   **TypeScript:** The project primarily uses TypeScript for type safety.
-   **Component-Based Architecture:** The frontend follows a component-based structure, with reusable components in `/client/components`.
-   **API Interaction:** Data fetching is managed using React Query. API client functions are located in `/client/apis/`.
-   **Styling:** Tailwind CSS is used for utility-first styling. Global styles are in `/client/styles/`.
-   **Backend Structure:** The backend separates concerns with routes in `/server/routes/` and database logic in `/server/db/`.
-   **Testing:** Unit and integration tests are encouraged, using Vitest for frontend and Supertest for backend.
-   **Code Formatting:** Use ESLint and Prettier for consistent code style. Recommended extensions include "Tailwind CSS IntelliSense", "PostCSS Language Support", "ESLint", and "Prettier".
-   **Database Migrations:** Database schema changes should be managed via Knex migrations in `server/db/migrations/`.

## Key Scripts (`package.json`)

-   `npm install`: Installs project dependencies.
-   `npm run dev`: Starts both frontend (Vite) and backend (Express) development servers concurrently.
-   `npm run dev:client` / `npm run dev:server`: Starts only the Vite client or only the Express server.
-   `npm run build`: Builds the client (Vite) and bundles the server (esbuild) into `dist/server.js`.
-   `npm start`: Runs the production build (`dist/server.js`), which also serves the built client.
-   `npm test`: Runs all Vitest tests (frontend component tests and backend Supertest tests).
-   `npm run test-coverage`: Runs the tests with coverage.
-   `npm run knex -- migrate:latest`: Runs database migrations (`npm run knex -- migrate:rollback` to roll back).
-   `npm run knex -- seed:run`: Seeds the database with initial data.
-   `npm run lint` / `npm run format`: Runs ESLint / Prettier.
-   `npm run docs:start`: Starts the Docusaurus documentation development server.
-   `npm run docs:build` / `npm run docs:serve`: Builds / serves the Docusaurus documentation.

## MVP Features

The project is structured around features that students implement from `docs/tickets.md`. Most are intentionally stubbed (`TODO` comments, routes returning 501, functions returning placeholder values). Current status:
-   Random Pet Discovery: implemented (premade)
-   Feature 1, Pet Card Component: todo (`Card.tsx` is a placeholder)
-   Feature 2, Home Page with Pet Carousel: todo
-   Feature 3, Pet Search and Filtering: todo
-   Feature 4, Favouriting Pets: todo
-   Feature 5, Pet Profile Page: todo (`Pet.tsx` shows a hardcoded example pet)
-   Feature 6, Authentication (Login & Logout): todo
-   Feature 7, Owner Page: partial (`GET /api/v1/owners/:id` implemented server-side; everything else todo)
-   Feature 8, Adopt Pet: todo (includes adding an adoption status column)
-   Feature 9, Create Pet Profile: todo
-   Feature 10, Update Pet Profile: todo (stretch)
-   Feature 11, Pet Profile Matching: todo (stretch)
-   Feature 12, Owner Registration: todo (stretch; includes adding an Auth0 id column to owners)

## Snippets

The `README.md` file contains helpful code snippets for API client requests, Express route examples, and database joins. These can be referenced for common implementation patterns.

## Instructions for the agent: helping a student with a ticket

If a student asks you to help implement a ticket from `docs/tickets.md`, this is pair-programming with a learner who will be assessed on their own understanding of the code — not a request to ship the feature autonomously. Follow the steps below and actively prompt the student through them; don't silently skip a step because it's faster to just do the work.

1. **Confirm facilitator approval first.** If the student hasn't told you their facilitator has given the all-clear to use an AI agent for this ticket, ask before writing any code.
2. **Confirm the ticket with the student before touching any code.** Ask which numbered feature in `docs/tickets.md` they're working on, read that ticket, and state back its Files list and scope so the student can correct you if you've got the wrong one.
3. **Before implementing anything**, ask the student to describe the ticket's User Story and Files list in their own words. If they can't, point them back to `docs/tickets.md` instead of summarizing it for them.
4. **Work in small steps.** Implement one database function, one route, or one hook at a time — not an entire "Feature N" in one shot. Pause after each piece and prompt the student to read the diff before you continue.
5. **Stay in scope.** Only touch the files listed for the confirmed ticket. If a fix or a "nice to have" would require editing files outside that list, or implementing a later/earlier feature, stop and confirm with the student before doing it rather than expanding scope on your own judgment.
6. **After each change**, ask the student to explain the code back to you, or name anything they don't understand, before moving on. If they can't explain a line, walk them through it or have them rewrite it themselves rather than proceeding for them.
7. **Surface architectural decisions explicitly** (e.g. where a helper lives, how state is shaped) and check them against the Project Structure and Development Conventions sections above instead of silently picking one and moving on — e.g. flag SQL creeping into `server/routes/`, or a component calling `fetch`/`apis/` directly instead of going through a hook.
8. **Once the student considers the feature done**, walk them through this checklist item by item and get an explicit answer for each — don't assume it's done:
   - Have they re-read the ticket's Frontend/Backend task list and Files section, confirmed everything is covered (not just the happy path), and confirmed the diff doesn't touch files outside that ticket's scope?
   - Have they run the test suite locally (`npm test` runs both the frontend and backend Supertest tests) themselves and looked at the output?
   - Are `TODO` comments and stray `console.log`s cleared from every file they touched?
   - Have they manually exercised the feature in the browser: loading state, empty state, and at least one error state?
   - Have they read their own `git diff` top to bottom?
   - Is the PR description written in their own words, not a pasted summary of this conversation?

Remind the student that facilitators will ask them to explain any AI-assisted code in review — fluency with an agent doesn't substitute for understanding the database schema, API routes, and conventions documented above. Those are exactly the things reviewers will ask about.
