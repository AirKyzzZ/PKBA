'use client'

import { useState } from 'react'
import { Briefcase, Building2, Heart, Shield, Sparkles, Users } from 'lucide-react'
import { CLUB } from '@/content/club'
import { FramedPhoto } from '@/components/anniversaires/framed-photo'
import { RequestSuccess } from '@/components/anniversaires/request-success'
import { StepsTrack } from '@/components/anniversaires/steps-track'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { PriceCard } from '@/components/ui/price-card'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { PrivatisationForm } from './privatisation-form'
import { TileCard, type Tile } from './tile-card'

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'parkourBA33@gmail.com'

const INCLUDED: Tile[] = [
  { icon: Building2, title: 'Salle privée 2h', text: 'Toute la salle PKBA pour vous et votre groupe' },
  { icon: Shield, title: 'Coach pro', text: 'Animation par un coach diplômé du club' },
  { icon: Sparkles, title: 'Matériel inclus', text: 'Modules, parcours et équipements de sécurité' },
  { icon: Users, title: 'Jusqu\'à 20 personnes', text: 'Idéal pour groupes, entreprises et évènements' },
]

const USE_CASES: Tile[] = [
  { icon: Briefcase, title: 'Séminaires d\'entreprise', text: 'Cohésion d\'équipe et team building original autour du parkour.' },
  { icon: Heart, title: 'EVG / EVJF', text: 'Une activité qui change pour un enterrement de vie originale et fun.' },
  { icon: Users, title: 'Groupes d\'amis et familles', text: 'Adultes, ados ou enfants : tout le monde y trouve son compte.' },
]

const STEPS = [
  { title: 'Demande', text: `Remplissez le formulaire ou appelez-nous au ${CLUB.contact.phone}` },
  { title: 'Confirmation', text: 'On valide ensemble la date, le format et les détails' },
  { title: 'Le jour J', text: 'Vous arrivez, on s\'occupe du reste pendant 2h' },
]

export const PrivatisationPage = () => {
  const [isSuccess, setIsSuccess] = useState(false)

  if (isSuccess) {
    return (
      <RequestSuccess title="Demande envoyée">
        Merci pour votre demande de privatisation. Nous revenons vers vous sous 24-48h pour confirmer la date et les détails.
      </RequestSuccess>
    )
  }

  return (
    <>
      <PageHero
        crumb="Privatisation"
        title={
          <>
            Privatisez
            <br />
            la salle
          </>
        }
        intro="Réservez la salle PKBA le samedi ou le dimanche après-midi pour votre évènement. Coach inclus, matériel complet, ambiance unique."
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
        visual={
          <FramedPhoto
            image="/images/club/img_4970.webp"
            bubbles={[
              { title: '20 €', text: 'par personne', className: 'left-0 top-[8%]' },
              { title: '2h', text: 'Session privée', className: 'right-0 top-[46%]' },
              { title: '20 pers.', text: 'au maximum', className: 'bottom-0 left-[8%]' },
            ]}
          />
        }
      />

      <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow="La formule" title="Ce qui est inclus" intro="Une formule clé-en-main pensée pour les groupes." />
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,24rem)_1fr]">
          <Reveal className="flex">
            <PriceCard
              featured
              label="Privatisation"
              ages="2h, jusqu'à 20 pers."
              price={20}
              unit="/ personne"
              features={['Toute la salle pour votre groupe', 'Coach diplômé du club', 'Matériel complet inclus']}
              href="#formulaire"
              cta="Faire une demande"
            />
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {INCLUDED.map((tile) => (
              <RevealItem key={tile.title}>
                <TileCard tile={tile} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
        <Reveal>
          <SectionHeading eyebrow="Pour qui ?" title="On s'adapte à votre groupe" intro="Que vous soyez en groupe d'amis, en entreprise ou en famille, on s'adapte." />
        </Reveal>
        <RevealGroup className="mt-10 grid gap-4 md:grid-cols-3">
          {USE_CASES.map((tile) => (
            <RevealItem key={tile.title}>
              <TileCard tile={tile} tone="cream" />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
        <Reveal>
          <SectionHeading eyebrow="Comment ça marche" title="Trois étapes, et c'est calé" />
        </Reveal>
        <StepsTrack steps={STEPS} />
      </section>

      <section id="formulaire" className="scroll-mt-24 px-3 pb-16 sm:px-5 lg:pb-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
          <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
              <Reveal>
                <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Une question ?</h2>
              </Reveal>
              <p className="text-sm leading-relaxed text-white/85">
                Remplissez ce formulaire, on revient vers vous sous 24-48h. Privatisations possibles le samedi ou dimanche après-midi.
              </p>
              <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                {CLUB.contact.phone}
              </ButtonLink>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline">
                Nous écrire
              </a>
              <p className="text-xs leading-relaxed text-white/70">Salle située au {CLUB.address.full}.</p>
            </div>
          </aside>
          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Demande de privatisation</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Les champs marqués d&apos;un * sont obligatoires.</p>
            <PrivatisationForm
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
