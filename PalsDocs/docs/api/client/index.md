---
sidebar_position: 4
---

# Client API Reference

This section documents the client-side functions used to interact with the PetPals backend API.

These functions are located in the `client/apis/` directory (`pets.ts` and `owners.ts`). Components don't call them directly: they go through custom hooks in `client/hooks/`.

## Implemented API Functions

The following functions are currently implemented and available for use in the client application:

### Pets (`client/apis/pets.ts`)

*   `getRandomPet(count: number)`: Fetches a specified number of random pets from the server.

## Planned API Functions (TODO)

The following client-side API functions are defined but not yet implemented. They correspond to planned features and backend endpoints.

### Pets (`client/apis/pets.ts`)

*   `getPetById(id: number)`: Fetches details for a specific pet.
*   `getPets()`: Fetches all pets for the gallery view.
*   `toggleFavourite(id: number, isFavourite: boolean)`: Toggles the favourite status of a pet.
*   `addPet(pet: PetData)`: Adds a new pet profile.
*   `adoptPetById(id: number)`: Handles the adoption of a pet.
*   `updatePet(id: number, pet: PetData)`: Updates an existing pet's profile.
*   `getMatchingPets(id: number)`: Fetches pets that match a given pet's attributes.

### Owners (`client/apis/owners.ts`)

*   `getOwnerById(id: string)`: Fetches details for a specific owner.
*   `getPetsByOwnerId(ownerId: string)`: Fetches pets associated with a specific owner.
*   `getCurrentOwner()` and `addOwner()`: Not in the scaffold yet; students add them in Feature 12 (Owner Registration).
