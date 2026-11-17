---
sidebar_position: 1
---

# Features

This section provides an overview of the features implemented or planned for the PetPals application. The full ticket for each feature is in the [PetPals PRD](../product/petpals-prd.md) (a copy of `docs/tickets.md`).

## Implemented Features

### Random Pet Discovery (`GET /api/v1/pets/random`)

*   **Description:** Retrieves a specified number of random pets, shown on the Random page (`/random`).

### `GET /api/v1/owners/:id` (backend only)

*   **Description:** Retrieves a specific owner's details. Both the route and the `getOwnerById()` DB function are fully implemented server-side. The client-side `getOwnerById()` wrapper and the Owner Page UI (Feature 7) are still TODO.

## Partially Implemented Features

### Feature 7: Owner Page

*   **Description:** `GET /api/v1/owners/:id` is fully implemented end-to-end on the server. `GET /api/v1/owners/:id/pets` has its route wired up, but the underlying `getPetsByOwnerId()` DB function is still a stub (always returns `[]`), so the endpoint currently always responds 404. The client-side owner API functions (`getOwnerById()`, `getPetsByOwnerId()` in `client/apis/owners.ts`) and the Owner Page UI are all still TODO.

## Planned Features (TODO)

The following features are planned but have not yet been implemented.

### Feature 1: Pet Card Component

*   **Description:** A reusable component for displaying pet information (image, name, bio, favourite status) in a card format. `client/components/Card.tsx` is currently a placeholder; the Random page (`/random`) already renders it with a pet from the API, so it is the place to develop and view the Card.

### Feature 2: Home Page with Pet Carousel
*   **Description:** The Home Page is intended to display a carousel of pets. The `GET /api/v1/pets` endpoint is used to fetch pet data for the carousel.

### Feature 3: Pet Search and Filtering
*   **Description:** Allows users to search and filter pets by breed, species and age. The `GET /api/v1/pets` endpoint is utilised for retrieving filtered pet data.

### Feature 4: Favouriting Pets

*   **Description:** Allows users to mark pets as favourites. The `PATCH /api/v1/pets/:id/favourite` endpoint is designed for toggling this status.

### Feature 5: Pet Profile Page

*   **Description:** Displays detailed information about a specific pet. The `GET /api/v1/pets/:id` endpoint (currently a stub returning 501) is used to fetch pet details.

### Feature 6: Authentication (Login & Logout)

*   **Description:** Auth0 setup: a `checkJwt` middleware in `server/auth0.ts`, `Auth0Provider` in `client/index.tsx`, and navbar login/logout UI in `client/components/layout/NavBar.tsx` with a greeting for the logged-in user. Independent of Feature 7 (Owner Page).

### Feature 8: Adopt Pet

*   **Description:** Functionality to allow users to adopt pets. Includes adding an adoption status column to the pets migration, seeds and model. The `PATCH /api/v1/pets/:id` endpoint is designated for this purpose.

### Feature 9: Create Pet Profile

*   **Description:** Enables the creation of new pet profiles. The `POST /api/v1/pets` endpoint (responds 201) is used for this action.

### Feature 10: Update Pet Profile

*   **Description:** Allows for the modification of existing pet profiles on an edit page at `/pets/:id/edit`. The `PUT /api/v1/pets/:id` endpoint is used for updating pet information.

### Feature 11: Pet Profile Matching

*   **Description:** Suggests pets that match certain criteria or attributes. The `GET /api/v1/pets/:id/matches` endpoint is intended for this functionality.

### Feature 12: Owner Registration

*   **Description:** Lets a signed-in user register as an owner on a `/register` page. Includes adding an Auth0 id column to the owners migration, seeds and model, and new `GET /api/v1/owners/me` and `POST /api/v1/owners` routes protected with `checkJwt` (Feature 6). `GET /me` must be defined before `GET /:id` in `server/routes/ownerRoutes.ts`.
