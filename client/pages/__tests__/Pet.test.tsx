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

  it('shows a loading message while the pet is loading', async () => {
    // ARRANGE
    const petId = 1
    nock('http://localhost:3000')
      .get(`/api/v1/pets/${petId}`)
      .delay(500)
      .reply(200, mockPet)

    // ACT
    const screen = renderRoute(`/pets/${petId}`)

    // ASSERT
    const loading = await screen.findByText(/loading pet/i)
    expect(loading).toBeInTheDocument()
  })

  it('should render an error message when things go wrong', async () => {
    // ARRANGE
    const petId = 999
    nock('http://localhost:3000').get(`/api/v1/pets/${petId}`).reply(404)

    // ACT
    const screen = renderRoute(`/pets/${petId}`)

    // ASSERT
    const message = await screen.findByText(/pet not found/i)
    expect(message).toBeInTheDocument()
  })

  it('still shows the pet when bio and image are missing', async () => {
    // ARRANGE
    const petId = 1
    const petWithoutExtras = { ...mockPet, bio: '', imgUrl: '' }
    nock('http://localhost:3000')
      .get(`/api/v1/pets/${petId}`)
      .reply(200, petWithoutExtras)

    // ACT
    const screen = renderRoute(`/pets/${petId}`)

    // ASSERT
    const name = await screen.findByText(mockPet.name)
    expect(name).toBeInTheDocument()
  })
})

describe('Adopt button', () => {
  const availablePet = {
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
  const pendingPet = { ...availablePet, adoptionStatus: 'pending' }

  it('adopts a pet and shows pending adoption', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .get('/api/v1/pets/1')
      .reply(200, availablePet)
      .patch('/api/v1/pets/1')
      .reply(200, pendingPet)
      .get('/api/v1/pets/1')
      .reply(200, pendingPet)

    const { user, ...screen } = renderRoute('/pets/1')
    const button = await screen.findByRole('button', { name: /adopt/i })

    // ACT
    await user.click(button)

    // ASSERT
    const pending = await screen.findByRole('button', {
      name: /pending adoption/i,
    })
    expect(pending).toBeDisabled()
  })

  it('disables the button while adoption is pending', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .get('/api/v1/pets/1')
      .reply(200, availablePet)
      .patch('/api/v1/pets/1')
      .delay(500)
      .reply(200, pendingPet)

    const { user, ...screen } = renderRoute('/pets/1')
    const button = await screen.findByRole('button', { name: /adopt/i })

    // ACT
    await user.click(button)

    // ASSERT
    const adopting = await screen.findByRole('button', { name: /adopting/i })
    expect(adopting).toBeDisabled()
  })

  it('rolls back the button when adoption fails', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .get('/api/v1/pets/1')
      .reply(200, availablePet)
      .patch('/api/v1/pets/1')
      .reply(400, { error: 'Bad request' })

    const { user, ...screen } = renderRoute('/pets/1')
    const button = await screen.findByRole('button', { name: /adopt/i })

    // ACT
    await user.click(button)

    // ASSERT
    expect(await screen.findByText(/adoption failed/i)).toBeInTheDocument()
    const adoptButton = screen.getByRole('button', { name: /^adopt$/i })
    expect(adoptButton).toBeEnabled()
  })
})

describe('Favourite button', () => {
  const favouritePet = {
    id: 1,
    ownerId: 'owner1',
    name: 'Sir Whiskers',
    bio: 'A cat who loves to chase laser pointers and naps on keyboards.',
    species: 'Cat',
    breed: 'Ginger',
    age: 3,
    imgUrl: '/images/SirWhiskers.jpg',
    personalityTags: 'playful,lazy,curious',
    isFavourite: true,
    adoptionStatus: 'available',
  }
  const notFavouritePet = { ...favouritePet, isFavourite: false }

  it('marks a pet as favourite when clicked', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .get('/api/v1/pets/1')
      .reply(200, notFavouritePet)
      .patch('/api/v1/pets/1/favourite')
      .reply(200, favouritePet)

    const { user, ...screen } = renderRoute('/pets/1')
    const button = await screen.findByRole('button', {
      name: 'Add Sir Whiskers to favourites',
    })

    // ACT
    await user.click(button)

    // ASSERT
    const updated = await screen.findByRole('button', {
      name: 'Remove Sir Whiskers from favourites',
    })
    expect(updated).toHaveAttribute('aria-pressed', 'true')
  })

  it('rolls back the star when the request fails', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .get('/api/v1/pets/1')
      .reply(200, notFavouritePet)
      .patch('/api/v1/pets/1/favourite')
      .reply(500)

    const { user, ...screen } = renderRoute('/pets/1')
    const button = await screen.findByRole('button', {
      name: 'Add Sir Whiskers to favourites',
    })

    // ACT
    await user.click(button)

    // ASSERT
    expect(
      await screen.findByText('Can not favourite, please try again.'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Add Sir Whiskers to favourites' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })
})
