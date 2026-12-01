import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

vi.mock('framer-motion', async () => (await import('./framer-mock')).framerMock)

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

import { CovoituragePage } from '@/components/covoiturage/covoiturage-page'

function getInput(name: string): HTMLInputElement {
  return document.querySelector(`input[name="${name}"]`) as HTMLInputElement
}

function getTextarea(name: string): HTMLTextAreaElement {
  return document.querySelector(`textarea[name="${name}"]`) as HTMLTextAreaElement
}

function mockFetchAnnonces(annonces: unknown[] = []) {
  mockFetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ annonces }),
  })
}

const sampleAnnonces = [
  {
    id: 'rec1',
    prenom: 'Alice',
    type: 'Propose',
    ville: 'Bordeaux',
    jours: 'Lundi, Mercredi',
    places: '3',
    message: 'Départ 8h',
    date: '2026-03-01',
  },
  {
    id: 'rec2',
    prenom: 'Bob',
    type: 'Cherche',
    ville: 'Arcachon',
    jours: 'Mardi',
    places: '',
    message: '',
    date: '2026-03-02',
  },
]

async function fillRequiredFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(getInput('prenom'), 'Jean')
  await user.type(getInput('ville'), 'Bordeaux')
  await user.type(getInput('email'), 'jean@test.com')
  await user.type(getInput('phone'), '0612345678')
}

describe('CovoituragePage', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('renders hero, how-it-works, and form sections', async () => {
    mockFetchAnnonces()
    render(<CovoituragePage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/covoiturage/i)
    expect(screen.getByText('Publiez votre trajet')).toBeInTheDocument()
    expect(screen.getByText('Trouvez un partenaire')).toBeInTheDocument()
    expect(screen.getByText('Contact via le club')).toBeInTheDocument()
    expect(screen.getAllByText('Publier une annonce').length).toBeGreaterThan(0)
  })

  it('toggles type buttons (Propose / Cherche)', async () => {
    mockFetchAnnonces()
    const user = userEvent.setup()
    render(<CovoituragePage />)

    const proposeBtn = screen.getByRole('button', { name: /Propose un trajet/ })
    const chercheBtn = screen.getByRole('button', { name: /Cherche un trajet/ })

    await user.click(proposeBtn)
    expect(proposeBtn).toHaveAttribute('aria-pressed', 'true')
    expect(chercheBtn).toHaveAttribute('aria-pressed', 'false')

    await user.click(chercheBtn)
    expect(chercheBtn).toHaveAttribute('aria-pressed', 'true')
    expect(proposeBtn).toHaveAttribute('aria-pressed', 'false')
  })

  it('toggles day selection on/off', async () => {
    mockFetchAnnonces()
    const user = userEvent.setup()
    render(<CovoituragePage />)

    const lundiBtn = screen.getByRole('button', { name: 'Lundi' })

    expect(lundiBtn).toHaveAttribute('aria-pressed', 'false')

    await user.click(lundiBtn)
    expect(lundiBtn).toHaveAttribute('aria-pressed', 'true')

    await user.click(lundiBtn)
    expect(lundiBtn).toHaveAttribute('aria-pressed', 'false')
  })

  it('shows "Places" field only when type is "Propose"', async () => {
    mockFetchAnnonces()
    const user = userEvent.setup()
    render(<CovoituragePage />)

    expect(document.querySelector('input[name="places"]')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Propose un trajet/ }))
    expect(document.querySelector('input[name="places"]')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Cherche un trajet/ }))
    expect(document.querySelector('input[name="places"]')).not.toBeInTheDocument()
  })

  it('shows error when submitting with no days selected', async () => {
    mockFetchAnnonces()
    const user = userEvent.setup()
    render(<CovoituragePage />)

    await user.click(screen.getByRole('button', { name: /Propose un trajet/ }))
    await fillRequiredFields(user)

    await user.click(screen.getByRole('button', { name: /Publier l'annonce/ }))

    expect(screen.getByText('Sélectionnez au moins un jour de disponibilité.')).toBeInTheDocument()
  })

  it('shows success message on successful submission', async () => {
    mockFetchAnnonces()
    const user = userEvent.setup()
    render(<CovoituragePage />)

    await user.click(screen.getByRole('button', { name: /Propose un trajet/ }))
    await fillRequiredFields(user)
    await user.click(screen.getByRole('button', { name: 'Lundi' }))

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: 'OK' }),
    })
    mockFetchAnnonces()

    await user.click(screen.getByRole('button', { name: /Publier l'annonce/ }))

    await waitFor(() => {
      expect(screen.getByText('Votre annonce a été publiée avec succès !')).toBeInTheDocument()
    })
  })

  it('shows error message on API error', async () => {
    mockFetchAnnonces()
    const user = userEvent.setup()
    render(<CovoituragePage />)

    await user.click(screen.getByRole('button', { name: /Propose un trajet/ }))
    await fillRequiredFields(user)
    await user.click(screen.getByRole('button', { name: 'Lundi' }))

    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: 'Erreur test' }),
    })

    await user.click(screen.getByRole('button', { name: /Publier l'annonce/ }))

    await waitFor(() => {
      expect(screen.getByText('Erreur test')).toBeInTheDocument()
    })
  })

  it('disables submit button when no type is selected', async () => {
    mockFetchAnnonces()
    render(<CovoituragePage />)

    const submitBtn = screen.getByRole('button', { name: /Publier l'annonce/ })
    expect(submitBtn).toBeDisabled()
  })

  it('renders annonces board when data is present', async () => {
    mockFetchAnnonces(sampleAnnonces)
    render(<CovoituragePage />)

    await waitFor(() => {
      expect(screen.getByText('Alice')).toBeInTheDocument()
      expect(screen.getByText('Bob')).toBeInTheDocument()
      expect(screen.getByText('Bordeaux')).toBeInTheDocument()
      expect(screen.getByText('Arcachon')).toBeInTheDocument()
    })
  })

  it('shows empty state when no annonces', async () => {
    mockFetchAnnonces([])
    render(<CovoituragePage />)

    await waitFor(() => {
      expect(screen.getByText('Aucune annonce pour le moment')).toBeInTheDocument()
    })
  })
})
