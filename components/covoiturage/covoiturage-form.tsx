'use client'

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { AlertCircle, Car, Check, CheckCircle2, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input, Textarea } from '@/components/ui/field'
import { cn } from '@/lib/cn'

const JOURS_OPTIONS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

const TYPE_OPTIONS = [
  { value: 'Propose', label: 'Propose un trajet', icon: Car },
  { value: 'Cherche', label: 'Cherche un trajet', icon: Search },
] as const

const Choice = ({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: ReactNode; className?: string }) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onClick}
    className={cn(
      'press relative rounded-2xl border-2 p-4 text-left font-semibold',
      selected ? 'border-primary bg-sky-50' : 'border-ink/15 bg-white hover:border-primary/50',
      className,
    )}
  >
    {selected && (
      <span aria-hidden="true" className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-primary text-white">
        <Check size={14} strokeWidth={3} />
      </span>
    )}
    {children}
  </button>
)

export const CovoiturageForm = ({ onPublished }: { onPublished: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    prenom: '',
    email: '',
    phone: '',
    type: '' as 'Propose' | 'Cherche' | '',
    ville: '',
    jours: [] as string[],
    places: '',
    message: '',
  })

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleJourToggle = (jour: string) => {
    setFormData((prev) => ({
      ...prev,
      jours: prev.jours.includes(jour) ? prev.jours.filter((j) => j !== jour) : [...prev.jours, jour],
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    if (formData.jours.length === 0) {
      setError('Sélectionnez au moins un jour de disponibilité.')
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch('/api/submit-covoiturage/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          jours: formData.jours.join(', '),
        }),
      })

      if (response.ok) {
        setIsSuccess(true)
        setFormData({
          prenom: '',
          email: '',
          phone: '',
          type: '',
          ville: '',
          jours: [],
          places: '',
          message: '',
        })
        onPublished()
      } else {
        const data = await response.json()
        setError(data.message || 'Une erreur est survenue.')
      }
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      {isSuccess && (
        <p role="status" className="anim-pop flex items-start gap-2 rounded-xl bg-sky-50 p-4 text-sm font-semibold text-primary-deep">
          <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          Votre annonce a été publiée avec succès !
        </p>
      )}

      <fieldset>
        <legend className="text-sm font-semibold">
          Je... <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TYPE_OPTIONS.map((option) => (
            <Choice key={option.value} selected={formData.type === option.value} onClick={() => setFormData((prev) => ({ ...prev, type: option.value }))}>
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <option.icon size={18} aria-hidden="true" />
                </span>
                {option.label}
              </span>
            </Choice>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="covoit-prenom" label="Prénom" required>
          <Input id="covoit-prenom" type="text" name="prenom" autoComplete="given-name" value={formData.prenom} onChange={handleInputChange} required />
        </Field>
        <Field id="covoit-ville" label="Ville de départ" required>
          <Input
            id="covoit-ville"
            type="text"
            name="ville"
            autoComplete="address-level2"
            value={formData.ville}
            onChange={handleInputChange}
            required
            placeholder="ex: Gujan-Mestras"
          />
        </Field>
        <Field id="covoit-email" label="Email (non affiché)" required>
          <Input id="covoit-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange} required />
        </Field>
        <Field id="covoit-phone" label="Téléphone (non affiché)" required>
          <Input id="covoit-phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleInputChange} required />
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold">
          Jours disponibles <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {JOURS_OPTIONS.map((jour) => {
            const selected = formData.jours.includes(jour)
            return (
              <button
                key={jour}
                type="button"
                aria-pressed={selected}
                onClick={() => handleJourToggle(jour)}
                className={cn(
                  'press rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-inset',
                  selected ? 'bg-primary text-white ring-primary' : 'bg-white text-ink-soft ring-ink/20 hover:ring-primary hover:text-primary',
                )}
              >
                {jour}
              </button>
            )
          })}
        </div>
      </fieldset>

      {formData.type === 'Propose' && (
        <Field id="covoit-places" label="Nombre de places disponibles" className="sm:max-w-xs">
          <Input id="covoit-places" type="number" name="places" min="1" max="8" inputMode="numeric" autoComplete="off" value={formData.places} onChange={handleInputChange} />
        </Field>
      )}

      <Field id="covoit-message" label="Message (optionnel)">
        <Textarea
          id="covoit-message"
          name="message"
          autoComplete="off"
          value={formData.message}
          onChange={handleInputChange}
          rows={3}
          placeholder="Précisions sur votre trajet, horaires préférés..."
          className="resize-none"
        />
      </Field>

      {error && (
        <p role="alert" className="anim-pop flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting || !formData.type} arrow={!isSubmitting} className="justify-self-start">
        {isSubmitting ? 'Envoi en cours...' : "Publier l'annonce"}
      </Button>
    </form>
  )
}
