'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle } from 'lucide-react'
import { toLocalIsoDate } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Field, Input, Textarea } from '@/components/ui/field'

const initialForm = {
  parentName: '',
  email: '',
  phone: '',
  childName: '',
  childAge: '',
  preferredDate: '',
  numberOfChildren: '',
  message: '',
}

export const AnniversaireForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState(initialForm)

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (formData.preferredDate < toLocalIsoDate()) {
      setError('Choisissez une date à venir pour l\'anniversaire.')
      return
    }
    setIsSubmitting(true)

    try {
      const response = await fetch(`https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: new URLSearchParams({
          _subject: `Demande anniversaire parkour - ${formData.childName}`,
          'Nom du parent': formData.parentName,
          Email: formData.email,
          'Téléphone': formData.phone,
          'Nom de l\'enfant': formData.childName,
          'Âge de l\'enfant': formData.childAge,
          'Date souhaitée': formData.preferredDate,
          'Nombre d\'enfants': formData.numberOfChildren,
          Message: formData.message,
        }).toString(),
      })

      if (response.ok) {
        onSuccess()
      } else {
        setError('Une erreur est survenue. Veuillez réessayer ou nous contacter directement.')
      }
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="anniv-parent-name" label="Nom du parent" required>
          <Input id="anniv-parent-name" name="parentName" autoComplete="name" value={formData.parentName} onChange={handleInputChange} required />
        </Field>
        <Field id="anniv-phone" label="Téléphone" required>
          <Input
            id="anniv-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="06 12 34 56 78"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="anniv-email" label="Email" required>
          <Input
            id="anniv-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="vous@exemple.fr"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="anniv-date" label="Date souhaitée" required>
          <Input id="anniv-date" name="preferredDate" type="date" autoComplete="off" value={formData.preferredDate} onChange={handleInputChange} required />
        </Field>
        <Field id="anniv-child-name" label="Prénom de l'enfant" required>
          <Input id="anniv-child-name" name="childName" autoComplete="off" value={formData.childName} onChange={handleInputChange} required />
        </Field>
        <Field id="anniv-child-age" label="Âge de l'enfant" required>
          <Input
            id="anniv-child-age"
            name="childAge"
            type="number"
            inputMode="numeric"
            min="6"
            autoComplete="off"
            value={formData.childAge}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="anniv-children-count" label="Nombre d'enfants" required>
          <Input
            id="anniv-children-count"
            name="numberOfChildren"
            type="number"
            inputMode="numeric"
            min="1"
            autoComplete="off"
            value={formData.numberOfChildren}
            onChange={handleInputChange}
            required
          />
        </Field>
        <Field id="anniv-message" label="Message (optionnel)" className="sm:col-span-2">
          <Textarea
            id="anniv-message"
            name="message"
            rows={4}
            placeholder="Précisions, souhaits particuliers..."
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
        {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'}
      </Button>
    </form>
  )
}
