import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import { StatusCodes } from 'http-status-codes'
import server from '../../server.ts'
import * as db from '../../db/functions/pets.ts'
import connection from '../../db/connection.ts'

vi.mock('../../db/functions/pets.ts')

beforeAll(async () => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  await connection.migrate.latest()
})

afterAll(async () => {
  vi.restoreAllMocks()
  await connection.destroy()
})

// testing the getRandomPets error
describe('GET /random?count=', () => {
  it('returns an error when the db fails', async () => {
    vi.spyOn(db, 'getRandomPets').mockImplementation(() => {
      throw new Error('random failed')
    })
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const count = 2
    const res = await request(server)
      .get('/api/v1/pets/random')
      .query({ count })
    expect(res.status).toBe(StatusCodes.INTERNAL_SERVER_ERROR)
    expect(res.body.error).toEqual('Something went wrong.')
    expect(db.getRandomPets).toHaveBeenCalledWith(count)
    expect(console.error).toHaveBeenCalledWith('random failed')
  })
})

describe('PUT /api/v1/pets/:id', () => {
  it('returns 500 when the db fails', async () => {
    vi.spyOn(db, 'updatePet').mockImplementation(() => {
      throw new Error('update failed')
    })
    vi.spyOn(console, 'error').mockImplementation(() => {})

    const res = await request(server).put('/api/v1/pets/1').field({
      ownerId: 'owner1',
      name: 'Lord Whiskers',
      bio: 'bio',
      species: 'Cat',
      breed: 'Ginger',
      age: '4',
      // Sending imgUrl (as the edit form does) skips the getPetById fallback,
      // which this file's module mock would otherwise resolve to undefined → 404
      imgUrl: '/images/SirWhiskers.jpg',
    })

    expect(res.status).toBe(StatusCodes.INTERNAL_SERVER_ERROR)
    expect(res.body.error).toEqual('Failed to update Pet')
    expect(console.error).toHaveBeenCalledWith('update failed')
  })
})
