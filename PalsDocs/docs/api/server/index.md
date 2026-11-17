---
sidebar_position: 1
---

# Server API Reference

This section documents the backend API endpoints for the PetPals application.

The server is built using Express.js and handles requests related to pets and owners.

**Base URL:** `/api/v1`

## Implemented Endpoints

The following endpoints are currently implemented and functional:

### Pets

*   `GET /api/v1/pets/random?count=<number>`: Retrieves a specified number of random pets.

### Owners

*   `GET /api/v1/owners/:id`: Retrieves a specific owner by their ID. Fully implemented (route + `getOwnerById()` DB function). (Feature 7)

## Planned Endpoints (TODO)

The following endpoints are defined but not yet implemented. They represent planned features for the application.

### Pets

*   `GET /api/v1/pets`: Retrieves all pets (for gallery view). (Feature 2 & 3)
*   `GET /api/v1/pets/:id`: Retrieves a specific pet by its ID. Currently a stub returning 501. (Feature 5)
*   `GET /api/v1/pets/:id/matches`: Retrieves pets that match a specific pet's attributes. (Feature 11)
*   `POST /api/v1/pets`: Adds a new pet profile, responding 201. (Feature 9)
*   `PUT /api/v1/pets/:id`: Updates an existing pet profile. (Feature 10)
*   `PATCH /api/v1/pets/:id/favourite`: Toggles the favourite status of a pet. (Feature 4)
*   `PATCH /api/v1/pets/:id`: Adopts a pet. (Feature 8)

### Owners

*   `GET /api/v1/owners/:id/pets`: Retrieves all pets belonging to a specific owner. Route is wired up, but `getPetsByOwnerId()` is still a stub (always returns `[]`, so this currently always 404s). (Feature 7)
*   `GET /api/v1/owners/me`: Retrieves the signed-in owner, protected with `checkJwt`. Not in the scaffold; added in Feature 12, and must be defined before `GET /:id`. (Feature 12)
*   `POST /api/v1/owners`: Registers a new owner, protected with `checkJwt`, responding 201. Not in the scaffold; added in Feature 12. (Feature 12)

## Error Handling

API endpoints are designed to return appropriate status codes and JSON error messages, typically including an `error` key with a description.
