import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import connection from '../../connection.ts'
import { adoptPetById } from '../pets.ts'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('adoptPetById', () => {
  it('sets the pet adoption status to pending', async () => {
    // ARRANGE
    const id = 1

    // ACT
    const pet = await adoptPetById(id)

    // ASSERT
    expect(pet?.id).toBe(1)
    expect(pet?.adoptionStatus).toBe('pending')
  })
})
