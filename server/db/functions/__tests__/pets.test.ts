import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import connection from '../../connection.ts'
import {
  getPetById,
  adoptPetById,
  addPet,
  toggleFavourite,
  updatePet,
} from '../pets.ts'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('getPetById', () => {
  it('returns the pet with the matching id', async () => {
    // ARRANGE

    const id = 1

    // ACT
    const pet = await getPetById(id)

    // ASSERT
    expect(pet?.id).toBe(1)
    expect(pet?.name).toEqual(expect.any(String))
  })

  it('returns undefined when no pet matches', async () => {
    // ARRANGE

    const id = 9999

    // ACT
    const pet = await getPetById(id)

    // ASSERT
    expect(pet).toBeUndefined()
  })
})

describe('adoptPetById', () => {
  it('sets the pet adoption status to pending', async () => {
    // ARRANGE
    // pet 1 is seeded as 'available'
    const id = 1

    // ACT
    const pet = await adoptPetById(id)

    // ASSERT
    expect(pet?.id).toBe(1)
    expect(pet?.adoptionStatus).toBe('pending')
  })
})

describe('addPet', () => {
  it('adds a new pet to the database', async () => {
    // ARRANGE
    const newPet = {
      ownerId: 'owner1',
      name: 'Sergeant Snuffles',
      bio: 'A guinea pig who squeaks at the fridge door.',
      species: 'Guinea Pig',
      breed: 'Abyssinian',
      age: 2,
      imgUrl: '/images/SergeantSnuffles.jpg',
      personalityTags: 'vocal,hungry,cuddly',
      isFavourite: false,
    }

    // ACT
    const id = await addPet(newPet)

    // ASSERT
    const pet = await getPetById(id)
    expect(pet?.name).toBe('Sergeant Snuffles')
    expect(pet?.adoptionStatus).toBe('available')
  })
})

describe('updatePet', () => {
  it('updates the pet and returns the updated pet', async () => {
    // ARRANGE
    const existing = await getPetById(1)
    const changes = {
      ownerId: existing!.ownerId,
      name: 'Lord Whiskers',
      bio: existing!.bio,
      species: existing!.species,
      breed: existing!.breed,
      age: 7,
      imgUrl: existing!.imgUrl,
      personalityTags: existing!.personalityTags,
      isFavourite: true,
    }

    // ACT
    const pet = await updatePet(1, changes)

    // ASSERT
    expect(pet?.name).toBe('Lord Whiskers')
    expect(pet?.age).toBe(7)
    expect((await getPetById(1))?.name).toBe('Lord Whiskers')
  })

  it('returns undefined when the pet does not exist', async () => {
    const existing = await getPetById(1)
    const pet = await updatePet(9999, { ...existing!, isFavourite: false })
    expect(pet).toBeUndefined()
  })
})

describe('favouritePet', () => {
  it('updates the is_favourite column for a pet', async () => {
    // ARRANGE
    // pet 1 is seeded as 'available'
    const id = 1
    const isFavourite = true

    // ACT
    const pet = await toggleFavourite(id, isFavourite)

    // ASSERT
    expect(pet?.id).toBe(1)
    expect(pet?.isFavourite).toBe(1)
  })
})
