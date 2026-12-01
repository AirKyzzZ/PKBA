'use client'

import { useState } from 'react'
import { CLUB } from '@/content/club'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { AnniversaireForm } from './anniversaire-form'
import { FeatureOrbit } from './feature-orbit'
import { FramedPhoto } from './framed-photo'
import { RequestSuccess } from './request-success'
import { StepsTrack } from './steps-track'

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'parkourBA33@gmail.com'

const FEATURES = [
  { title: 'Animations parkour', text: 'Jeux et parcours ludiques adaptés à l\'âge des enfants' },
  { title: 'Parcours adaptés', text: 'Obstacles et défis conçus pour chaque tranche d\'âge' },
  { title: 'Encadrement pro', text: 'Animé par nos coachs diplômés et expérimentés' },
  { title: 'Moment inoubliable', text: 'Un anniversaire original qui sort de l\'ordinaire' },
]

const STEPS = [
  { title: 'Contact', text: 'Remplissez le formulaire ci-dessous ou appelez-nous' },
  { title: 'Organisation', text: 'On définit ensemble la date, le format et les détails' },
  { title: 'Fête !', text: 'Votre enfant et ses amis profitent d\'un anniversaire unique' },
]

export const AnniversairesPage = () => {
  const [isSuccess, setIsSuccess] = useState(false)

  if (isSuccess) {
    return (
      <RequestSuccess title="Demande envoyée">
        Nous avons bien reçu votre demande d&apos;anniversaire parkour. Nous vous recontacterons rapidement pour organiser la fête !
      </RequestSuccess>
    )
  }

  return (
    <>
      <PageHero
        crumb="Anniversaires"
        title={
          <>
            Ta fête
            <br />
            version
            <br />
            parkour
          </>
        }
        intro="Un anniversaire sportif, encadré par nos coachs bénévoles diplômés, le samedi après-midi dans notre salle de Gujan-Mestras. À partir de 6 ans."
        actions={
          <>
            <ButtonLink href="#formulaire" variant="light">
              Faire une demande
            </ButtonLink>
            <ButtonLink href={CLUB.contact.phoneHref} variant="dark">
              {CLUB.contact.phone}
            </ButtonLink>
          </>
        }
        visual={<FramedPhoto image="/images/club/img_5064.webp" />}
      />

      <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Ce qu'on propose"
            title="Tout est prévu pour eux"
            intro="Un anniversaire parkour, c'est bien plus qu'une fête, c'est une aventure !"
          />
        </Reveal>
        <FeatureOrbit features={FEATURES} image="/images/club/traceur-detoure.webp" />
      </section>

      <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
        <Reveal>
          <SectionHeading eyebrow="Comment ça marche" title="Trois étapes, zéro prise de tête" />
        </Reveal>
        <StepsTrack steps={STEPS} />
        <div className="mt-10 flex justify-center">
          <Badge tone="primary" className="px-4 py-2 text-sm">
            À partir de 6 ans
          </Badge>
        </div>
      </section>

      <section id="formulaire" className="scroll-mt-24 px-3 pb-16 sm:px-5 lg:pb-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
          <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
              <Reveal>
                <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">On prépare la fête ensemble</h2>
              </Reveal>
              <p className="text-sm leading-relaxed text-white/85">
                Remplissez ce formulaire et nous vous recontacterons pour organiser la fête. Vous pouvez aussi nous contacter directement.
              </p>
              <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                {CLUB.contact.phone}
              </ButtonLink>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline">
                {CONTACT_EMAIL}
              </a>
            </div>
          </aside>
          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Faire une demande</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Les champs marqués d&apos;un * sont obligatoires.</p>
            <AnniversaireForm
              onSuccess={() => {
                setIsSuccess(true)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
