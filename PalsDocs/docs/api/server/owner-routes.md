---
sidebar_position: 3
---

# Owner Routes

This document details the API endpoints for managing pet owners.

## Implemented Endpoints

### `GET /api/v1/owners/:id`

*   **Description:** Retrieves a specific owner by their ID. (Related to Feature 7: Owner Page)
*   **Path Parameters:**
    *   `id` (string): The unique identifier of the owner.
*   **Response:** Returns a single `Owner` object, or a 404 error if the owner is not found.
*   **Status:** Fully implemented — route, and the underlying `getOwnerById()` DB function, both query real data.

## Partially Implemented Endpoints

### `GET /api/v1/owners/:id/pets`

*   **Description:** Retrieves all pets belonging to a specific owner. (Related to Feature 7: Owner Page)
*   **Path Parameters:**
    *   `id` (string): The unique identifier of the owner.
*   **Response:** Returns an array of `Pet` objects belonging to the specified owner, or a 404 `{ error: 'No pets found for this owner' }` if there are none.
*   **Status:** The route itself is wired up (including the 404 when no pets are returned), but the underlying `getPetsByOwnerId()` DB function is still a stub that always returns `[]`. Until that function is implemented, this endpoint will always respond with 404.

## Planned Endpoints (Feature 12: Owner Registration)

These routes are not in the scaffold. Students add them to `server/routes/ownerRoutes.ts` in Feature 12, protected with the `checkJwt` middleware from `server/auth0.ts` (Feature 6).

### `GET /api/v1/owners/me`

*   **Description:** Retrieves the owner record for the signed-in Auth0 user, via `getOwnerByAuthId()`.
*   **Response:** 200 with an `Owner` object; 401 without a valid JWT.
*   **Note:** Must be defined *before* `GET /:id`. Express matches routes in order, and `/:id` would otherwise capture `me` as an id.

### `POST /api/v1/owners`

*   **Description:** Registers the signed-in Auth0 user as a new owner, via `addOwner()`.
*   **Response:** 201 with the new owner; 409 on duplicate registration; 401 without a valid JWT.
