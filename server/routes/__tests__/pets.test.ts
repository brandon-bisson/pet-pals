import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
  vi,
} from 'vitest'
import request from 'supertest'
import { StatusCodes } from 'http-status-codes'
import connection from '../../db/connection.ts'
import server from '../../server.ts'

import { uploadImage } from '../../lib/cloudinary.ts'

vi.mock('../../lib/cloudinary.ts', () => ({
  uploadImage: vi.fn(async () => ({
    url: 'https://res.cloudinary.com/demo/image/upload/petpals/test.png',
    publicId: 'petpals/test',
  })),
  deleteImage: vi.fn(async () => {}),
}))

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
    const id = 1
    await request(server)
      .patch(`/api/v1/pets/${id}/favourite`)
      .send({ isFavourite: true })

    // ACT
    const res = await request(server)
      .patch(`/api/v1/pets/${id}/favourite`)
      .send({ isFavourite: false })

    // ASSERT
    expect(res.statusCode).toBe(StatusCodes.OK)
    expect(res.body.id).toBe(1)
    expect(res.body.isFavourite).toBe(0)
  })

  it('returns 400 when isFavourite is missing or not a boolean', async () => {
    const res = await request(server)
      .patch('/api/v1/pets/1/favourite')
      .send({ isFavourite: 'yes' })

    expect(res.statusCode).toBe(StatusCodes.BAD_REQUEST)
  })

  it('returns 404 when the pet does not exist', async () => {
    const res = await request(server)
      .patch('/api/v1/pets/9999/favourite')
      .send({ isFavourite: true })

    expect(res.statusCode).toBe(StatusCodes.NOT_FOUND)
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
    const res = await request(server).post('/api/v1/pets').field('name', '')
    expect(res.statusCode).toBe(StatusCodes.BAD_REQUEST)
  })

  it('uploads the image to cloudinary and saves its url', async () => {
    vi.mocked(uploadImage).mockClear()
    const res = await request(server)
      .post('/api/v1/pets')
      .field('ownerId', 'owner1')
      .field('name', 'Sergeant Snuffles')
      .field('bio', 'A guinea pig who squeaks at the fridge door.')
      .field('species', 'Guinea Pig')
      .field('breed', 'Abyssinian')
      .field('age', '2')
      .attach('uploaded_file', Buffer.from('fake image'), {
        filename: 'snuffles.png',
        contentType: 'image/png',
      })

    expect(res.statusCode).toBe(StatusCodes.CREATED)
    expect(uploadImage).toHaveBeenCalledOnce()
    expect(res.body.imgUrl).toBe(
      'https://res.cloudinary.com/demo/image/upload/petpals/test.png',
    )
  })

  it('does not upload the image when validation fails', async () => {
    vi.mocked(uploadImage).mockClear()
    const res = await request(server)
      .post('/api/v1/pets')
      .field('name', '')
      .attach('uploaded_file', Buffer.from('fake image'), {
        filename: 'snuffles.png',
        contentType: 'image/png',
      })

    expect(res.statusCode).toBe(StatusCodes.BAD_REQUEST)
    expect(uploadImage).not.toHaveBeenCalled()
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

  it('filters pets by species and age', async () => {
    const res = await request(server)
      .get('/api/v1/pets')
      .query({ species: 'dog', age: 2 })

    expect(res.status).toBe(StatusCodes.OK)
    expect(res.body).toHaveLength(1)
    expect(res.body[0]).toEqual(
      expect.objectContaining({
        id: 2,
        species: 'Dog',
        age: 2,
      }),
    )
  })
})

describe('PUT /api/v1/pets/:id', () => {
  const validFields = {
    ownerId: 'owner1',
    name: 'Lord Whiskers',
    bio: 'Now with a fancier title.',
    species: 'Cat',
    breed: 'Ginger',
    age: '4',
    personalityTags: 'regal,lazy',
    isFavourite: 'true',
  }

  it('updates a pet and returns 200 with the updated pet', async () => {
    const res = await request(server).put('/api/v1/pets/1').field(validFields)

    expect(res.status).toBe(StatusCodes.OK)
    expect(res.body).toEqual(
      expect.objectContaining({ id: 1, name: 'Lord Whiskers', age: 4 }),
    )
  })

  it('keeps the existing image when no new image is sent', async () => {
    const before = await request(server).get('/api/v1/pets/1')
    const res = await request(server)
      .put('/api/v1/pets/1')
      .field({ ...validFields, imgUrl: before.body.imgUrl })

    expect(res.body.imgUrl).toBe(before.body.imgUrl)
  })

  it('falls back to the existing image when no imgUrl or file is sent', async () => {
    const before = await request(server).get('/api/v1/pets/1')
    const res = await request(server).put('/api/v1/pets/1').field(validFields)

    expect(res.status).toBe(StatusCodes.OK)
    expect(res.body.imgUrl).toBe(before.body.imgUrl)
  })

  it('returns 400 when age is empty', async () => {
    const res = await request(server)
      .put('/api/v1/pets/1')
      .field({ ...validFields, age: '' })

    expect(res.status).toBe(StatusCodes.BAD_REQUEST)
  })

  it('uploads a new image when a file is attached', async () => {
    const res = await request(server)
      .put('/api/v1/pets/1')
      .field(validFields)
      .attach('uploaded_file', Buffer.from('fake'), {
        filename: 'pet.png',
        contentType: 'image/png',
      })

    expect(res.status).toBe(StatusCodes.OK)
    expect(uploadImage).toHaveBeenCalled()
    expect(res.body.imgUrl).toBe(
      'https://res.cloudinary.com/demo/image/upload/petpals/test.png',
    )
  })

  it('returns 400 for invalid data', async () => {
    const res = await request(server)
      .put('/api/v1/pets/1')
      .field({ ...validFields, name: '' })

    expect(res.status).toBe(StatusCodes.BAD_REQUEST)
  })

  it('returns 404 when the pet does not exist', async () => {
    const res = await request(server)
      .put('/api/v1/pets/9999')
      .field(validFields)

    expect(res.status).toBe(StatusCodes.NOT_FOUND)
  })
})
