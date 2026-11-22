// @vitest-environment jsdom

import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import nock from 'nock'
import { waitForElementToBeRemoved } from '@testing-library/react'
import { renderRoute } from '../../test/setup.tsx'

beforeAll(() => {
  nock.disableNetConnect()
})

afterEach(() => {
  nock.cleanAll()
})

const cat = {
  id: 1,
  ownerId: 'owner1',
  name: 'Mittens',
  bio: 'A friendly cat.',
  species: 'cat',
  breed: 'Tabby',
  age: 3,
  imgUrl: '/images/mittens.jpg',
  personalityTags: 'friendly',
  isFavourite: false,
  adoptionStatus: 'available' as const,
}

const dog = {
  id: 2,
  ownerId: 'owner2',
  name: 'Rover',
  bio: 'A playful dog.',
  species: 'dog',
  breed: 'Beagle',
  age: 2,
  imgUrl: '/images/rover.jpg',
  personalityTags: 'playful',
  isFavourite: false,
  adoptionStatus: 'available' as const,
}

describe('Gallery pet filtering', () => {
  it('shows all pets initially and updates the gallery when species is selected', async () => {
    const allPetsScope = nock('http://localhost:3000')
      .get('/api/v1/pets')
      .reply(200, [cat, dog])
    const filteredPetsScope = nock('http://localhost:3000')
      .get('/api/v1/pets')
      .query({ species: 'dog' })
      .reply(200, [dog])

    const { user, ...screen } = renderRoute('/gallery')

    expect(await screen.findByAltText(cat.name)).toBeInTheDocument()
    expect(await screen.findByAltText(dog.name)).toBeInTheDocument()

    await user.selectOptions(screen.getAllByRole('combobox')[0], 'dog')

    await waitForElementToBeRemoved(() => screen.queryByAltText(cat.name))
    expect(screen.getByAltText(dog.name)).toBeInTheDocument()
    expect(allPetsScope.isDone()).toBe(true)
    expect(filteredPetsScope.isDone()).toBe(true)
  })
})