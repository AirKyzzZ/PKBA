import { PriceCard } from '@/components/ui/price-card'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { INCLUDED_FEES, INCLUDED_FEES_TOTAL, SEASON_TARIFS, TARIFS_DISCLAIMER, TARIFS_PROVISIONAL, TARIFS_SEASON } from '@/content/tarifs'
import { formatEuro } from '@/lib/format'

const LOISIRS = [
  { label: 'Loisirs petits', ages: '3-5 ans', extra: 'Le mercredi matin' },
  { label: 'Loisirs enfants', ages: '6-8 ans', extra: 'Mercredi ou vendredi', featured: true },
  { label: 'Loisirs', ages: '8 ans et +', extra: 'Lundi ou mercredi' },
]

export const SeasonPrices = () => {
  const competition = SEASON_TARIFS.slice(LOISIRS.length)
  return (
    <section id="tarifs" className="mx-auto max-w-[84rem] scroll-mt-28 px-4 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow={`Tarifs ${TARIFS_SEASON.replace(/\s/g, '')}`}
        title="Ce que coûte une saison"
        intro="Un tarif à l'année, de septembre à juin. Licence FFGym, assurance et cotisations comprises."
      />
      {TARIFS_PROVISIONAL && <p className="mt-4 text-sm font-semibold text-primary">{TARIFS_DISCLAIMER}</p>}
      <RevealGroup className="mt-10 grid gap-4 md:grid-cols-3" stagger={0.08}>
        {LOISIRS.map((group, index) => (
          <RevealItem key={group.label} className="flex">
            <PriceCard
              label={group.label}
              ages={group.ages}
              price={SEASON_TARIFS[index].price}
              features={[SEASON_TARIFS[index].duration.replace(' / ', ' par '), group.extra]}
              href="/inscription"
              featured={group.featured}
            />
          </RevealItem>
        ))}
      </RevealGroup>
      <Reveal>
        <div className="mt-4 grid gap-5 rounded-card bg-ink p-6 text-white md:grid-cols-[14rem_repeat(3,minmax(0,1fr))] md:items-center md:gap-0 md:px-7">
          <div>
            <p className="font-bold">Groupes compétition</p>
            <p className="text-sm text-white/65">Sur sélection des coachs</p>
          </div>
          {competition.map((row) => (
            <div key={row.group} className="border-white/15 md:border-l md:pl-6">
              <p className="font-display text-4xl normal-case leading-none">{row.price}&nbsp;€</p>
              <p className="mt-1 text-xs text-white/65">
                {row.group}, {row.duration.replace(' / ', ' par ').replace(/ x /g, ' × ')}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <details className="group mt-4 rounded-card bg-white p-5 shadow-card sm:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            Ce qui est compris dans chaque tarif
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-sky-100 text-primary-deep transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {INCLUDED_FEES.map((fee) => (
              <li key={fee.item} className="flex justify-between rounded-xl bg-sky-50 px-4 py-2.5 text-sm">
                <span>{fee.item}</span>
                <span className="font-semibold text-primary">{formatEuro(fee.price)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">
            Total des frais inclus : <span className="font-semibold text-primary">{formatEuro(INCLUDED_FEES_TOTAL)}</span>
          </p>
        </details>
      </Reveal>
    </section>
  )
}
