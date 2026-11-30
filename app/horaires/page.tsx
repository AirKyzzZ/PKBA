import type { Metadata } from 'next'
import { AgeTabs } from '@/components/horaires/age-tabs'
import { FullWeek } from '@/components/horaires/full-week'
import { HeroVisual } from '@/components/horaires/hero-visual'
import { SeasonPrices } from '@/components/horaires/season-prices'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { SEASON_LABEL, SEASON_START, WEEKLY_SCHEDULE, getCoaches } from '@/content/schedule'
import { SEASON_TARIFS } from '@/content/tarifs'
import { formatLongDate } from '@/lib/format'

export const metadata: Metadata = {
  title: "Horaires et Tarifs | PKBA - Parkour Bassin d'Arcachon",
  description:
    "Horaires d'entraînement et tarifs du club PKBA à Gujan-Mestras. Groupes loisirs dès 3 ans, groupes compétition, licence et assurance comprises.",
  keywords: "horaires parkour, tarifs PKBA, entraînement parkour, groupes loisirs, groupes compétition, inscription parkour, Bassin d'Arcachon",
  alternates: { canonical: '/horaires/' },
  openGraph: {
    title: "Horaires et Tarifs | PKBA - Parkour Bassin d'Arcachon",
    description: "Horaires d'entraînement et tarifs du club PKBA. Groupes loisirs dès 3 ans et groupes compétition.",
  },
}

const joinNames = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}` : names[0])

export default function Horaires() {
  const trainingDays = WEEKLY_SCHEDULE.filter((day) => day.slots.some((slot) => slot.category !== 'anniv'))
  const minPrice = Math.min(...SEASON_TARIFS.map((row) => row.price))
  const season = SEASON_LABEL.replace(/\s/g, '').replace('/', '-')

  return (
    <>
      <PageHero
        crumb="Horaires et tarifs"
        title={
          <>
            Horaires
            <br />
            et tarifs
          </>
        }
        intro={`Saison ${season}. Reprise des cours le ${formatLongDate(SEASON_START)}, dans notre salle de Gujan-Mestras.`}
        actions={
          <>
            <ButtonLink href="/inscription" variant="light">
              Se préinscrire
            </ButtonLink>
            <ButtonLink href="#semaine" variant="dark">
              Voir le planning
            </ButtonLink>
          </>
        }
        visual={
          <HeroVisual
            bubbles={[
              { title: 'Dès 3 ans', text: 'Tous niveaux, du débutant à la compétition', className: 'left-0 top-[18%]' },
              {
                title: `${trainingDays.length} jours sur 7`,
                text: `Du ${trainingDays[0].day.toLowerCase()} au ${trainingDays[trainingDays.length - 1].day.toLowerCase()}`,
                className: 'right-0 top-[4%]',
              },
              { title: 'Coachs diplômés', text: joinNames(getCoaches()), className: 'bottom-[10%] left-[2%]' },
              { title: `Dès ${minPrice} € / an`, text: 'Licence et assurance comprises', className: 'bottom-[24%] right-0' },
            ]}
          />
        }
      />

      <section id="creneaux" className="mx-auto max-w-[84rem] scroll-mt-28 px-4 py-16 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Trouver son créneau"
          title="Quel créneau pour mon enfant ?"
          intro="Choisissez l'âge de votre enfant : on vous montre les séances loisir ouvertes à tous."
        />
        <div className="mt-8">
          <AgeTabs />
        </div>
      </section>

      <FullWeek />
      <SeasonPrices />
    </>
  )
}
