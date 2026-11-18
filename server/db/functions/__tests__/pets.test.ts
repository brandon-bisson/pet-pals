import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import connection from '../../connection.ts'
import { getPetById } from '../pets.ts'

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
    // db is migrated (beforeAll) and seeded (beforeEach)
    const id = 1

    // ACT
    const pet = await getPetById(id)

    // ASSERT
    expect(pet?.id).toBe(1)
    expect(pet?.name).toEqual(expect.any(String))
  })

  it('returns undefined when no pet matches', async () => {
    // ARRANGE
    // pick an id that isn't in the seed data
    const id = 9999

    // ACT
    const pet = await getPetById(id)

    // ASSERT
    expect(pet).toBeUndefined()
  })
})
