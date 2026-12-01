import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

vi.mock('framer-motion', async () => (await import('./framer-mock')).framerMock)

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

import { AnniversairesPage } from '@/components/anniversaires/anniversaires-page'

function getInput(name: string): HTMLInputElement {
  return document.querySelector(`input[name="${name}"]`) as HTMLInputElement
}

function getTextarea(name: string): HTMLTextAreaElement {
  return document.querySelector(`textarea[name="${name}"]`) as HTMLTextAreaElement
}

async function fillAllRequiredFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(getInput('parentName'), 'Dupont')
  await user.type(getInput('email'), 'test@test.com')
  await user.type(getInput('phone'), '0612345678')
  await user.type(getInput('childName'), 'Lucas')
  await user.type(getInput('childAge'), '8')
  await user.type(getInput('preferredDate'), '2099-04-15')
  await user.type(getInput('numberOfChildren'), '10')
}

describe('AnniversairesPage', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('renders hero, features grid, steps, and form', () => {
    render(<AnniversairesPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/parkour/i)

    expect(screen.getAllByText('Animations parkour').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Encadrement pro').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Parcours adaptés').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Moment inoubliable').length).toBeGreaterThan(0)

    expect(screen.getByText('Comment ça marche')).toBeInTheDocument()
    expect(screen.getAllByText('Contact').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Organisation').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Fête !').length).toBeGreaterThan(0)

    expect(screen.getByRole('button', { name: /Envoyer la demande/ })).toBeInTheDocument()
  })

  it('renders all form fields', () => {
    render(<AnniversairesPage />)

    expect(getInput('parentName')).toBeInTheDocument()
    expect(getInput('email')).toBeInTheDocument()
    expect(getInput('phone')).toBeInTheDocument()
    expect(getInput('childName')).toBeInTheDocument()
    expect(getInput('childAge')).toBeInTheDocument()
    expect(getInput('preferredDate')).toBeInTheDocument()
    expect(getInput('numberOfChildren')).toBeInTheDocument()
    expect(getTextarea('message')).toBeInTheDocument()
  })

  it('shows success view on successful submission', async () => {
    const user = userEvent.setup()
    render(<AnniversairesPage />)

    await fillAllRequiredFields(user)

    mockFetch.mockResolvedValueOnce({ ok: true })

    await user.click(screen.getByRole('button', { name: /Envoyer la demande/ }))

    await waitFor(() => {
      expect(screen.getByText('Demande envoyée')).toBeInTheDocument()
    })
  })

  it('shows error message on submission failure', async () => {
    const user = userEvent.setup()
    render(<AnniversairesPage />)

    await fillAllRequiredFields(user)

    mockFetch.mockResolvedValueOnce({ ok: false })

    await user.click(screen.getByRole('button', { name: /Envoyer la demande/ }))

    await waitFor(() => {
      expect(screen.getByText(/Une erreur est survenue/)).toBeInTheDocument()
    })
  })

  it('shows error message on network error', async () => {
    const user = userEvent.setup()
    render(<AnniversairesPage />)

    await fillAllRequiredFields(user)

    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    await user.click(screen.getByRole('button', { name: /Envoyer la demande/ }))

    await waitFor(() => {
      expect(screen.getByText(/Une erreur est survenue/)).toBeInTheDocument()
    })
  })

  it('sends correct data to Formspree', async () => {
    const user = userEvent.setup()
    render(<AnniversairesPage />)

    await fillAllRequiredFields(user)

    mockFetch.mockResolvedValueOnce({ ok: true })

    await user.click(screen.getByRole('button', { name: /Envoyer la demande/ }))

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledOnce()
    })

    const [url, opts] = mockFetch.mock.calls[0]
    expect(url).toContain('formspree.io')
    expect(opts.method).toBe('POST')
    expect(opts.headers['Content-Type']).toBe('application/x-www-form-urlencoded')

    const body = new URLSearchParams(opts.body)
    expect(body.get('Nom du parent')).toBe('Dupont')
    expect(body.get('Email')).toBe('test@test.com')
    expect(body.get("Nom de l'enfant")).toBe('Lucas')
  })

  it('disables submit button during submission', async () => {
    const user = userEvent.setup()
    render(<AnniversairesPage />)

    await fillAllRequiredFields(user)

    let resolveSubmit!: (value: { ok: boolean }) => void
    mockFetch.mockReturnValueOnce(new Promise((resolve) => { resolveSubmit = resolve }))

    await user.click(screen.getByRole('button', { name: /Envoyer la demande/ }))

    await waitFor(() => {
      const btn = screen.getByRole('button', { name: /Envoi en cours/ })
      expect(btn).toBeDisabled()
    })

    resolveSubmit({ ok: true })
  })

  it('refuse une date passée sans envoyer la demande', async () => {
    const user = userEvent.setup()
    render(<AnniversairesPage />)

    await fillAllRequiredFields(user)
    await user.clear(getInput('preferredDate'))
    await user.type(getInput('preferredDate'), '2020-01-01')
    await user.click(screen.getByRole('button', { name: /Envoyer la demande/ }))

    expect(await screen.findByText(/date à venir/)).toBeInTheDocument()
    expect(mockFetch).not.toHaveBeenCalled()
  })
})
