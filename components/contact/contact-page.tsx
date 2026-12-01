'use client'

import { useState } from 'react'
import { CheckCircle2, Clock, Facebook, Instagram, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import { CLUB } from '@/content/club'
import { HeroVisual } from '@/components/horaires/hero-visual'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { ContactForm } from './contact-form'

type ContactItem = {
  icon: LucideIcon
  title: string
  value: string
  href: string
  description: string
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: Phone,
    title: 'Téléphone',
    value: CLUB.contact.phone,
    href: CLUB.contact.phoneHref,
    description: 'Appelez-nous pour toute question',
  },
  {
    icon: Mail,
    title: 'Email',
    value: CLUB.contact.email,
    href: `mailto:${CLUB.contact.email}`,
    description: 'Envoyez-nous un email',
  },
  {
    icon: Instagram,
    title: 'Instagram',
    value: `@${CLUB.social.instagramHandle}`,
    href: CLUB.social.instagram,
    description: 'Suivez-nous sur Instagram',
  },
  ...(CLUB.social.facebook
    ? [
        {
          icon: Facebook,
          title: 'Facebook',
          value: CLUB.name,
          href: CLUB.social.facebook,
          description: 'Suivez-nous sur Facebook',
        },
      ]
    : []),
  {
    icon: MapPin,
    title: 'Localisation',
    value: `${CLUB.address.street}, ${CLUB.address.city}`,
    href: CLUB.google.mapsUrl,
    description: `À ${CLUB.travelTime.arcachon} d'Arcachon`,
  },
]

const HOURS = ['Lundi - Vendredi : 9h - 18h', 'Samedi : 10h - 16h', 'Dimanche : Fermé']

const QUICK_REPLY = ['Réponse sous 24h en semaine', 'Support prioritaire pour les préinscriptions', 'Suivez-nous sur Instagram pour les actualités']

const isExternal = (href: string) => href.startsWith('https://')

const SuccessState = () => (
  <section className="px-3 pt-28 sm:px-5 sm:pt-36">
    <div className="anim-rise mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
      <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-white">
        <CheckCircle2 size={32} aria-hidden="true" />
      </span>
      <h1 className="font-display text-4xl leading-[0.9] sm:text-6xl">Message envoyé !</h1>
      <p className="text-pretty text-ink-soft">Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.</p>
      <ButtonLink href="/" variant="dark">
        Retour à l&apos;accueil
      </ButtonLink>
    </div>
  </section>
)

export const ContactPage = () => {
  const [isSuccess, setIsSuccess] = useState(false)

  if (isSuccess) return <SuccessState />

  return (
    <>
      <PageHero
        crumb="Contact"
        title={
          <>
            Contactez
            <br />
            PKBA
          </>
        }
        intro="Une question ? Un projet ? N'hésitez pas à nous contacter. Notre équipe est là pour vous répondre !"
        actions={
          <>
            <ButtonLink href="#formulaire" variant="light">
              Envoyer un message
            </ButtonLink>
            <ButtonLink href={CLUB.contact.phoneHref} variant="dark">
              {CLUB.contact.phone}
            </ButtonLink>
          </>
        }
        visual={
          <HeroVisual
            bubbles={[
              { title: '24h', text: 'Réponse en semaine', className: 'left-0 top-[16%]' },
              { title: CLUB.travelTime.arcachon, text: "d'Arcachon", className: 'right-0 top-[44%]' },
              { title: CLUB.address.city, text: 'Notre local', className: 'bottom-[8%] left-[4%]' },
            ]}
          />
        }
      />

      <section id="formulaire" className="px-3 py-16 sm:px-5 lg:py-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[24rem_1fr]">
          <aside className="flex flex-col gap-8 bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <Reveal>
              <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Nous joindre</h2>
            </Reveal>
            <ul className="flex flex-col gap-5">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
                    <item.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wide text-white/70">{item.title}</span>
                    <a
                      href={item.href}
                      target={isExternal(item.href) ? '_blank' : undefined}
                      rel={isExternal(item.href) ? 'noopener noreferrer' : undefined}
                      className="break-words font-semibold underline-offset-4 hover:underline"
                    >
                      {item.value}
                    </a>
                    <span className="text-sm text-white/75">{item.description}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="rounded-card bg-white/10 p-5 ring-1 ring-inset ring-white/20 lg:mt-auto">
              <h3 className="font-display text-2xl leading-none">Horaires de contact</h3>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                {HOURS.map((line) => (
                  <li key={line} className="flex items-center gap-3">
                    <Clock size={16} aria-hidden="true" className="shrink-0 text-sky-300" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Envoyez-nous un message</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Les champs marqués d&apos;un * sont obligatoires.</p>
            <ContactForm
              onSuccess={() => {
                setIsSuccess(true)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </section>

      <section className="px-3 pb-16 sm:px-5 lg:pb-24">
        <div className="mx-auto grid max-w-[84rem] gap-5 md:grid-cols-2">
          <Reveal className="rounded-card bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-3xl leading-none sm:text-4xl">Réponse rapide</h2>
            <ul className="mt-5 flex flex-col gap-3 text-ink-soft">
              {QUICK_REPLY.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col items-start gap-4 rounded-card bg-ink p-6 text-white shadow-card sm:p-8">
            <h2 className="font-display text-3xl leading-none sm:text-4xl">Rejoignez PKBA</h2>
            <p className="text-white/80">
              Prêt à faire partie de notre communauté ? Les préinscriptions pour la saison 2026/2027 sont ouvertes !
            </p>
            <ButtonLink href="/inscription" variant="primary" className="mt-auto">
              S&apos;inscrire maintenant
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="px-3 pb-16 sm:px-5 lg:pb-24">
        <Reveal className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-5">
          <div className="flex flex-col justify-center gap-6 p-6 sm:p-10 lg:col-span-2">
            <div>
              <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Venez nous voir</h2>
              <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
                Notre local est situé à Gujan-Mestras, à seulement {CLUB.travelTime.arcachon} d&apos;Arcachon et {CLUB.travelTime.laTeste} de La Teste.
              </p>
            </div>
            <p className="flex items-start gap-3 font-semibold">
              <MapPin size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              <span>
                {CLUB.address.street}
                <br />
                {CLUB.address.postalCode} {CLUB.address.city}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href={CLUB.google.mapsUrl} target="_blank" rel="noopener noreferrer">
                Itinéraire
              </ButtonLink>
              <ButtonLink href={CLUB.google.reviewUrl} target="_blank" rel="noopener noreferrer" variant="outline">
                Laisser un avis
              </ButtonLink>
            </div>
          </div>
          <div className="h-[300px] sm:h-[400px] lg:col-span-3 lg:h-[460px]">
            <iframe
              title="Localisation PKBA - 4 Av. de L'actipôle, Gujan-Mestras"
              src={CLUB.google.embedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}
