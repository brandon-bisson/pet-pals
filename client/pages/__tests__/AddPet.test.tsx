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
    await user.clear(screen.getByLabelText('Age (years)'))
    await user.type(screen.getByLabelText('Age (years)'), '8')
    await user.type(screen.getByLabelText('About your pet'), 'cute')
    await user.click(screen.getByRole('button', { name: /add my pet/i }))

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
    await user.click(screen.getByRole('button', { name: /add my pet/i }))

    // ASSERT
    expect(screen.getByText('Please add a name.')).toBeInTheDocument()
    expect(screen.getByText('Please add a breed.')).toBeInTheDocument()
    expect(
      screen.getByText('Please tell us a bit about your pet.'),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(scope.isDone()).toBe(false)
  })

  it('shows an error and keeps form values when the image upload is rejected', async () => {
    // ARRANGE
    nock('http://localhost:3000')
      .post('/api/v1/pets')
      .reply(400, { error: 'Invalid image' })

    const { user, ...screen } = renderRoute('/add-pet')
    const file = new File(['not really an image'], 'loki.jpg', {
      type: 'image/jpeg',
    })

    // ACT
    await user.type(screen.getByLabelText('Name'), 'Loki')
    await user.type(screen.getByLabelText('Breed'), 'Pomeranian')
    await user.clear(screen.getByLabelText('Age (years)'))
    await user.type(screen.getByLabelText('Age (years)'), '8')
    await user.type(screen.getByLabelText('About your pet'), 'cute')
    await user.upload(screen.getByLabelText('Photo (optional)'), file)
    await user.click(screen.getByRole('button', { name: /add my pet/i }))

    // ASSERT
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /couldn't add your pet/i,
    )
    expect(screen.getByLabelText('Name')).toHaveValue('Loki')
  })
})
