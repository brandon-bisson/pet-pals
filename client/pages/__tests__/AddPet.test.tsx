//@vitest-environment jsdom
import { describe, it, expect, beforeAll, vi, afterEach } from 'vitest'
import nock from 'nock'

import { renderRoute } from '../../test/setup.tsx'

beforeAll(() => {
  nock.disableNetConnect()
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  nock.cleanAll()
  vi.clearAllMocks()
})

const newPet = {
  id: 10,
  ownerId: 'owner1',
  name: 'Loki',
  bio: 'cute',
  species: 'Dog',
  breed: 'Pomeranian',
  age: 8,
  imgUrl: '/images/loki.jpg',
  personalityTags: 'fluffy',
  isFavourite: false,
  adoptionStatus: 'available',
}

describe('Add Pet form', () => {
  it('submits the form and redirects to the new pet', async () => {
    // ARRANGE
    const scope = nock('http://localhost:3000')
      .post('/api/v1/pets')
      .reply(201, newPet)
      .get('/api/v1/pets/10')
      .reply(200, newPet)

    const { user, ...screen } = renderRoute('/add-pet')

    // ACT
    await user.type(screen.getByLabelText('Name'), 'Loki')
    await user.type(screen.getByLabelText('Breed'), 'Pomeranian')
    await user.clear(screen.getByLabelText('Age'))
    await user.type(screen.getByLabelText('Age'), '8')
    await user.type(screen.getByLabelText('Bio'), 'cute')
    await user.click(screen.getByRole('button', { name: /add pet/i }))

    // ASSERT
    expect(await screen.findByText('Loki')).toBeInTheDocument()
    expect(scope.isDone()).toBe(true)
  })

  it('shows validation errors when required fields are empty', async () => {
    // ARRANGE
    const scope = nock('http://localhost:3000')
      .post('/api/v1/pets')
      .reply(201, newPet)

    const { user, ...screen } = renderRoute('/add-pet')

    // ACT
    await user.click(screen.getByRole('button', { name: /add pet/i }))

    // ASSERT
    expect(screen.getByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText('Breed is required')).toBeInTheDocument()
    expect(screen.getByText('Bio is required')).toBeInTheDocument()
    expect(
      screen.getByText('Age must be a positive number'),
    ).toBeInTheDocument()
    expect(scope.isDone()).toBe(false)
  })
})
