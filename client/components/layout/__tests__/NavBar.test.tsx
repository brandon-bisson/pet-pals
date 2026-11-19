//@vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderRoute } from '@/test/setup'
import { within } from '@testing-library/react'
import { useAuth0 } from '@auth0/auth0-react'

vi.mock('@auth0/auth0-react')

afterEach(() => {
  vi.clearAllMocks()
})

//logged-out
describe('NavBar Authentication', () => {
  it('shows sign in button and hides sign out button when logged out', () => {
    //ARRANGE
    vi.mocked(useAuth0).mockReturnValue({
      isAuthenticated: false,
      loginWithRedirect: vi.fn(),
      logout: vi.fn(),
      user: undefined as { nickname?: string } | undefined,
    } as never)

    //ACT
    const screen = renderRoute('/')

    //ASSERT
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /sign out/i }),
    ).not.toBeInTheDocument()
  })

  //signed in
  it('shows sign out button and hides sign in button when logged in and signed-in-as is on screen', () => {
    vi.mocked(useAuth0).mockReturnValue({
      isAuthenticated: true,
      loginWithRedirect: vi.fn(),
      logout: vi.fn(),
      user: { nickname: 'Dash' },
    } as never)

    const screen = renderRoute('/')

    expect(
      screen.getByRole('button', { name: /sign out/i }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /sign in/i }),
    ).not.toBeInTheDocument()
    expect(screen.getByText('Signed in as: Dash')).toBeInTheDocument()
  })
})
