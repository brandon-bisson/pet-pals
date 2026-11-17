---
sidebar_position: 2
---

# Pet Routes

This document details the API endpoints for managing pets.

## Implemented Endpoints

### `GET /api/v1/pets/random`

*   **Description:** Retrieves a specified number of random pets.
*   **Query Parameters:**
    *   `count` (optional, number): The number of random pets to retrieve. Defaults to 1 if not provided.
*   **Response:** Returns an array of `Pet` objects.
*   **Example:** `GET /api/v1/pets/random?count=3`
*   **Note:** This route must stay defined before `GET /:id`, otherwise `random` is captured as an `:id`.

## Planned Endpoints (TODO)

The following pet-related API endpoints are defined as stubs (they respond `501 Not implemented yet`) for students to implement.

### `GET /api/v1/pets`

*   **Description:** Retrieves all pets, typically used for the gallery view. (Related to Feature 2 & 3)
*   **Response:** Returns an array of `Pet` objects.

### `GET /api/v1/pets/:id`

*   **Description:** Retrieves a specific pet by its ID. (Related to Feature 5: Pet Profile Page)
*   **Path Parameters:**
    *   `id` (number): The unique identifier of the pet.
*   **Response:** Returns a single `Pet` object or a 404 error if the pet is not found.

### `GET /api/v1/pets/:id/matches`

*   **Description:** Retrieves pets that match with a specific pet based on attributes. (Related to Feature 11: Pet Profile Matching)
*   **Path Parameters:**
    *   `id` (number): The unique identifier of the pet to find matches for.
*   **Response:** Returns an array of `PetSuggestion` objects.

### `POST /api/v1/pets`

*   **Description:** Adds a new pet profile to the system. (Related to Feature 9: Create Pet Profile)
*   **Request Body:** Requires a `PetData` object.
*   **Response:** 201 with the newly created pet.

### `PUT /api/v1/pets/:id`

*   **Description:** Updates an existing pet's profile. (Related to Feature 10: Update Pet Profile)
*   **Path Parameters:**
    *   `id` (number): The unique identifier of the pet to update.
*   **Request Body:** Requires a `PetData` object with updated information.
*   **Response:** Indicates success or failure of the update.

### `PATCH /api/v1/pets/:id/favourite`

*   **Description:** Toggles the favourite status of a specific pet. (Related to Feature 4: Favouriting Pets)
*   **Path Parameters:**
    *   `id` (number): The unique identifier of the pet.
*   **Request Body:** May contain information to toggle the favourite status (e.g., a boolean `isFavourite` flag).
*   **Response:** Indicates the success of the toggle operation.

### `PATCH /api/v1/pets/:id`

*   **Description:** Handles the adoption of a pet by updating its adoption status. The adoption status column is added to the pets migration, seeds and model as part of the ticket. (Related to Feature 8: Adopt Pet)
*   **Path Parameters:**
    *   `id` (number): The unique identifier of the pet to adopt.
*   **Response:** Indicates the success of the adoption.
