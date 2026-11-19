//@vitest-environment jsdom
import { describe, it, expect, beforeAll, vi, afterEach } from 'vitest'
import { waitFor, fireEvent} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import nock from 'nock'

import { renderRoute } from '../../test/setup.tsx'
import type { Pet } from '@models/pets'

beforeAll(() => {
	nock.disableNetConnect()
	vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
	vi.clearAllMocks()
	nock.cleanAll()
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


describe('Update pet form', () => {
	// EASY
	it('pre-fills the form with the existing pet data', async () => {
		// ARRANGE
		const scope = nock('http://localhost:3000')
			.get('/api/v1/pets/1')
			.reply(200, mockPet)

		// ACT
		const screen = renderRoute('/pets/1/edit')

		// ASSERT
		const nameInput = await screen.findByLabelText('Name')
		expect(nameInput).toHaveValue(mockPet.name)
		expect(screen.getByLabelText('Species')).toHaveValue(mockPet.species)
		expect(screen.getByLabelText('Breed')).toHaveValue(mockPet.breed)
		expect(screen.getByLabelText('Age')).toHaveValue(mockPet.age)
		expect(screen.getByLabelText('Bio')).toHaveValue(mockPet.bio)
		expect(scope.isDone()).toBe(true)
	})

	// EASY
	it('sends the update when the form is saved', async () => {
		// ARRANGE
		const user = userEvent.setup()
		nock('http://localhost:3000')
			.get('/api/v1/pets/1')
			.times(2)
			.reply(200, mockPet)
		const putScope = nock('http://localhost:3000')
			.put('/api/v1/pets/1')
			.reply(200, { ...mockPet, name: 'Lord Whiskers' })

		// ACT
		const screen = renderRoute('/pets/1/edit')
		const nameInput = await screen.findByLabelText('Name')
		await user.clear(nameInput)
		await user.type(nameInput, 'Lord Whiskers')
		await user.click(screen.getByRole('button', { name: 'Save changes' }))

		// ASSERT
		await waitFor(() => expect(putScope.isDone()).toBe(true))
	})

	  // MEDIUM
  it('shows a validation error when the age is empty', async () => {
    // ARRANGE
    const user = userEvent.setup()
    nock('http://localhost:3000').get('/api/v1/pets/1').reply(200, mockPet)

    // ACT
    const screen = renderRoute('/pets/1/edit')
    const ageInput = await screen.findByLabelText('Age')
    fireEvent.change(ageInput, { target: { value: '' } })
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    // ASSERT
    const error = await screen.findByRole('alert')
    expect(error).toHaveTextContent('Age is required')
  })

  // MEDIUM
  it('shows a validation error when the age is negative', async () => {
    // ARRANGE
    const user = userEvent.setup()
    nock('http://localhost:3000').get('/api/v1/pets/1').reply(200, mockPet)

    // ACT
    const screen = renderRoute('/pets/1/edit')
    const ageInput = await screen.findByLabelText('Age')
    fireEvent.change(ageInput, { target: { value: '-2' } })
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    // ASSERT
    const error = await screen.findByRole('alert')
    expect(error).toHaveTextContent('Age cannot be negative')
  })

	// MEDIUM
	it('disables the save button while the update is loading', async () => {
		// ARRANGE
		const user = userEvent.setup()
		nock('http://localhost:3000').get('/api/v1/pets/1').reply(200, mockPet)
		nock('http://localhost:3000')
			.put('/api/v1/pets/1')
			.delay(1000)
			.reply(200, mockPet)

		// ACT
		const screen = renderRoute('/pets/1/edit')
		await screen.findByLabelText('Name')
		await user.click(screen.getByRole('button', { name: 'Save changes' }))

		// ASSERT
		const savingButton = await screen.findByRole('button', { name: 'Saving...' })
		expect(savingButton).toBeDisabled()
	})
})
