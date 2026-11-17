//@vitest-environment jsdom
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

describe('Pet page tests', () => {
  it('renders individual pet info', async () => {
    // ARRANGE
    const petId = 1
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/${petId}`)
      .reply(200, mockPet)

    // ACT
    const screen = renderRoute(`/pets/${petId}`)

    // ASSERT
    const name = await screen.findByText(mockPet.name)
    expect(name).toBeInTheDocument()
    // expect(scope.isDone()).toBe(true)
  })

  it.todo('should render an error message when things go wrong')
})
