'use client'

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { CLUB } from '@/content/club'
import { PREINSCRIPTION_GROUP_OPTIONS, PREINSCRIPTION_GROUP_VALUES, SEASON_LABEL } from '@/content/schedule'
import { MESSAGE_MAX_LEN, validatePreinscription } from '@/lib/preinscription'
import { toLocalIsoDate } from '@/lib/validation'
import { Button, ButtonLink } from '@/components/ui/button'
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/field'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'

const initialForm = {
  firstName: '',
  lastName: '',
  birthDate: '',
  groupeSouhaite: '',
  parentName: '',
  phone: '',
  email: '',
  message: '',
  consent: false,
}

const season = SEASON_LABEL.replace(/\s/g, '').replace('/', '-')

const STEPS = [
  { title: 'Vous vous préinscrivez', text: 'Quelques infos, sans engagement.' },
  { title: 'Le club vous rappelle', text: 'Pour confirmer la place et le groupe.' },
  { title: 'Dossier et paiement', text: "On finalise l'inscription ensemble." },
]

const StepsVisual = () => (
  <ol className="mx-auto flex max-w-md flex-col gap-3 lg:ml-auto lg:mr-0">
    {STEPS.map((step, index) => (
      <li
        key={step.title}
        className="anim-rise flex items-center gap-4 rounded-card bg-white p-4 text-ink shadow-lift sm:p-5"
        style={{ animationDelay: `${350 + index * 110}ms`, marginLeft: `${index * 1.5}rem` }}
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary font-display text-2xl normal-case text-white">{index + 1}</span>
        <span>
          <span className="block font-semibold">{step.title}</span>
          <span className="block text-sm text-ink-muted">{step.text}</span>
        </span>
      </li>
    ))}
  </ol>
)

const SuccessState = () => (
  <section className="px-3 pt-28 sm:px-5 sm:pt-36">
    <div className="anim-rise mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
      <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-white">
        <CheckCircle2 size={32} aria-hidden="true" />
      </span>
      <h1 className="font-display text-4xl leading-[0.9] sm:text-6xl">Préinscription envoyée</h1>
      <p className="text-pretty text-ink-soft">
        Merci, votre préinscription pour la saison {SEASON_LABEL} est bien enregistrée. On revient vers vous rapidement pour confirmer la place et finaliser
        l&apos;inscription (dossier et paiement).
      </p>
      <ButtonLink href="/" variant="dark">
        Retour à l&apos;accueil
      </ButtonLink>
    </div>
  </section>
)

export const PreinscriptionPage = () => {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const groupe = new URLSearchParams(window.location.search).get('groupe')
    if (groupe && PREINSCRIPTION_GROUP_VALUES.includes(groupe)) setFormData((prev) => ({ ...prev, groupeSouhaite: groupe }))
  }, [])

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = event.target
    const next = type === 'checkbox' ? (event.target as HTMLInputElement).checked : value
    setFormData((prev) => ({ ...prev, [name]: next }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const validationError = validatePreinscription(formData, toLocalIsoDate())
    if (validationError) {
      setError(validationError)
      return
    }
    setIsSubmitting(true)
    setError('')
    try {
      const response = await fetch('/api/submit-preinscription/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setIsSuccess(true)
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setFormData(initialForm)
        return
      }
      const data = await response.json().catch(() => ({}))
      setError(data.message || 'Une erreur est survenue. Merci de réessayer.')
    } catch {
      setError('Une erreur est survenue. Merci de réessayer ou de nous contacter directement.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) return <SuccessState />

  return (
    <>
      <PageHero
        crumb="Préinscription"
        title={
          <>
            Préinscription
            <br />
            {season}
          </>
        }
        intro="Réservez votre place pour la rentrée. La préinscription est rapide et sans engagement, on vous recontacte pour finaliser le dossier et le paiement."
        actions={
          <>
            <ButtonLink href="#preinscription" variant="light">
              Se préinscrire
            </ButtonLink>
            <ButtonLink href="/horaires" variant="dark">
              Horaires et tarifs
            </ButtonLink>
          </>
        }
        visual={<StepsVisual />}
      />

      <section id="preinscription" className="px-3 py-16 sm:px-5 lg:py-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
          <aside className="flex flex-col gap-8 bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <div className="flex flex-col items-start gap-4">
              <Reveal>
                <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Une question ?</h2>
              </Reveal>
              <p className="text-sm leading-relaxed text-white/85">Appelez David, il vous répond directement, ou écrivez-nous.</p>
              <div className="flex flex-wrap gap-2">
                <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                  {CLUB.contact.phone}
                </ButtonLink>
                <ButtonLink href="/contact" variant="dark" size="sm">
                  Nous écrire
                </ButtonLink>
              </div>
            </div>
            <div className="rounded-card bg-white/10 p-5 ring-1 ring-inset ring-white/20 lg:mt-auto">
              <p className="font-semibold">Vous cherchez les stages des vacances scolaires ?</p>
              <Link href="/stage" className="mt-2 inline-block text-sm font-semibold text-sky-300 underline-offset-4 hover:underline">
                C&apos;est par ici
              </Link>
            </div>
          </aside>

          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Formulaire de préinscription</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Quelques infos suffisent, on vous recontacte pour la suite. Les champs marqués d&apos;un * sont obligatoires.</p>

            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field id="pre-first-name" label="Prénom de l'enfant" required>
                <Input id="pre-first-name" name="firstName" autoComplete="off" value={formData.firstName} onChange={handleChange} required />
              </Field>
              <Field id="pre-last-name" label="Nom" required>
                <Input id="pre-last-name" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} required />
              </Field>
              <Field id="pre-birth-date" label="Date de naissance" required hint="À partir de 3 ans.">
                <Input id="pre-birth-date" name="birthDate" type="date" aria-describedby="pre-birth-date-hint" value={formData.birthDate} onChange={handleChange} required />
              </Field>
              <Field id="pre-group" label="Groupe souhaité" required>
                <Select id="pre-group" name="groupeSouhaite" value={formData.groupeSouhaite} onChange={handleChange} required>
                  <option value="">Choisir</option>
                  {PREINSCRIPTION_GROUP_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field id="pre-parent" label="Nom du parent ou responsable" className="sm:col-span-2">
                <Input id="pre-parent" name="parentName" autoComplete="name" value={formData.parentName} onChange={handleChange} />
              </Field>
              <Field id="pre-phone" label="Téléphone" required>
                <Input id="pre-phone" name="phone" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={formData.phone} onChange={handleChange} required />
              </Field>
              <Field id="pre-email" label="Email" required>
                <Input id="pre-email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.fr" value={formData.email} onChange={handleChange} required />
              </Field>
              <Field id="pre-message" label="Message" hint={`Facultatif, ${formData.message.length} / ${MESSAGE_MAX_LEN} caractères`} className="sm:col-span-2">
                <Textarea
                  id="pre-message"
                  name="message"
                  rows={3}
                  maxLength={MESSAGE_MAX_LEN}
                  aria-describedby="pre-message-hint"
                  placeholder="Une question, un niveau déjà pratiqué, une précision..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </Field>
              <Checkbox
                id="pre-consent"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                required
                className="sm:col-span-2"
                label="J'accepte d'être recontacté(e) par le club au sujet de cette préinscription. *"
              />
              {error && (
                <p role="alert" className="anim-pop flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700 sm:col-span-2">
                  <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                  {error}
                </p>
              )}
              <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="justify-self-start sm:col-span-2">
                {isSubmitting ? 'Envoi en cours…' : 'Envoyer ma préinscription'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
