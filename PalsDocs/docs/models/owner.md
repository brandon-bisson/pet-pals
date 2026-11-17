---
sidebar_position: 2
---

# Owner Model

This section describes the data structure used for representing pet owners. It is defined in `models/owners.ts` and imported via the `@models/owners` alias.

## `Owner` Interface

The `Owner` interface defines the attributes of a pet owner.

```typescript
interface Owner {
  id: string;          // The unique identifier for the owner.
  name: string;        // The name of the owner.
  email: string;       // The email address of the owner.
  profileImage: string; // The URL of the owner's profile image.
  createdAt?: string;  // Timestamp when the owner record was created.
  updatedAt?: string;  // Timestamp when the owner record was last updated.
}
```

Feature 12 (Owner Registration) has students add an Auth0 id field (e.g. `authId`) to this model, backed by a new `auth_id` column in the owners table.
