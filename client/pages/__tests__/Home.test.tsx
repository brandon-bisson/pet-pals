// @vitest-environment jsdom

import { describe, it, expect, beforeAll, vi, afterEach } from 'vitest'
import nock from 'nock'

import { renderRoute } from '../../test/setup.tsx'

beforeAll(() => {
  nock.disableNetConnect()
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.clearAllMocks()
})

const mockPet = {
  id: 1,
  ownerId: 'owner1',
  name: 'Sir Whiskers',
  bio: 'A cat who loves to chase laser pointers and naps on keyboards.',
  species: 'Cat',
  breed: 'Ginger',
  age: 3,
  imgUrl: '/images/SirWhiskers.jpg',
  personalityTags: 'playful,lazy,curious',
  isFavourite: false,
}

describe('Home page tests', () => {
  it('renders individual home info', async () => {
    // ARRANGE

    const scope = await nock('http://localhost:3000')
      .get(`/api/v1/pets`)
      .reply(200, [mockPet])

    // ACT
    const screen = renderRoute(`/`)

    // ASSERT
    const img = await screen.findByAltText('Sir Whiskers, a ginger cat')
    expect(img).toBeInTheDocument()
    const name = await screen.findByText(mockPet.name)
    expect(name).toBeInTheDocument()
    const bio = await screen.findByText(mockPet.bio)
    expect(bio).toBeInTheDocument()

    expect(scope.isDone()).toBe(true)
  })

  it('shows a loading message while the home is loading', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .get(`/api/v1/pets`)
      .delay(500)
      .reply(200, mockPet)

    // ACT
    const screen = renderRoute(`/`)

    // ASSERT
    const loading = await screen.findByText(/loading pets/i)
    expect(loading).toBeInTheDocument()
  })
})
