# PetPals - Pet Profile Directory

A social platform for pet owners to showcase their pets, browse pet collections, and connect with fellow pet enthusiasts.

## Project Overview

PetPals is a full-stack application that allows users to:
- Browse pet profiles
- View random pets
- Create and manage pet profiles
- View pets by owner
- favourite pets they like
- And more!

## Setup

### Main Application Development Server

To set up and run the main PetPals application in development mode:

1.  **Install Dependencies:**
    Navigate to the project root (if you aren't already there) and install all project dependencies:
    ```bash
    npm install
    ```
    *(This command installs backend and frontend dependencies.)*

2.  **Start the Development Server:**
    Run the development command:
    ```bash
    npm run dev
    ```
    This command starts both the client (Vite) and server (Express with `tsx watch`) in parallel. The client will typically be available at `http://localhost:5173` (or similar), and the server will be running on `http://localhost:3000` (or as configured).

### Docusaurus Documentation Setup

The Docusaurus documentation is managed in a separate directory (`PalsDocs/`) and requires its own setup.

1.  **Install Docusaurus Dependencies:**
    Navigate to the `PalsDocs` directory and install its dependencies:
    ```bash
    cd PalsDocs
    npm install
    ```
    *(Alternatively, you can use `yarn install` if you prefer yarn.)*

2.  **Run the Docusaurus Development Server:**
    From within the `PalsDocs` directory, start the local development server:
    ```bash
    npm start --port 3001
    ```
    This will build the documentation and make it accessible at `http://localhost:3001` in your browser.

---

## Building Blocks
---

### 1. Our tech stack

#### Core

- React, React Query, React Router
- Tailwind CSS, PostCSS
- Express, SuperAgent
- Knex, SQLite3
- Vite, TypeScript

#### Testing

- Vitest
- Testing Library 
- Supertest 
- Nock 

#### With extras from

- FontAwesome
- RadixUI, Headless UI React, Heroicons

#### Styling Utilities

The project includes a modernized styling setup with:
- Enhanced Tailwind configuration with additional animations and utilities
- Component classes for common UI elements (.card, .btn, .input)
- A modern CSS reset for better cross-browser consistency
- Noctis color theme variables

#### Recommended Extensions

- Tailwind CSS IntelliSense
- PostCSS Language Support
- ESLint
- Prettier

### 2. Our DB Schema

```dbml
Table pets {
  id integer [pk]
  owner_id string [ref: > owners.id]
  name string
  bio text
  species string
  breed string
  age integer
  img_url text
  personality_tags text
  is_favourite boolean
  created_at timestamp
  updated_at timestamp
}

Table owners {
  id string [pk]
  name string
  email string
  profile_image text
  created_at timestamp
  updated_at timestamp
}
```

## API Routes

### Pets API

| Endpoint | Method | Description | Feature |
|----------|--------|-------------|------|
| `/api/v1/pets/random` | GET | Get random pets | Implemented |
| `/api/v1/pets` | GET | Retrieves a list of pets (supports filtering) | Feature 2 & 3 (not implemented) |
| `/api/v1/pets/:id` | GET | Get a specific pet by ID | Feature 5 (not implemented) |
| `/api/v1/pets/:id/matches` | GET | Get pets that match a specific pet | Feature 11 (not implemented) |
| `/api/v1/pets` | POST | Add a new pet | Feature 9 (not implemented) |
| `/api/v1/pets/:id` | PUT | Updates an existing pet's details | Feature 10 (not implemented) |
| `/api/v1/pets/:id/favourite` | PATCH | Toggle favourite status of a pet | Feature 4 (not implemented) |
| `/api/v1/pets/:id` | PATCH | Mark a pet for adoption | Feature 8 (not implemented) |

### Owners API

| Endpoint | Method | Description |  Feature |
|----------|--------|-------------|------|
| `/api/v1/owners/:id` | GET | Get a specific owner profile | Implemented (backend) |
| `/api/v1/owners/:id/pets` | GET | Get all pets for an owner | Feature 7 (route wired up, DB function stubbed) |
| `/api/v1/owners/me` | GET | Get the signed-in owner (requires JWT) | Feature 12 (not implemented) |
| `/api/v1/owners` | POST | Register a new owner (requires JWT) | Feature 12 (not implemented) |

## MVP Features

1. **Feature 1: Pet Card Component**
   - Build reusable Pet Card component displaying pet image, name, bio and favourite status (`client/components/Card.tsx` is currently a placeholder)
   - Ensure responsiveness for mobile/desktop screens
   - Develop and view it on the Random page (`/random`), which already passes a pet from the API into the Card

2. **Feature 2: Home Page with Pet Carousel**
   - Implement database function `getPets()` to fetch pet list
   - Complete the `/api/v1/pets` GET route to retrieve pets
   - Build Home Page UI with Pet Carousel using Card component

3. **Feature 3: Pet Search and Filtering**
   - Update `getPets()` to handle filtering by query parameters
   - Modify `/api/v1/pets` to accept filtering parameters
   - Build Search/Filter UI with dropdowns/checkboxes

4. **Feature 4: Favouriting Pets**
   - Implement `toggleFavourite()` in database functions
   - Implement PATCH route at `/api/v1/pets/:id/favourite`
   - Add Favourite Button to pet cards

5. **Feature 5: Pet Profile Page**
   - Implement `getPetById()` for retrieving pet by ID
   - Implement `/api/v1/pets/:id` GET route for pet details
   - Build Pet Profile page using the Card component

6. **Feature 6: Authentication (Login & Logout)**
   - Create `server/auth0.ts` exporting a `checkJwt` middleware (from the `jwt-auth` challenge)
   - Add `Auth0Provider` in `client/index.tsx`
   - Add login/logout buttons to the navbar (`client/components/layout/NavBar.tsx`) and greet the logged-in user by name

7. **Feature 7: Owner Page**
   - Implement `getPetsByOwnerId()` for retrieving pets by owner ID (`getOwnerById()` is already implemented)
   - Build Owner Page displaying the owner's pets via the Card component

8. **Feature 8: Adopt Pet**
   - Add an adoption status column to the pets migration, seeds and model
   - Implement `adoptPetById()` in database functions
   - Implement PATCH route at `/api/v1/pets/:id`
   - Add "Adopt Pet" button in Pet Profile page

9. **Feature 9: Create Pet Profile**
   - **Backend Tasks:**  
     - Implement `addPet()` function  
     - Implement POST route at `/api/v1/pets`  

   - **Frontend Tasks:**  
     - Build "Add Pet" form with validation  
     - Implement image upload functionality  

## Stretch Features

10. **Feature 10: Update Pet Profile**
    - **Backend Tasks:**  
      - Implement `updatePet()` function  
      - Implement PUT route at `/api/v1/pets/:id`  

    - **Frontend Tasks:**  
      - Build "Edit Pet" form with pre-filled data at `/pets/:id/edit`  
      - Implement image upload functionality  

11. **Feature 11: Pet Profile Matching**
    - Implement `matchPets()` function using similarity algorithm
    - Implement `/api/v1/pets/:id/matches` route for fetching matches
    - Display matched pets on pet profile page

12. **Feature 12: Owner Registration**
    - Add an Auth0 id column to the owners migration, seeds and model
    - Implement `getOwnerByAuthId()` and `addOwner()` in database functions
    - Add `GET /api/v1/owners/me` and `POST /api/v1/owners`, protected with `checkJwt` (define `/me` before `/:id`)
    - Build a Register page at `/register` and redirect there after sign-in

## Implemented

### Random Pet Discovery (Premade)
- Feature to discover random pets
- UI for exploring random pet profiles (`/random`)
- API endpoint for random pet selection

### Feature 7 (backend, partial): Get Owner by ID
- `GET /api/v1/owners/:id` is fully implemented (route + `getOwnerById()` DB function)
- Everything else in Feature 7 is still Todo: `getPetsByOwnerId()` DB function (currently a stub returning `[]`), the client-side `client/apis/owners.ts` functions, and the Owner page itself
- Feature 6 (Auth0 login/logout) is entirely separate and still Todo

---

## Snippets 🗓️

These are small snippets of code that may help you out. Note that this is not an exhaustive list, and you may need to mix and match concepts.

### Component

#### Fetch from Component

<details>
  <summary>Code:</summary>

```ts
// component.tsx
const { data: fruits, isLoading, isError } = useQuery({
  queryKey: ['fruits'], 
  queryFn: getFruits
})

if (isError) {
  return (/* ... */)
}

if (isLoading) {
  return (/* ... */)
}

return (/* ... */)
```

</details>

---

### API Client

#### Get Request

<details>
  <summary>Code:</summary>

```ts
// apis/fruits.ts
const baseUrl = new URL('/api/v1/fruits', document.baseURI)

async function getFruits() {
  const response = await request
    .get(`${baseUrl}/`)

  return response.body.fruits as Fruit[]
}
```

</details>

---

### Hooks

#### Get Request

<details>
  <summary>Code:</summary>

```ts
// hooks/use-fruits.ts
export default function useFruits() {
  return useQuery({
    queryKey: ['fruits'],
    queryFn: () => getFruits(),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
```

</details>

---

### Express Routes

#### Getting Data (server-side)

<details>
  <summary>Code:</summary>

```ts
// server/routes/fruits.ts
router.get('/', (req, res) => {
  try {
    const fruits = await db.getFruits(userId)
    if(!fruits){
      res.status(400)
      return
    }

    // ...
    res.status(200).json({fruits})
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})
```

</details>

---

### Database/Knex

#### Database Join

<details>
  <summary>Code:</summary>

```ts
// server/db/fuctions/reviews.ts
async function getFruits() {
  //         table 1
  const result =  (
    db('fruits')
      //     table 2     column 1     column 2
      .join('comments', 'fruits.id', 'comments.fruit_id')
      .select(
        // make sure column names end up being unique
        'fruits.id',
        'fruits.name',
        'fruits.color',
        'fruits.taste',
        'comments.taste_rating as tasteRating',
        'comments.texture_rating as textureRating',
        'comments.content'
      )
  )
  return result as FruitWithComment[]
}
```

</details>