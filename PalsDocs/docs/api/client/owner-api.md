---
sidebar_position: 6
---

# Owner Client API

This document details the client-side functions in `client/apis/owners.ts` for interacting with the Owner API.

## Planned Functions (TODO)

The following functions are planned but not yet implemented on the client. Note that for `getOwnerById`, the server endpoint it calls is already fully implemented (see [Owner Routes](../server/owner-routes.md)) — only the client-side wrapper is still a stub.

### `getOwnerById(id: string)`

*   **Description:** Fetches details for a specific owner by their ID. (Related to Feature 7: Owner Page)
*   **Parameters:**
    *   `id` (string): The unique identifier of the owner.
*   **Returns:** A Promise that resolves to an `Owner` object.
*   **Server Endpoint:** `GET /api/v1/owners/:id` (implemented server-side)

### `getPetsByOwnerId(ownerId: string)`

*   **Description:** Fetches all pets associated with a particular owner. (Related to Feature 7: Owner Page)
*   **Parameters:**
    *   `ownerId` (string): The ID of the owner.
*   **Returns:** A Promise that resolves to an array of `Pet` objects.
*   **Server Endpoint:** `GET /api/v1/owners/:id/pets` (route wired up; `getPetsByOwnerId()` DB function is a stub)

## Added in Feature 12 (not in the scaffold)

Students add these to `client/apis/owners.ts` as part of Feature 12 (Owner Registration), with hooks in `client/hooks/use-current-owner.ts` and `client/hooks/use-add-owner.ts`.

### `getCurrentOwner()`

*   **Description:** Fetches the owner record for the signed-in Auth0 user.
*   **Server Endpoint:** `GET /api/v1/owners/me` (protected with `checkJwt`)

### `addOwner()`

*   **Description:** Registers the signed-in Auth0 user as a new owner.
*   **Server Endpoint:** `POST /api/v1/owners` (protected with `checkJwt`, responds 201)
