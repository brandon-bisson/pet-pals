//@vitest-environment jsdom
import { describe, it, expect, beforeAll, vi, afterEach } from 'vitest'
import nock from 'nock'

import { renderRoute } from '../../test/setup.tsx'
import type { Pet } from '@models/pets'

beforeAll(() => {
  nock.disableNetConnect()
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.clearAllMocks()
})

const mockPet: Pet = {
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
  adoptionStatus: 'available',
}

describe('Random pet rendering tests', () => {
  // EASY
  it('renders a random pet card with image, name, bio and favourite status', async () => {
    // ARRANGE
    const count = 1
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/random`)
      .query({ count })
      .reply(200, [mockPet])

    // ACT
    const screen = renderRoute(`/random`)

    // ASSERT
    const name = await screen.findByRole('heading', { level: 2 })
    expect(name).toHaveTextContent(mockPet.name)

    const image = screen.getByRole('img', {
      name: 'Sir Whiskers, a ginger cat',
    })
    expect(image).toHaveAttribute('src', mockPet.imgUrl)

    expect(screen.getByText(mockPet.bio)).toBeInTheDocument()
    expect(screen.getByText('☆ Not a favourite')).toBeInTheDocument()
    expect(screen.getByText(/playful/)).toBeInTheDocument()
    expect(scope.isDone()).toBe(true)
  })

  // MEDIUM
  it('renders loading message while waiting for a delayed response', async () => {
    // ARRANGE
    const count = 1
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/random`)
      .query({ count })
      .delay(500)
      .reply(200, [mockPet])

    // ACT
    const screen = renderRoute(`/random`)

    // ASSERT
    const loading = await screen.findByText('Loading...')
    expect(loading).toBeVisible()
    expect(scope.isDone()).toBe(true)
  })

  // MEDIUM
  it('renders a fallback message when no pets are returned', async () => {
    // ARRANGE
    const count = 1
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/random`)
      .query({ count })
      .reply(200, [])

    // ACT
    const screen = renderRoute(`/random`)

    // ASSERT
    const fallback = await screen.findByText('No pets found')
    expect(fallback).toBeVisible()
    expect(scope.isDone()).toBe(true)
  })

  // MEDIUM
  it('still renders the card when a pet is missing its bio and tags', async () => {
    // ARRANGE
    const count = 1
    const petWithMissingInfo: Pet = { ...mockPet, bio: '', personalityTags: '' }
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/random`)
      .query({ count })
      .reply(200, [petWithMissingInfo])

    // ACT
    const screen = renderRoute(`/random`)

    // ASSERT
    const name = await screen.findByRole('heading', { level: 2 })
    expect(name).toHaveTextContent(mockPet.name)
    expect(screen.getByText('No bio yet.')).toBeInTheDocument()
    expect(screen.queryByText(/playful/)).not.toBeInTheDocument()
    expect(scope.isDone()).toBe(true)
  })

  it('should render an error message when things go wrong', async () => {
    // ARRANGE
    const count = 1
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/random`)
      .query({ count })
      .reply(500)

    // ACT
    const screen = renderRoute(`/random`)

    // ASSERT
    const error = await screen.findByText('There was an error')
    expect(error).toBeVisible()
    expect(scope.isDone()).toBe(true)
  })

  it('loads a new pet when Refresh is clicked, without reloading the page', async () => {
    // ARRANGE
    const count = 1
    const nextPet = { ...mockPet, id: 2, name: 'Lady Barksalot' }
    const scope = nock('http://localhost:3000')
      .get(`/api/v1/pets/random`)
      .query({ count })
      .reply(200, [mockPet])
      .get(`/api/v1/pets/random`)
      .query({ count })
      .reply(200, [nextPet])

    // ACT
    const { user, ...screen } = renderRoute(`/random`)
    await screen.findByText(mockPet.name)
    await user.click(screen.getByRole('button', { name: 'Refresh' }))

    // ASSERT
    const name = await screen.findByText(nextPet.name)
    expect(name).toBeInTheDocument()
    expect(scope.isDone()).toBe(true)
  })
})
