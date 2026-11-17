---
sidebar_position: 1
---

# Pet Models

This section describes the data structures used for representing pets in the PetPals application. They are defined in `models/pets.ts` and imported via the `@models/pets` alias.

## `PetData` Interface

The `PetData` interface defines the core attributes of a pet, excluding internal identifiers and timestamps.

```typescript
interface PetData {
  ownerId: string; // The ID of the owner associated with this pet.
  name: string;    // The name of the pet.
  bio: string;     // A short biography or description of the pet.
  species: string; // The species of the pet (e.g., "Dog", "Cat").
  breed: string;   // The breed of the pet (e.g., "Labrador", "Siamese").
  age: number;     // The age of the pet in years.
  imgUrl: string;  // The URL of the pet's image.
  personalityTags: string; // Tags describing the pet's personality.
  isFavourite: boolean; // Indicates if the pet is marked as a favourite.
}
```

## `Pet` Interface

The `Pet` interface extends `PetData` and includes system-generated fields such as `id`, `createdAt`, and `updatedAt`.

```typescript
interface Pet extends PetData {
  id: number;          // The unique identifier for the pet.
  createdAt?: string;  // Timestamp when the pet record was created.
  updatedAt?: string;  // Timestamp when the pet record was last updated.
}
```

Feature 8 (Adopt Pet) has students add an adoption status field (e.g. `adoptionStatus`) to `Pet`, backed by a new `adoption_status` column in the pets table.

## `PetSearchCriteria` Interface

Used for defining criteria when searching or filtering pets (Feature 3).

```typescript
interface PetSearchCriteria {
  species?: string; // Filter by pet species.
  breed?: string;   // Filter by pet breed.
  age?: number;     // Filter by pet age.
}
```

## `PetSuggestion` Interface

Represents a potential pet match, including the pet object and a similarity score.

```typescript
interface PetSuggestion {
  pet: Pet;           // The suggested pet object.
  similarityScore: number; // A score indicating how well the pet matches the criteria.
}
```
