// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import TextSizeToggle, { TEXT_SIZE_KEY } from '../TextSizeToggle'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.style.fontSize = ''
  vi.restoreAllMocks()
})

describe('TextSizeToggle', () => {
  // Easy
  it('renders the three size buttons by accessible name', () => {
    render(<TextSizeToggle />)

    expect(
      screen.getByRole('button', { name: /normal text/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /^larger text/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /largest text/i }),
    ).toBeInTheDocument()
  })

  // Medium
  it('changes the root font size and marks the active button', async () => {
    const user = userEvent.setup()
    render(<TextSizeToggle />)

    const larger = screen.getByRole('button', { name: /^larger text/i })
    await user.click(larger)

    expect(document.documentElement.style.fontSize).toBe('112.5%')
    expect(larger).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: /normal text/i }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  // Hard
  it('saves the chosen size and keeps it after re-rendering', async () => {
    const user = userEvent.setup()
    const setItem = vi.spyOn(Storage.prototype, 'setItem')

    const { unmount } = render(<TextSizeToggle />)
    await user.click(screen.getByRole('button', { name: /largest text/i }))
    expect(setItem).toHaveBeenCalledWith(TEXT_SIZE_KEY, '125%')

    unmount()
    document.documentElement.style.fontSize = ''
    render(<TextSizeToggle />)

    expect(
      screen.getByRole('button', { name: /largest text/i }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.style.fontSize).toBe('125%')
  })

  it('reads a saved size from localStorage on load', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('112.5%')

    render(<TextSizeToggle />)

    expect(
      screen.getByRole('button', { name: /^larger text/i }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('can be used with the keyboard only', async () => {
    const user = userEvent.setup()
    render(<TextSizeToggle />)

    await user.tab() // Normal text
    await user.tab() // Larger text
    expect(screen.getByRole('button', { name: /^larger text/i })).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(document.documentElement.style.fontSize).toBe('112.5%')
  })
})
