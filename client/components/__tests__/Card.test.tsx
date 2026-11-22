// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())

import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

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

  it('plays the pet sound without opening the profile', async () => {
    const play = vi
      .spyOn(window.HTMLMediaElement.prototype, 'play')
      .mockResolvedValue()
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Card pet={pet} onClick={onClick} />)

    await user.click(
      screen.getByRole('button', { name: "Play Sir Whiskers's sound" }),
    )

    expect(play).toHaveBeenCalledTimes(1)
    expect(onClick).not.toHaveBeenCalled()
    play.mockRestore()
  })

  it('shows no sound button for a species without a sound', () => {
    render(<Card pet={{ ...pet, species: 'Unicorn' }} onClick={() => {}} />)

    expect(
      screen.queryByRole('button', { name: /sound/i }),
    ).not.toBeInTheDocument()
  })
})
