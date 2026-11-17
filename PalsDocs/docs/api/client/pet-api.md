---
sidebar_position: 5
---

# Pet Client API

This document details the client-side functions in `client/apis/pets.ts` for interacting with the Pet API. (`getPetsByOwnerId()` lives in `client/apis/owners.ts`; see [Owner Client API](./owner-api.md).)

## Implemented Functions

### `getRandomPet(count: number)`

*   **Description:** Retrieves a specified number of random pets from the server.
*   **Parameters:**
    *   `count` (number): The number of random pets to fetch.
*   **Returns:** A Promise that resolves to an array of `Pet` objects.
*   **Server Endpoint:** `GET /api/v1/pets/random`

## Planned Functions (TODO)

The following functions are planned but not yet implemented.

### `getPetById(id: number)`

*   **Description:** Fetches detailed information for a specific pet by its ID. (Related to Feature 5)
*   **Parameters:**
    *   `id` (number): The unique identifier of the pet.
*   **Returns:** A Promise that resolves to a `Pet` object.
*   **Server Endpoint:** `GET /api/v1/pets/:id` (stub returning 501 until Feature 5)

### `getPets()`

*   **Description:** Fetches all available pets, typically used for the gallery view or pet search. (Related to Feature 2 & 3)
*   **Returns:** A Promise that resolves to an array of `Pet` objects.
*   **Server Endpoint:** `GET /api/v1/pets`

### `toggleFavourite(id: number, isFavourite: boolean)`

*   **Description:** Toggles the favourite status of a pet. (Related to Feature 4)
*   **Parameters:**
    *   `id` (number): The unique identifier of the pet.
    *   `isFavourite` (boolean): The new favourite status.
*   **Server Endpoint:** `PATCH /api/v1/pets/:id/favourite`

### `addPet(pet: PetData)`

*   **Description:** Creates a new pet profile. (Related to Feature 9)
*   **Parameters:**
    *   `pet` (`PetData`): The data for the new pet.
*   **Returns:** A Promise that resolves to the ID of the newly created pet.
*   **Server Endpoint:** `POST /api/v1/pets` (responds 201)

### `adoptPetById(id: number)`

*   **Description:** Handles the process of adopting a pet. (Related to Feature 8)
*   **Parameters:**
    *   `id` (number): The ID of the pet to adopt.
*   **Server Endpoint:** `PATCH /api/v1/pets/:id`

### `updatePet(id: number, pet: PetData)`

*   **Description:** Updates the details of an existing pet. (Related to Feature 10)
*   **Parameters:**
    *   `id` (number): The ID of the pet to update.
    *   `pet` (`PetData`): The updated pet data.
*   **Server Endpoint:** `PUT /api/v1/pets/:id`

### `getMatchingPets(id: number)`

*   **Description:** Fetches pets that match certain criteria or attributes based on a given pet's ID. (Related to Feature 11)
*   **Parameters:**
    *   `id` (number): The ID of the pet to find matches for.
*   **Returns:** A Promise that resolves to an array of `PetSuggestion` objects.
*   **Server Endpoint:** `GET /api/v1/pets/:id/matches`
