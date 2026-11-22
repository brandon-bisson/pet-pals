import db from '../connection'
import { Pet, PetData, PetSuggestion, PetSearchCriteria } from '@models/pets'

// Basic columns to select from the pets table
const petColumns = [
  'id',
  'name',
  'bio',
  'species',
  'breed',
  'age',
  'img_url as imgUrl',
  'personality_tags as personalityTags',
  'is_favourite as isFavourite',
  'owner_id as ownerId',
  'adoption_status as adoptionStatus',
]

/**
 * Implemented: Random Pet Discovery
 * Get random pets
 */
export async function getRandomPets(count: number) {
  const randomPets = await db('pets')
    .orderByRaw('RANDOM()')
    .limit(count)
    .select(...petColumns)
  return randomPets as Pet[]
}

/**
 * Feature 2 & 3: Home Page with Pet Carousel / Pet Search and Filtering
 * Get all pets
 */
export async function getPets(criteria: PetSearchCriteria = {}) {
  let query = db('pets')

  if (criteria.species) {
    query = query.whereRaw('LOWER(species) = LOWER(?)', [criteria.species])
  }

  if (criteria.breed) {
    query = query.where('breed', criteria.breed)
  }

  if (criteria.age !== undefined) {
    query = query.where('age', criteria.age)
  }

  if (criteria.isFavourite !== undefined) {
    query = query.where('is_favourite', criteria.isFavourite)
  }
  // .join('owners', 'owners.id', 'pets.owner_id')

  const result = await query.select(...petColumns)
  return result as Pet[]
}

/**
 * Feature 4: Favouriting Pets
 * Toggle favourite status for a pet
 */
export async function toggleFavourite(id: number, isFavourite: boolean) {
  await db('pets').where('id', id).update({ is_favourite: isFavourite })
  return getPetById(id)
}

/**
 * Feature 5: Pet Profile Page
 * Get a pet by its ID
 */
export async function getPetById(id: number) {
  const pet = await db('pets')
    .where({ id })
    .select(...petColumns)
    .first()
  return pet as Pet | undefined
}

/**
 * Feature 8: Adopt Pet
 * Set pending adoption status for a pet
 */
/**
 * Feature 8: Adopt Pet
 * Set pending adoption status for a pet
 */
export async function adoptPetById(id: number) {
  await db('pets')
    .where({ id, adoption_status: 'available' })
    .update({ adoption_status: 'pending' })

  const pet = await db('pets')
    .where({ id })
    .select(...petColumns)
    .first()
  return pet as Pet | undefined
}

/**
 * Feature 9: Create Pet Profile
 * Add a new pet
 */
export async function addPet(petData: PetData) {
  const [{ id }] = await db('pets')
    .insert({
      owner_id: petData.ownerId,
      name: petData.name,
      bio: petData.bio,
      species: petData.species,
      breed: petData.breed,
      age: petData.age,
      img_url: petData.imgUrl || '/images/Default.webp',
      personality_tags: petData.personalityTags,
      is_favourite: petData.isFavourite,
    })
    .returning('id')
  return id as number
}

/**
 * Feature 10: Update Pet Profile
 * Update an existing pet
 */
export async function updatePet(id: number, petData: PetData) {
  const updatedRows = await db('pets')
    .where({ id })
    .update({
      owner_id: petData.ownerId,
      name: petData.name,
      bio: petData.bio,
      species: petData.species,
      breed: petData.breed,
      age: petData.age,
      img_url: petData.imgUrl || '/images/Default.webp',
      personality_tags: petData.personalityTags,
      is_favourite: petData.isFavourite,
    })

  if (updatedRows === 0) return undefined
  return getPetById(id)
}

/**
 * Feature 11: Pet Profile Matching
 * Find matching pets based on attributes
 */
export async function matchPets(id: number) {
  return [] as PetSuggestion[]
}
