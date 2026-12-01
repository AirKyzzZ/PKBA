'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle } from 'lucide-react'
import { MESSAGE_MAX_LEN, validateAg, type AgResponse } from '@/lib/ag'
import { toLocalIsoDate } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Field, Input, Textarea } from '@/components/ui/field'
import { cn } from '@/lib/cn'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  members: '',
  response: '' as AgResponse | '',
  proxyName: '',
  message: '',
}

const RESPONSE_OPTIONS: Array<{ value: AgResponse; label: string }> = [
  { value: 'present', label: 'Je serai présent(e)' },
  { value: 'pouvoir', label: 'Je ne peux pas venir, je donne mon pouvoir' },
  { value: 'absent', label: 'Je ne peux pas venir' },
]

export const AgForm = ({ onSuccess }: { onSuccess: (email: string) => void }) => {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const validationError = validateAg(formData, toLocalIsoDate())
    if (validationError) {
      setError(validationError)
      return
    }
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/submit-ag/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onSuccess(formData.email.trim())
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setFormData(initialForm)
      } else {
        const data = await response.json().catch(() => ({}))
        setError(data.message || 'Une erreur est survenue. Merci de réessayer.')
      }
    } catch {
      setError('Une erreur est survenue. Merci de réessayer ou de nous contacter directement.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field id="ag-firstName" label="Votre prénom" required>
        <Input
          id="ag-firstName"
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
          maxLength={200}
          autoComplete="given-name"
          placeholder="ex: Sophie"
        />
      </Field>
      <Field id="ag-lastName" label="Votre nom" required>
        <Input
          id="ag-lastName"
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
          maxLength={200}
          autoComplete="family-name"
          placeholder="ex: Martin"
        />
      </Field>
      <Field id="ag-email" label="Email" required className="sm:col-span-2">
        <Input
          id="ag-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          autoComplete="email"
          placeholder="ex: sophie.martin@gmail.com"
        />
      </Field>
      <Field
        id="ag-members"
        label="Adhérent(s) concerné(s)"
        required
        hint="Vous-même si vous êtes adhérent, ou vos enfants inscrits au club."
        className="sm:col-span-2"
      >
        <Input
          id="ag-members"
          type="text"
          name="members"
          value={formData.members}
          onChange={handleChange}
          required
          maxLength={200}
          autoComplete="off"
          aria-describedby="ag-members-hint"
          placeholder="ex: Léa Martin, Tom Martin"
        />
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold">
          Votre réponse <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 grid gap-3">
          {RESPONSE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={cn(
                'press flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3.5 font-semibold',
                formData.response === opt.value ? 'border-primary bg-sky-50 text-ink' : 'border-ink/15 bg-white text-ink-soft hover:border-primary/50',
              )}
            >
              <input
                type="radio"
                name="response"
                value={opt.value}
                checked={formData.response === opt.value}
                onChange={handleChange}
                required
                className="h-5 w-5 shrink-0 cursor-pointer accent-primary"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {formData.response === 'pouvoir' && (
        <Field id="ag-proxyName" label="Qui votera pour vous ?" required hint="Pensez à la prévenir. 3 pouvoirs maximum par personne." className="sm:col-span-2">
          <Input
            id="ag-proxyName"
            type="text"
            name="proxyName"
            value={formData.proxyName}
            onChange={handleChange}
            required
            maxLength={200}
            autoComplete="off"
            aria-describedby="ag-proxyName-hint"
            placeholder="Nom d'un adhérent ou d'un parent présent"
          />
        </Field>
      )}

      {formData.response === 'absent' && (
        <p className="anim-pop flex items-start gap-2 rounded-xl bg-cream p-4 text-sm text-ink sm:col-span-2">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
          <span>Sans pouvoir, votre voix ne compte pas pour le quorum. Si vous le pouvez, confiez-la à quelqu&apos;un qui sera présent.</span>
        </p>
      )}

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Field id="ag-message" label="Message (optionnel)">
          <Textarea
            id="ag-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            maxLength={MESSAGE_MAX_LEN}
            autoComplete="off"
            aria-describedby="ag-message-count"
            placeholder="Une question pour l'ordre du jour, une précision..."
          />
        </Field>
        <p id="ag-message-count" className="text-right text-xs text-ink-muted">
          {formData.message.length} / {MESSAGE_MAX_LEN} caractères
        </p>
      </div>

      <p className="text-xs text-ink-muted sm:col-span-2">Vos réponses servent uniquement à préparer l&apos;assemblée générale et à vérifier le quorum.</p>

      {error && (
        <p role="alert" className="anim-pop flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700 sm:col-span-2">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="justify-self-start">
        {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma réponse'}
      </Button>
    </form>
  )
}
