### Feature 1: Pet Card Component
> **Technical Terms**:
> - Responsive design: Ensuring UI adapts to different screen sizes
> - Props: Mechanism for passing data into React components

**User Story**: As a user, I want a clear and responsive card layout for each pet, which displays essential information such as the pet's image, name, and bio.

> **Tip**: The Random page (`/random`, `client/pages/Random.tsx`) already loads a pet from the backend and renders it with the Card component. Use it as the place to develop and view your Card while you build it.

#### Frontend:
- [ ] **Build the Pet Card component**:
  - Implement a reusable Pet Card component that displays a pet's image, name, bio, and favourite status.
  - Initially, use hardcoded data for the pet's information.
  - Ensure the component is responsive and adaptable to both mobile and desktop screens.
  
- [ ] **Integrate the Pet Card component**:
  - Modify the component to accept dynamic data through props. The Random page already makes use of the Card component with data loaded from the backend, so you can check it at `/random`.

**Files**:
- `client/pages/Random.tsx` (Random page for viewing)
- `client/components/Card.tsx` (Pet Card component)
- `client/apis/pets.ts` (getRandomPet function)
- `client/hooks/use-random-pet.ts` (custom hook)
- `client/pages/__tests__/Random.test.tsx` (existing Random page tests)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.
Modify the existing Random page test (`client/pages/__tests__/Random.test.tsx`), which nocks `GET /api/v1/pets/random?count=1`.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/pets/random?count=1` → valid pet; Card renders image, name, bio, favourite status
- [ ] **Medium**
  - **Frontend**: Nock delayed response → loader; Nock empty array → fallback message; missing props handled
- [ ] **Hard**
  - **Frontend**: Nock 500 → error UI; malformed JSON; extreme props  

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 2: Home Page with Pet Carousel
> **Technical Terms**:
> - Carousel library: Prebuilt tool for scrollable slides (e.g., React Slick)

**User Story**: As a user, I want to see a carousel of pets on the homepage so that I can easily browse through a selection of available pets.

#### Backend:
- [ ] **Database Function**: Implement the function `getPets()` in `server/db/functions/pets.ts` to fetch a list of pets with basic information such as ID, name, image URL, bio, and favourite status.
- [ ] **Route**: Complete the `/api/v1/pets` GET route in `server/routes/petRoutes.ts` (currently a stub returning 501) to handle requests for retrieving the list of pets from the database.

#### Frontend:
- [ ] **Build the Home Page UI with Pet Carousel**:  
  - Display the list of pets in a carousel format. Each pet should show the image, name, and bio.  
  - Ensure responsiveness for both mobile and desktop screens.  
  - Use a custom hook `use-pets.ts` (with **useQuery**) to fetch pets and pass them into the carousel.
  - Use the Pet Card component once it's available, or a temporary layout if the component isn't ready yet.

  **Documentation for Carousel**:
  - [React Slick Carousel](https://react-slick.neostack.com/)

**Files**:
- `client/pages/Home.tsx`
- `client/apis/pets.ts` (getPets function)
- `client/hooks/use-pets.ts` (custom hook)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/pets` → array; Carousel renders items  
  - **Backend**: DB `getPets()` returns list; Route: `GET /api/v1/pets` → 200 JSON
- [ ] **Medium**
  - **Frontend**: Nock delayed → loader; empty list → "No pets available"; responsive breakpoints tested
- [ ] **Hard**
  - **Frontend**: Nock 500 → error UI; large or invalid items  
  - **Backend**: DB throws → Route: `GET /api/v1/pets` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 3: Gallery Pet Search and Filtering
> **Technical Terms**:
> - Query parameters: Key-value pairs appended to a URL to filter or refine results
> - Controlled inputs: React pattern where UI form elements sync with component state

**User Story**: As a user, I want to browse all pets in a gallery and search and filter them based on criteria like breed, species, and age so that I can find pets that match my preferences.

#### Backend:
- [ ] **Database Function**: Update the `getPets()` function in `server/db/functions/pets.ts` to handle filtering based on query parameters (e.g., breed, species, age). The `PetSearchCriteria` interface in `models/pets.ts` already describes these filters.
- [ ] **Route**: Modify the `/api/v1/pets` route in `server/routes/petRoutes.ts` to accept query parameters for filtering pets.

#### Frontend:
- [ ] **Build the Gallery Page**:
  - `client/pages/Gallery.tsx` (`/gallery`) is currently a placeholder. Replace it with a responsive grid of all pets.
  - Use a custom hook `use-pets.ts` (with **useQuery**) to fetch pets, and display each one with the Pet Card component (or a temporary layout if the Card isn't ready yet).
  - Handle loading and error states.

- [ ] **Build Search/Filter UI**:
  - Implement dropdowns, checkboxes, or other UI elements to filter pets by attributes (e.g., breed, species, age).
  - Use a custom hook `use-pets.ts` (with **useQuery**) to fetch pets dynamically as filters change.
  - Use React state to control inputs and update the displayed list of pets.

**Files**:
- `client/pages/Gallery.tsx`
- `client/apis/pets.ts` (getPets function with queries)
- `client/hooks/use-pets.ts` (custom hook)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/pets` → gallery renders all pets; Nock `GET /api/v1/pets?species=dog` → filtered pets; gallery updates  
  - **Backend**: DB filtering logic verified; Route: `GET /api/v1/pets?species=dog&age=2` → filtered list
- [ ] **Medium**
  - **Frontend**: Nock delayed → loader; empty result → "No pets found"; invalid query handled
- [ ] **Hard**
  - **Frontend**: Nock 500 → error UI; last successful results persist  
  - **Backend**: DB throws → Route: `GET /api/v1/pets?species=dog&age=2` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 4: Favouriting Pets
> **Technical Terms**:
> - Optimistic update: UI updates before server confirms, for responsiveness

**User Story**: As a user, I want to mark my favourite pets so that I can easily keep track of the ones I'm interested in.

#### Backend:
- [ ] **Database Function**: Implement the function `toggleFavourite()` in `server/db/functions/pets.ts` to toggle the favourite status of a pet.
- [ ] **Route**: Implement the PATCH route at `/api/v1/pets/:id/favourite` in `server/routes/petRoutes.ts` (currently a stub returning 501).

#### Frontend:
- [ ] **Add Favourite Button**:
  - Add a heart icon to each pet card.
  - Use a custom hook `use-toggle-favourite.ts` (with **useMutation**) to toggle favourites and show visual feedback (e.g., colour change).

**Files**:
- `client/components/Card.tsx`
- `client/apis/pets.ts` (toggleFavourite function)
- `client/hooks/use-toggle-favourite.ts` (custom hook)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock PATCH `/api/v1/pets/:id/favourite` → toggle status; heart updates optimistically  
  - **Backend**: DB `toggleFavourite()` works; Route: `PATCH /api/v1/pets/:id/favourite` → 200 updated pet
- [ ] **Medium**
  - **Frontend**: Nock pending → button disabled; Nock 400 → rollback UI + toast
- [ ] **Hard**
  - **Frontend**: Nock 500 → rollback UI + toast  
  - **Backend**: DB throws → Route: `PATCH /api/v1/pets/:id/favourite` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 5: Pet Profile Page
> **Technical Terms**:
> - Fallback UI: Displayed when data is missing or loading

**User Story**: As a user, I want to view a detailed profile of a specific pet so that I can learn more about its characteristics and availability.

#### Backend:
- [ ] **Database Function**: Implement `getPetById()` in `server/db/functions/pets.ts`.
- [ ] **Route**: Implement the `/api/v1/pets/:id` GET route in `server/routes/petRoutes.ts` (currently a stub returning 501). Respond with 404 if the pet doesn't exist.

#### Frontend:
- [ ] **Build the Pet Profile Page**:
  - `client/pages/Pet.tsx` currently renders a hardcoded example pet. Replace it with the pet whose `id` comes from the URL (`/pets/:id`).
  - Use a custom hook `use-pet.ts` (with **useQuery**) to fetch the pet data.
  - Display the pet profile using the Pet Card component.
  - Handle fallback UI for loading and error states (e.g., "Pet not found").

**Files**:
- `client/pages/Pet.tsx`
- `client/apis/pets.ts` (getPetById function)
- `client/hooks/use-pet.ts` (custom hook)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/pets/:id` → valid pet; Profile renders Card  
  - **Backend**: DB `getPetById()` returns row; Route: `GET /api/v1/pets/:id` → 200 JSON
- [ ] **Medium**
  - **Frontend**: Nock delayed → loader; Nock 404 → "Pet not found"; missing bio/image handled
- [ ] **Hard**
  - **Frontend**: Nock 500 or malformed JSON → error UI  
  - **Backend**: DB throws → Route: `GET /api/v1/pets/:id` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 6: Authentication (Login & Logout)
> **Technical Terms**:
> - Protected navigation: Adjusting visible UI (e.g., links/buttons) based on login state

**User Story**: As an owner, I want to securely log in to create and interact with content so that my pets and their data is protected.

#### Backend:
- [ ] **Authentication Setup**:
  - Create `server/auth0.ts` and export a `checkJwt` middleware, following the `jwt-auth` challenge. Build it with `express-jwt` and `jwks-rsa` (both are already installed).

#### Frontend:
- [ ] **Auth0 Provider**:
  - Wrap the app in `Auth0Provider` (from `@auth0/auth0-react`, already installed) in `client/index.tsx`.
- [ ] **UI**:
  - Add login button to the navbar (`client/components/layout/NavBar.tsx`). The sign-in handler you write here (e.g. `handleSignIn`) gets reused in Feature 12.
  - Add logout button to the navbar
  - Greet currently logged in user by name

**Files**:
- `server/auth0.ts` (new: `checkJwt` middleware)
- `client/index.tsx` (`Auth0Provider`)
- `client/components/layout/NavBar.tsx`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Navbar shows login/logout buttons; greets logged-in user by name
- [ ] **Medium**
  - **Frontend**: Nock unauthenticated → access denied UI
- [ ] **Hard**
  - **Frontend**: Invalid JWT handled gracefully

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 7: Owner Page
> **Technical Terms**:
> - Fallback UI: Displayed when data is missing or loading

**User Story**: As a user, I want to view an owner's profile and see all of the pets they own so that I can browse pets by owner.

#### Backend:
- [ ] **Database Functions**
  - Implement `getPetsByOwnerId()` in `server/db/functions/owners.ts` (`getOwnerById()` is already implemented)
- [ ] **Routes**
  - `/api/v1/owners/:id/pets` and `/api/v1/owners/:id` GET routes are already wired up in `server/routes/ownerRoutes.ts`. You only need `getPetsByOwnerId()` to return real data.

#### Frontend:
- [ ] **Build the Owner Page**:
  - Use a custom hook `use-owner-with-pets.ts` (with **useQuery**) to fetch owner and pets data.
  - Display pets using the Pet Card component.
  - Handle fallback UI for loading and error states.

**Files**:
- `client/pages/Owner.tsx`
- `client/apis/owners.ts` (getOwnerById and getPetsByOwnerId functions)
- `client/hooks/use-owner-with-pets.ts` (custom hook)
- `server/db/functions/owners.ts`
- `server/routes/ownerRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `/api/v1/owners/:id` + `/api/v1/owners/:id/pets` → valid data; Owner page renders pets  
  - **Backend**: DB `getOwnerById()`, `getPetsByOwnerId()` tested; Routes: `GET /api/v1/owners/:id` → 200 JSON, `GET /api/v1/owners/:id/pets` → 200 JSON
- [ ] **Medium**
  - **Frontend**: Nock delayed → loader; empty pets handled
- [ ] **Hard**
  - **Frontend**: Nock 500 → error UI  
  - **Backend**: DB throws → `GET /api/v1/owners/:id` or `/api/v1/owners/:id/pets` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 8: Adopt Pet
> **Technical Terms**:
> - State transition: Updating an entity’s status (e.g., available → pending)

**User Story**: As a user, I want to be able to adopt a pet and mark it on the website so that the listings reflect pets that are still available.

#### Backend:
- [ ] **Database Schema**: The pets table has no adoption status yet, so add one:
  - Add an adoption status column (e.g. `adoption_status`, defaulting to `'available'`) to the initial pets migration `server/db/migrations/20240609095615_pets.js`.
  - Give each pet an adoption status in `server/db/seeds/pets.js`.
  - Add the matching camelCase field (e.g. `adoptionStatus`) to the `Pet` model in `models/pets.ts`, and alias the column in `server/db/functions/pets.ts` (e.g. `'adoption_status as adoptionStatus'` in `petColumns`). Snake_case stays in the database; camelCase everywhere else.
  - **Note**: add `adoptionStatus` to the `Pet` interface, **not** `PetData`. `PetData` is the shape used to create and update pets (Features 9 and 10), and new pets should get `'available'` from the column default rather than from the form. Adding it to `PetData` would force those features to supply it.
  - Because you changed an existing migration, roll back, re-migrate and re-seed your dev database: `npm run knex -- migrate:rollback --all`, then `npm run knex -- migrate:latest`, then `npm run knex -- seed:run`.
  - A new required field on `Pet` will cause type errors wherever a pet is hardcoded (run `npx tsc --noEmit` to find them, e.g. the example pet in `client/pages/Pet.tsx`). Fix those too.
- [ ] **Database Function**: Implement `adoptPetById()` in `server/db/functions/pets.ts`.
- [ ] **Route**: Implement the PATCH route at `/api/v1/pets/:id` in `server/routes/petRoutes.ts` (currently a stub returning 501).

#### Frontend:
- [ ] **Adopt Button**:
  - Add button to Pet Profile page.
  - Use a custom hook `use-adopt-pet.ts` (with **useMutation**) to trigger adoption and update status.

**Files**:
- `client/pages/Pet.tsx`
- `client/components/AdoptButton.tsx` (new)
- `client/apis/pets.ts` (adoptPetById function)
- `client/hooks/use-adopt-pet.ts` (custom hook)
- `models/pets.ts` (adoption status field)
- `server/db/migrations/20240609095615_pets.js` (adoption status column)
- `server/db/seeds/pets.js` (adoption status values)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock PATCH `/api/v1/pets/:id` → status updated; button shows "pending adoption"  
  - **Backend**: DB `adoptPetById()` updates row; Route: `PATCH /api/v1/pets/:id` → 200 updated pet
- [ ] **Medium**
  - **Frontend**: Nock pending → button disabled; Nock 400 → rollback UI
- [ ] **Hard**
  - **Frontend**: Nock 500 → rollback optimistic UI  
  - **Backend**: DB throws → `PATCH /api/v1/pets/:id` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 9: Create Pet Profile
> **Technical Terms**:
> - Form validation: Rules to ensure input meets requirements (e.g., required fields)
> - Multipart upload: Format for sending files (like images) along with text data

**User Story**: As an owner, I want to be able to add new pets to the system so that the pet database stays current with newly available pets.

#### Backend:
- [ ] **Database Function**: Implement `addPet()` in `server/db/functions/pets.ts`.
- [ ] **Route**: Implement the POST route at `/api/v1/pets` in `server/routes/petRoutes.ts` (currently a stub returning 501). Respond with 201 when the pet is created.

#### Frontend:
- [ ] **Build Add Pet Form**:
  - Create form with validation (name, breed, age, bio).
  - Implement multipart upload for images (e.g., Multer or Cloudinary). Take a look at `docs/multer.md` for tips on multer.
  - Use a custom hook `use-add-pet.ts` (with **useMutation**) to handle form submission.

**Files**:
- `client/pages/AddPet.tsx`
- `client/apis/pets.ts` (addPet function)
- `client/hooks/use-add-pet.ts` (custom hook)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock POST `/api/v1/pets` → success; form submission triggers redirect  
  - **Backend**: DB `addPet()` adds row; Route: `POST /api/v1/pets` → 201 new pet
- [ ] **Medium**
  - **Frontend**: Validation errors; Nock image upload rejected
- [ ] **Hard**
  - **Frontend**: Nock 500 → partial form recovery; malformed multipart handled  
  - **Backend**: DB throws → `POST /api/v1/pets` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 10: Update Pet Profile
> **Technical Terms**:
> - Pre-filled form: A form where existing data is loaded into inputs for editing
> - Idempotent update: Running the same update multiple times produces the same result

**User Story**: As an owner, I want to be able to update existing pet information so that the pet database is always accurate and up to date.

#### Backend:
- [ ] **Database Function**: Implement `updatePet()` in `server/db/functions/pets.ts`.
- [ ] **Route**: Implement the PUT route at `/api/v1/pets/:id` in `server/routes/petRoutes.ts` (currently a stub returning 501).

#### Frontend:
- [ ] **Build Edit Pet Form**:
  - Create `client/pages/UpdatePet.tsx`.
  - Pre-fill form with existing data.
  - Allow editing/updating fields.
  - Implement image upload (see `docs/multer.md`).
  - Use a custom hook `use-update-pet.ts` (with **useMutation**) to submit updates.
- [ ] **Routing**: Add a `/pets/:id/edit` route for the `UpdatePet` page in `client/routes.tsx`.

**Files**:
- `client/pages/UpdatePet.tsx` (new)
- `client/routes.tsx` (`/pets/:id/edit` route)
- `client/apis/pets.ts` (updatePet function)
- `client/hooks/use-update-pet.ts` (custom hook)
- `server/db/functions/pets.ts`
- `server/routes/petRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock GET `/api/v1/pets/:id` → prefill form; Nock PUT `/api/v1/pets/:id` → update success  
  - **Backend**: DB `updatePet()` works; Route: `PUT /api/v1/pets/:id` → 200 updated pet
- [ ] **Medium**
  - **Frontend**: Validation errors; loading disables submit
- [ ] **Hard**
  - **Frontend**: Nock 500 → rollback + error  
  - **Backend**: DB throws → `PUT /api/v1/pets/:id` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 11: Pet Profile Matching
> **Technical Terms**:
> - Similarity algorithm: Mathematical method for comparing entities (e.g., cosine similarity)
> - Recommendation system: Suggesting items (pets) based on shared features

**User Story**: As a user, I want to see suggested matches for a pet so that I can discover similar pets that may also interest me.

#### Backend:
- [ ] **Database Function**: Implement `matchPets()` with a similarity algorithm (e.g., Jaccard or Cosine). A stub already exists in `server/db/functions/pets.ts`; you may implement it there or extract it into its own `server/db/functions/matchPets.ts` module.
- [ ] **Route**: Implement the GET route at `/api/v1/pets/:id/matches` in `server/routes/petRoutes.ts` (currently a stub returning 501).

#### Frontend:
- [ ] **Display Matches**:
  - Use a custom hook `use-pet-matches.ts` (with **useQuery**) to fetch matches.
  - Show pets in scrollable layout or grid under profile.

**Files**:
- `server/db/functions/pets.ts` (matchPets function)
- `server/routes/petRoutes.ts`
- `client/pages/Pet.tsx`
- `client/apis/pets.ts` (getMatchingPets function)
- `client/hooks/use-pet-matches.ts` (custom hook)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock GET `/api/v1/pets/:id/matches` → list of pets; matches render under profile  
  - **Backend**: DB `matchPets()` returns matches; Route: `GET /api/v1/pets/:id/matches` → 200 JSON
- [ ] **Medium**
  - **Frontend**: Nock delayed → loading skeleton; empty → "No matches found"
- [ ] **Hard**
  - **Frontend**: Nock 500 → error UI; malformed similarity → fallback UI  
  - **Backend**: DB throws → `GET /api/v1/pets/:id/matches` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 12: Owner Registration
> **Technical Terms**:
> - JWT (JSON Web Token): A signed token passed in the `Authorization` header to authenticate API requests
> - Protected route: A route that requires a valid JWT before responding

**User Story**: As a new user, I want to register as an owner after signing in with Auth0 so that I can create and manage my own pets.

#### Tip: Use code from class registration example

#### Backend:
- [ ] **Database Schema**: Owners don't store an Auth0 id yet, so add one:
  - Add an Auth0 id column (e.g. `auth_id`, unique) to the initial owners migration `server/db/migrations/20240609095630_owners.js`.
  - Give each seeded owner an Auth0 id in `server/db/seeds/owners.js` (placeholder values like `'auth0|owner1'` are fine).
  - Add the matching camelCase field (e.g. `authId`) to the `Owner` model in `models/owners.ts`, and alias the column in `server/db/functions/owners.ts` (e.g. `'auth_id as authId'`). Snake_case stays in the database; camelCase everywhere else.
  - Because you changed an existing migration, roll back, re-migrate and re-seed your dev database: `npm run knex -- migrate:rollback --all`, then `npm run knex -- migrate:latest`, then `npm run knex -- seed:run`.
- [ ] **Database Functions**: Implement `getOwnerByAuthId()` and `addOwner()` in `server/db/functions/owners.ts`. Note that `owners.id` is a string primary key with no auto-increment, so `addOwner()` must supply an id.
- [ ] **Routes**: Add `GET /api/v1/owners/me` and `POST /api/v1/owners` to `server/routes/ownerRoutes.ts`, both protected with the `checkJwt` middleware from `server/auth0.ts` (Feature 6).
  - **Route order matters**: define `GET /me` *before* the existing `GET /:id` route. Otherwise Express matches `me` as an `:id` and your `/me` handler is never reached.

#### Frontend:
- [ ] **API layer**: Implement `getCurrentOwner()` and `addOwner()` in `client/apis/owners.ts`, sending the Auth0 access token in the `Authorization` header.
- [ ] **Hooks**: Create `client/hooks/use-current-owner.ts` (default export `useCurrentOwner`, with **useQuery**) and `client/hooks/use-add-owner.ts` (default export `useAddOwner`, with **useMutation**).
- [ ] **Register page**: Build `client/pages/Register.tsx`. Use `useAuth0()` to conditionally show the form or a "Please sign in" message; redirect to `/` if already registered.
- [ ] **Routing**: Add a `/register` route in `client/routes.tsx`.
- [ ] **Nav**: Update the sign-in handler you added to `client/components/layout/NavBar.tsx` in Feature 6 (e.g. `handleSignIn`) so it redirects to `/register` after login.

**Files**:
- `client/pages/Register.tsx` (new)
- `client/apis/owners.ts` (getCurrentOwner, addOwner functions)
- `client/hooks/use-current-owner.ts` (custom hook)
- `client/hooks/use-add-owner.ts` (custom hook)
- `client/routes.tsx`
- `client/components/layout/NavBar.tsx`
- `models/owners.ts` (Auth0 id field)
- `server/db/migrations/20240609095630_owners.js` (Auth0 id column)
- `server/db/seeds/owners.js` (Auth0 id values)
- `server/db/functions/owners.ts`
- `server/routes/ownerRoutes.ts`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Register page - Authenticated → form renders; unauthenticated → "Please sign in"
  - **Backend**: DB `getOwnerByAuthId()` and `addOwner()` work; `POST /api/v1/owners` → 201; `GET /api/v1/owners/me` → 200
- [ ] **Medium**
  - **Frontend**: Already registered (`useCurrentOwner` returns an owner) → redirects to `/`; submit disabled until registration form filled
  - **Backend**: Duplicate registration → 409; missing JWT → 401
- [ ] **Hard**
  - **Frontend**: `useAddOwner` mutation error → error message shown
  - **Backend**: DB throws an error → 500 on both routes

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change
