'use client'

import { useEffect, useState } from 'react'
import { Calendar, CheckCircle2, MapPin, Users } from 'lucide-react'
import { CLUB } from '@/content/club'
import { AG_DATE, AG_DATE_LABEL, AG_REPLY_BY_LABEL } from '@/lib/ag'
import { toLocalIsoDate } from '@/lib/validation'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { AgForm } from './ag-form'

const InfoCards = () => (
  <ul className="mx-auto flex max-w-md flex-col gap-3 lg:ml-auto lg:mr-0">
    <li className="anim-rise flex items-start gap-4 rounded-card bg-white p-4 text-ink shadow-lift sm:p-5" style={{ animationDelay: '350ms' }}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-white">
        <Calendar size={22} aria-hidden="true" />
      </span>
      <span>
        <span className="block font-display text-2xl leading-none">Quand</span>
        <span className="mt-1 block text-sm text-ink-soft">Vendredi 6 novembre 2026 à 19h</span>
      </span>
    </li>
    <li className="anim-rise sm:ml-6" style={{ animationDelay: '460ms' }}>
      <a
        href={CLUB.google.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="lift flex items-start gap-4 rounded-card bg-white p-4 text-ink shadow-lift sm:p-5"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-white">
          <MapPin size={22} aria-hidden="true" />
        </span>
        <span>
          <span className="block font-display text-2xl leading-none">Où</span>
          <span className="mt-1 block text-sm text-ink-soft">Au local du club, {CLUB.address.full}</span>
        </span>
      </a>
    </li>
    <li className="anim-rise flex items-start gap-4 rounded-card bg-white p-4 text-ink shadow-lift sm:ml-12 sm:p-5" style={{ animationDelay: '570ms' }}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-white">
        <Users size={22} aria-hidden="true" />
      </span>
      <span>
        <span className="block font-display text-2xl leading-none">Le quorum</span>
        <span className="mt-1 block text-sm text-ink-soft">
          L&apos;assemblée ne peut voter que si un quart des adhérents est présent ou représenté. Chaque réponse compte.
        </span>
      </span>
    </li>
  </ul>
)

const DoneState = ({ sentTo }: { sentTo: string }) => (
  <section className="px-3 pt-28 sm:px-5 sm:pt-36">
    <div className="anim-rise mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
      <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-white">
        <CheckCircle2 size={32} aria-hidden="true" />
      </span>
      <h1 className="font-display text-4xl leading-[0.9] sm:text-6xl">{sentTo ? 'Réponse envoyée !' : 'Les réponses sont closes'}</h1>
      <p className="text-pretty text-ink-soft">
        {sentTo
          ? `Merci, votre réponse est bien enregistrée. Une confirmation vient de partir à ${sentTo}.`
          : "L'assemblée générale du PKBA a eu lieu le vendredi 6 novembre 2026."}
      </p>
      <ButtonLink href="/" variant="dark">
        Retour à l&apos;accueil
      </ButtonLink>
    </div>
  </section>
)

export const AgPage = () => {
  const [sentTo, setSentTo] = useState('')
  const [isClosed, setIsClosed] = useState(false)

  useEffect(() => {
    setIsClosed(toLocalIsoDate() > AG_DATE)
  }, [])

  if (sentTo || isClosed) return <DoneState sentTo={sentTo} />

  return (
    <>
      <PageHero
        crumb="Assemblée générale"
        title={
          <>
            Assemblée
            <br />
            générale
          </>
        }
        intro={`Le ${AG_DATE_LABEL}, au local du club. Dites-nous si vous venez, ou donnez votre pouvoir, avant le ${AG_REPLY_BY_LABEL}.`}
        actions={
          <ButtonLink href="#reponse" variant="light">
            Répondre
          </ButtonLink>
        }
        visual={<InfoCards />}
      />

      <section id="reponse" className="px-3 py-16 sm:px-5 lg:py-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[24rem_1fr]">
          <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
              <Reveal>
                <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Vous ne pouvez pas venir&nbsp;? Envoyez votre pouvoir&nbsp;!</h2>
              </Reveal>
              <p className="text-sm leading-relaxed text-white/85">
                Confiez votre voix à un adhérent, ou au parent d&apos;un adhérent, qui sera présent. Chaque personne peut porter 3 pouvoirs au maximum.
              </p>
              <p className="text-sm leading-relaxed text-white/85">
                Pour un adhérent de moins de 16 ans, c&apos;est l&apos;un des parents qui répond et qui vote. À partir de 16 ans, l&apos;adhérent répond
                lui-même.
              </p>
              <div className="flex flex-wrap gap-2">
                <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                  {CLUB.contact.phone} (David)
                </ButtonLink>
                <ButtonLink href="/contact" variant="dark" size="sm">
                  Nous écrire
                </ButtonLink>
              </div>
            </div>
          </aside>
          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Votre réponse</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Une réponse par famille suffit, en indiquant tous les adhérents concernés.</p>
            <AgForm onSuccess={setSentTo} />
          </div>
        </div>
      </section>
    </>
  )
}
