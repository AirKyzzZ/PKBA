'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input, Select, Textarea } from '@/components/ui/field'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export const ContactForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState(initialForm)

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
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
          ...formData,
          _subject: `Contact PKBA - ${formData.subject}`,
        }).toString(),
      })

      if (!response.ok) {
        setError("Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous écrire directement.")
        return
      }
      setFormData(initialForm)
      onSuccess()
    } catch (error) {
      console.error('Contact form error:', error)
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field id="contact-name" label="Nom complet" required>
        <Input
          id="contact-name"
          type="text"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          placeholder="ex: Martin John"
        />
      </Field>
      <Field id="contact-email" label="Email" required>
        <Input
          id="contact-email"
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          placeholder="ex: martinjohn@gmail.com"
        />
      </Field>
      <Field id="contact-subject" label="Sujet" required className="sm:col-span-2">
        <Select id="contact-subject" name="subject" value={formData.subject} onChange={handleInputChange} required>
          <option value="">Sélectionnez un sujet</option>
          <option value="Préinscription">Préinscription au club</option>
          <option value="Boutique">Question boutique</option>
          <option value="Entraînement">Planning d&apos;entraînement</option>
          <option value="Anniversaire">Anniversaire parkour</option>
          <option value="Partenariat">Partenariat</option>
          <option value="Autre">Autre</option>
        </Select>
      </Field>
      <Field id="contact-message" label="Message" required className="sm:col-span-2">
        <Textarea
          id="contact-message"
          name="message"
          autoComplete="off"
          value={formData.message}
          onChange={handleInputChange}
          rows={5}
          required
          placeholder="ex: Je souhaite m'inscrire à vos cours de parkour mais..."
        />
      </Field>

      {error && (
        <p role="alert" className="anim-pop flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700 sm:col-span-2">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="justify-self-start">
        {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
      </Button>
    </form>
  )
}
