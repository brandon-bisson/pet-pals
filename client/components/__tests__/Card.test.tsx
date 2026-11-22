// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

import Card from '../Card'
import { Pet } from '@models/pets'

const pet = {
  id: 1,
  ownerId: 'owner1',
  name: 'Sir Whiskers',
  bio: 'A cat who loves to chase laser pointers.',
  species: 'Cat',
  breed: 'Ginger',
  age: 3,
  imgUrl: '/images/SirWhiskers.jpg',
  personalityTags: 'playful,lazy',
  isFavourite: false,
  adoptionStatus: 'available',
} as Pet

describe('Card', () => {
  it('gives every image meaningful alt text', () => {
    render(<Card pet={pet} onClick={() => {}} />)

    const images = screen.getAllByRole('img')
    images.forEach((img) => {
      expect(img).toHaveAttribute('alt')
      expect(img.getAttribute('alt')).not.toBe('')
    })
    expect(
      screen.getByAltText('Sir Whiskers, a ginger cat'),
    ).toBeInTheDocument()
  })

  it('uses a level 2 heading for the pet name', () => {
    render(<Card pet={pet} onClick={() => {}} />)

    expect(
      screen.getByRole('heading', { level: 2, name: /sir whiskers/i }),
    ).toBeInTheDocument()
  })
})
