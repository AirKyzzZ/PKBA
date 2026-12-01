'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input, Select, Textarea } from '@/components/ui/field'

const EVENT_TYPES = [
  'Séminaire d\'entreprise',
  'Team building',
  'EVG / EVJF',
  'Anniversaire adulte',
  'Réunion de famille',
  'Groupe d\'amis',
  'Autre',
]

const initialForm = {
  contactName: '',
  email: '',
  phone: '',
  eventType: '',
  groupSize: '',
  preferredDate: '',
  message: '',
}

export const PrivatisationForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState(initialForm)

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch(`https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: new URLSearchParams({
          _subject: `Demande privatisation salle - ${formData.contactName}`,
          'Nom du contact': formData.contactName,
          Email: formData.email,
          'Téléphone': formData.phone,
          'Type d\'évènement': formData.eventType,
          'Taille du groupe': formData.groupSize,
          'Date souhaitée': formData.preferredDate,
          Message: formData.message,
        }).toString(),
      })

      if (response.ok) {
        setFormData(initialForm)
        onSuccess()
      } else {
        setError('Une erreur est survenue. Veuillez réessayer ou nous appeler directement.')
      }
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer ou nous appeler directement.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="priv-contact-name" label="Nom et prénom" required>
          <Input
            id="priv-contact-name"
            name="contactName"
            autoComplete="name"
            placeholder="ex: Sophie Martin"
            value={formData.contactName}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="priv-phone" label="Téléphone" required>
          <Input
            id="priv-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="ex: 06 12 34 56 78"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="priv-email" label="Email" required className="sm:col-span-2">
          <Input
            id="priv-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ex: sophie.martin@gmail.com"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="priv-event-type" label="Type d'évènement" required>
          <Select id="priv-event-type" name="eventType" value={formData.eventType} onChange={handleInputChange} required>
            <option value="">Sélectionnez</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="priv-group-size" label="Nombre de personnes" required>
          <Input
            id="priv-group-size"
            name="groupSize"
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            autoComplete="off"
            placeholder="ex: 12"
            value={formData.groupSize}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="priv-date" label="Date souhaitée" required hint="Privatisations possibles le samedi ou dimanche après-midi." className="sm:col-span-2">
          <Input
            id="priv-date"
            name="preferredDate"
            type="date"
            autoComplete="off"
            aria-describedby="priv-date-hint"
            value={formData.preferredDate}
            onChange={handleInputChange}
            required
            className="sm:max-w-xs"
          />
        </Field>
        <Field id="priv-message" label="Message" className="sm:col-span-2">
          <Textarea
            id="priv-message"
            name="message"
            rows={4}
            placeholder="Précisez le contexte (entreprise, occasion, attentes spécifiques...)"
            value={formData.message}
            onChange={handleInputChange}
          />
        </Field>
      </div>

      {error && (
        <p role="alert" className="anim-pop flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="justify-self-start">
        {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
      </Button>
    </form>
  )
}
