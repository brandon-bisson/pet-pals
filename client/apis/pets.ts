import request from 'superagent'
import { Pet, PetData, PetSuggestion, PetSearchCriteria } from '@models/pets'

const baseUrl = new URL('/api/v1/pets', document.baseURI)

// Premade
export async function getRandomPet(count: number) {
  const url = `${baseUrl}/random`
  const res = await request.get(url).query({ count })
  return res.body as Pet[]
}

// Feature 2: Home Page with Pet Carousel and Feature 3: Pet Search and Filtering
export async function getPets(criteria: PetSearchCriteria = {}) {
  const query: Record<string, string | number | boolean> = {}
  if (criteria.species) query.species = criteria.species
  if (criteria.breed) query.breed = criteria.breed
  if (criteria.age !== undefined) query.age = criteria.age
  if (criteria.isFavourite !== undefined) {
    query.isFavourite = criteria.isFavourite
  }

  const res = await request.get(`${baseUrl}`).query(query)
  return res.body as Pet[]
}

// Feature 4: Favouriting Pets
export async function toggleFavourite(id: number, isFavourite: boolean) {
  const res = await request
    .patch(`${baseUrl}/${id}/favourite`)
    .send({ isFavourite })
  return res.body
}

// Feature 5: Pet Profile Page
export async function getPetById(id: number) {
  const url = `${baseUrl}/${id}`
  const res = await request.get(url)
  return res.body as Pet
}

// Feature 8: Adopt Pet
export async function adoptPetById(id: number) {
  const url = `${baseUrl}/${id}`
  const res = await request.patch(url)
  return res.body as Pet
}

// Feature 9: Create Pet Profile
export async function addPet(pet: FormData) {
  const res = await request.post(baseUrl.toString()).send(pet)
  return res.body as Pet
}

export async function updatePet(id: number, pet: FormData) {
  const url = `${baseUrl}/${id}`
  const res = await request.put(url).send(pet)
  return res.body as Pet
}

// Feature 11: Pet Profile Matching
export async function getMatchingPets(id: number) {
  // TODO: Implement this function
  return [] as PetSuggestion[]
}
