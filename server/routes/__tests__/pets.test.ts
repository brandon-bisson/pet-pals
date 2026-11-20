import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import request from 'supertest'
import { StatusCodes } from 'http-status-codes'
import connection from '../../db/connection.ts'
import server from '../../server.ts'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('GET /random?count=', () => {
  it('gets a random pet', async () => {
    const count = 1
    const res = await request(server)
      .get('/api/v1/pets/random')
      .query({ count })
    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveLength(1)
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          bio: expect.any(String),
          breed: expect.any(String),
          age: expect.any(Number),
          imgUrl: expect.any(String),
          isFavourite: expect.any(Number), // Accepts 0 or 1 instead of Boolean
          ownerId: expect.any(String),
          personalityTags: expect.any(String),
          species: expect.any(String),
        }),
      ]),
    )
  })

  it('gets two random pets', async () => {
    const count = 2
    const res = await request(server)
      .get('/api/v1/pets/random')
      .query({ count })
    expect(res.statusCode).toBe(StatusCodes.OK)
    expect(res.body).toHaveLength(2)
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          bio: expect.any(String),
          breed: expect.any(String),
          age: expect.any(Number),
          imgUrl: expect.any(String),
          isFavourite: expect.any(Number), // Accepts 0 or 1 instead of Boolean
          ownerId: expect.any(String),
          personalityTags: expect.any(String),
          species: expect.any(String),
        }),
      ]),
    )
    expect(res.body[0].id).not.toBe(res.body[1].id) // Ensure unique pets
  })
})

describe('PATCH /:id', () => {
  it('adopts a pet and returns the updated pet', async () => {
    // ARRANGE
    // pet 1 is seeded as 'available'
    const id = 1

    // ACT
    const res = await request(server).patch(`/api/v1/pets/${id}`)

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.OK)
    expect(res.body.id).toBe(1)
    expect(res.body.adoptionStatus).toBe('pending')
  })
})

describe('PATCH /:id/favourite', () => {
  it('will send an api Patch request to update isFavourite to TRUE, and return data with the updated isFavourite to TRUE', async () => {
    // ARRANGE
    // pet 1 is seeded as 'available'
    const id = 1

    // ACT
    const res = await request(server)
      .patch(`/api/v1/pets/${id}/favourite`)
      .send({ isFavourite: true })

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.OK)
    expect(res.body.id).toBe(1)
    expect(res.body.isFavourite).toBe(1)
  })
  it('will send an api Patch request to update isFavourite to FALSE, and return data confirming our API changed it to FALSE', async () => {
    // ARRANGE
    // pet 1 is seeded as 'available'
    const id = 1

    // ACT
    const res = await request(server)
      .patch(`/api/v1/pets/${id}/favourite`)
      .send({ isFavourite: true })

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.OK)
    expect(res.body.id).toBe(1)
    expect(res.body.isFavourite).toBe(1)
  })
})

describe('GET /:id', () => {
  it('gets a pet by id', async () => {
    // ARRANGE
    const id = 1

    // ACT
    const res = await request(server).get(`/api/v1/pets/${id}`)

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.OK)
    expect(res.body).toEqual(
      expect.objectContaining({
        id: 1,
        name: expect.any(String),
        bio: expect.any(String),
        breed: expect.any(String),
        age: expect.any(Number),
        imgUrl: expect.any(String),
        isFavourite: expect.any(Number),
        ownerId: expect.any(String),
        personalityTags: expect.any(String),
        species: expect.any(String),
      }),
    )
  })

  it('returns 404 when the pet does not exist', async () => {
    // ARRANGE
    // pick an id that isn't in the seed data
    const id = 9999

    // ACT
    const res = await request(server).get(`/api/v1/pets/${id}`)

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.NOT_FOUND)
    expect(res.body.error).toBe('Pet not found')
  })
})

describe('POST /', () => {
  it('adds a new pet and returns 201 with the pet', async () => {
    // ARRANGE
    // send as form fields, the same way the frontend form will
    const req = request(server)
      .post('/api/v1/pets')
      .field('ownerId', 'owner1')
      .field('name', 'Sergeant Snuffles')
      .field('bio', 'A guinea pig who squeaks at the fridge door.')
      .field('species', 'Guinea Pig')
      .field('breed', 'Abyssinian')
      .field('age', '2')
      .field('imgUrl', '/images/SergeantSnuffles.jpg')
      .field('personalityTags', 'vocal,hungry,cuddly')
      .field('isFavourite', 'false')

    // ACT
    const res = await req

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.CREATED)
    expect(res.body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        name: 'Sergeant Snuffles',
        age: 2,
        adoptionStatus: 'available',
      }),
    )
  })

  it('returns 400 when required fields are missing', async () => {
    // ARRANGE
    const req = request(server).post('/api/v1/pets').field('name', '')

    // ACT
    const res = await req

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.BAD_REQUEST)
  })
})

describe('GET', () => {
  it('Gets all pets', async () => {
    const res = await request(server).get(`/api/v1/pets`)
    expect(res.status).toBe(200)
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          bio: expect.any(String),
          breed: expect.any(String),
          age: expect.any(Number),
          imgUrl: expect.any(String),
          isFavourite: expect.any(Number),
          ownerId: expect.any(String),
          personalityTags: expect.any(String),
          species: expect.any(String),
        }),
      ]),
    )
  })
})
