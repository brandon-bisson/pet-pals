import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'

import connection from '../../db/connection.ts'
import server from '../../server.ts'
import request from 'supertest'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('GET /api/v1/owners/:id', () => {
  it.todo('responds with the owner details')
})

describe('GET /api/v1/owners/:id/pets', () => {
  it.todo("responds with all of an owner's pets")
})
