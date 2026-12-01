import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PriceCard } from '@/components/ui/price-card'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { SEASON_TARIFS, TARIFS_SEASON } from '@/content/tarifs'

const LOISIRS = [
  { label: 'Petits traceurs', ages: '3-5 ans', features: ["Éveil et jeux d'équilibre", 'Le mercredi matin'] },
  { label: 'Loisirs enfants', ages: '6-8 ans', features: ['Sauts et roulades', 'Mercredi ou vendredi'], featured: true },
  { label: 'Loisirs', ages: '8 ans et +', features: ['Barres, murs et blocs', 'Du débutant au confirmé'] },
]

export const TarifsSection = () => {
  const competition = SEASON_TARIFS.slice(LOISIRS.length)
  const prices = competition.map((row) => row.price)
  return (
    <section id="tarifs" className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
      <div className="rounded-panel bg-white p-5 shadow-card sm:p-10">
        <SectionHeading
          eyebrow={`Saison ${TARIFS_SEASON.replace(/\s/g, '')}`}
          title="Nos tarifs à l'année"
          intro="Licence FFGym, assurance et cotisations comprises. La première séance est offerte."
        />
        <RevealGroup className="mt-10 grid gap-4 md:grid-cols-3" stagger={0.08}>
          {LOISIRS.map((group, index) => (
            <RevealItem key={group.label} className="flex">
              <PriceCard
                label={group.label}
                ages={group.ages}
                price={SEASON_TARIFS[index].price}
                features={[SEASON_TARIFS[index].duration.replace(' / ', ' par '), ...group.features]}
                href="/inscription"
                featured={group.featured}
                tone="cream"
              />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <Link
            href="/horaires/#tarifs"
            className="lift group mt-4 flex flex-col gap-3 rounded-card bg-ink p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7"
          >
            <span>
              <span className="block font-bold">Groupes compétition</span>
              <span className="text-sm text-white/70">{competition.map((row) => row.group).join(', ')}, sur sélection des coachs.</span>
            </span>
            <span className="flex items-center gap-3 font-display text-4xl normal-case leading-none">
              {Math.min(...prices)} à {Math.max(...prices)} € / an
              <ArrowUpRight size={22} aria-hidden="true" className="transition-transform duration-200 group-hover:rotate-45" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
