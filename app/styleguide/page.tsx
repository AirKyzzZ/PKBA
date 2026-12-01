import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button, ButtonLink } from '@/components/ui/button'
import { EventCard } from '@/components/ui/event-card'
import { Checkbox, Field, Input, Select, Textarea } from '@/components/ui/field'
import { GroupCard } from '@/components/ui/group-card'
import { PriceCard } from '@/components/ui/price-card'
import { SectionHeading } from '@/components/ui/section-heading'
import { StatTile } from '@/components/ui/stat-tile'
import { TimetableDay } from '@/components/ui/timetable'
import { getUpcomingEvents } from '@/content/events'
import { WEEKLY_SCHEDULE } from '@/content/schedule'
import { SEASON_TARIFS } from '@/content/tarifs'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Styleguide PKBA',
  robots: { index: false, follow: false },
}

const BACKGROUNDS = [
  { id: 'A', name: 'Ciel', className: 'page-sky', note: 'Le fond du Figma: dégradé bleu clair et nuages flous.' },
  { id: 'B', name: 'Béton de salle', className: 'page-concrete', note: 'Gris froid avec grain et une trame bleue très légère, comme un sol de salle.' },
  { id: 'C', name: 'Brume bleue', className: 'page-mist', note: 'Blanc bleuté avec deux halos bleus fixes, plus calme que le ciel.' },
  { id: 'D', name: 'Papier affiche', className: 'page-paper', note: 'Le crème des affiches avec du grain, pour lier site et Instagram.' },
]

const Section = ({ title, children, className }: { title: string; children: ReactNode; className?: string }) => (
  <section className={cn('mx-auto max-w-[84rem] px-4 py-14 sm:px-8', className)}>
    <h2 className="mb-8 border-b border-ink/10 pb-3 text-sm font-bold text-ink-muted">{title}</h2>
    {children}
  </section>
)

const tarif = (index: number) => SEASON_TARIFS[index]

export default function StyleguidePage() {
  const events = getUpcomingEvents(2)
  return (
    <div className="bg-white pt-28">
      <Section title="Fonds de page, à choisir">
        <div className="flex flex-col gap-6">
          {BACKGROUNDS.map((bg) => (
            <div key={bg.id} className={cn('overflow-hidden rounded-panel p-5 sm:p-10', bg.className)}>
              <p className="mb-6 text-sm font-semibold text-ink-soft">
                {bg.id}. {bg.name}, {bg.note}
              </p>
              <SectionHeading
                eyebrow="Saison 2026-2027"
                title="Ce que coûte une saison"
                intro="Un tarif à l'année, de septembre à juin. Licence FFGym, assurance et cotisations comprises."
              />
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <PriceCard label="Loisirs petits" ages="3-5 ans" price={tarif(0).price} features={[tarif(0).duration, 'Le mercredi matin']} href="/inscription" />
                <PriceCard label="Loisirs enfants" ages="6-8 ans" price={tarif(1).price} features={[tarif(1).duration, 'Mercredi ou vendredi']} href="/inscription" featured />
                <div className="flex flex-col gap-4">
                  <TimetableDay day={WEEKLY_SCHEDULE[4]} />
                  <p className="text-sm leading-relaxed text-ink-soft">
                    Texte courant posé directement sur le fond, pour juger la lisibilité sans carte blanche derrière.
                  </p>
                  <ButtonLink href="/horaires" variant="dark" className="self-start">
                    Voir le planning
                  </ButtonLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Couleurs">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {[
            ['primary', 'bg-primary', '#006AFF'],
            ['primary-deep', 'bg-primary-deep', '#0047B3'],
            ['primary-night', 'bg-primary-night', '#00245C'],
            ['ink', 'bg-ink', '#0A0A0A'],
            ['sky-100', 'bg-sky-100', '#DBEBFF'],
            ['sky-50', 'bg-sky-50', '#F2F7FF'],
            ['cream', 'bg-cream', '#F4F2E7'],
            ['concrete', 'bg-concrete', '#ECEFF2'],
          ].map(([name, swatch, hex]) => (
            <li key={name} className="flex flex-col gap-2">
              <span className={cn('h-20 rounded-2xl ring-1 ring-inset ring-ink/10', swatch)} />
              <span className="text-sm font-semibold">{name}</span>
              <span className="text-xs text-ink-muted">{hex}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typographie">
        <div className="flex flex-col gap-6">
          <p className="font-display text-[clamp(4.5rem,16vw,13rem)] leading-[0.82]">Parkour</p>
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.88]">Horaires et tarifs</h1>
          <h2 className="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[0.92]">Un groupe pour chaque âge</h2>
          <h3 className="font-display text-3xl leading-none">Loisirs enfants</h3>
          <p className="max-w-prose text-lg leading-relaxed text-ink-soft">
            Montserrat, texte d&apos;introduction. Dans notre salle de Gujan-Mestras, des coachs bénévoles et diplômés apprennent aux enfants, ados et adultes à courir, sauter et grimper en toute sécurité.
          </p>
          <p className="max-w-prose text-base leading-relaxed">Montserrat, texte courant en 16 px, interligne 1,6.</p>
          <p className="text-sm text-ink-muted">Montserrat, mention en 14 px.</p>
        </div>
      </Section>

      <Section title="Boutons et badges">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/inscription">Se préinscrire</ButtonLink>
            <ButtonLink href="/horaires" variant="dark">Horaires et tarifs</ButtonLink>
            <ButtonLink href="/stage" variant="outline">S&apos;inscrire au stage</ButtonLink>
            <Button arrow={false}>Sans flèche</Button>
            <Button disabled>Désactivé</Button>
            <ButtonLink href="/contact" size="sm">Petit</ButtonLink>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-card bg-primary p-5">
            <ButtonLink href="/inscription" variant="light">Se préinscrire</ButtonLink>
            <ButtonLink href="/horaires" variant="dark">Voir le planning</ButtonLink>
            <Badge tone="glass">Vacances de Noël, inscriptions ouvertes</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Le club</Badge>
            <Badge tone="cream">Saison 2026-2027</Badge>
            <Badge tone="primary">Nov. 2026</Badge>
            <Badge tone="dark">Complet</Badge>
          </div>
        </div>
      </Section>

      <Section title="Cartes" className="bg-sky-50">
        <div className="grid gap-4 sm:grid-cols-3 lg:max-w-xl">
          <StatTile value={105} label="adhérents" />
          <StatTile value={3} label="coachs diplômés" />
          <StatTile value={18} suffix=" h" label="par semaine" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GroupCard image="/images/club/img_4917.webp" ages="3-5 ans" title="Petits traceurs" text="Éveil, équilibre et premières roulades, en jouant." href="/horaires" />
          <GroupCard image="/images/club/img_4912.webp" ages="6-8 ans" title="Loisirs enfants" text="Sauts, passements et coordination, 1 h par semaine." href="/horaires" />
          <GroupCard image="/images/club/img_5065.webp" ages="8 ans et +" title="Loisirs" text="Barres, murs et blocs, pour progresser à son rythme." href="/horaires" />
          <GroupCard image="/images/club/img_5078.webp" ages="Sélection" title="Compétition" text="2 à 3 séances par semaine, jusqu'au championnat de France." href="/horaires" />
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3">
          <TimetableDay day={WEEKLY_SCHEDULE[0]} />
          <TimetableDay day={WEEKLY_SCHEDULE[2]} />
        </div>
      </Section>

      <Section title="Formulaire">
        <form className="grid max-w-3xl gap-5 rounded-panel bg-white p-6 shadow-card sm:grid-cols-2 sm:p-8">
          <Field id="sg-first" label="Prénom" required>
            <Input id="sg-first" name="firstName" autoComplete="given-name" placeholder="Prénom de l'enfant" />
          </Field>
          <Field id="sg-last" label="Nom" required>
            <Input id="sg-last" name="lastName" autoComplete="family-name" />
          </Field>
          <Field id="sg-group" label="Groupe souhaité" required>
            <Select id="sg-group" name="group" defaultValue="">
              <option value="" disabled>Choisir</option>
              <option>Loisir 3-5 ans</option>
            </Select>
          </Field>
          <Field id="sg-email" label="Email" required error="Indiquez un email valide, par exemple vous@exemple.fr">
            <Input id="sg-email" name="email" type="email" autoComplete="email" aria-invalid="true" aria-describedby="sg-email-error" defaultValue="vous@" />
          </Field>
          <Field id="sg-msg" label="Message" hint="1000 caractères maximum" className="sm:col-span-2">
            <Textarea id="sg-msg" name="message" aria-describedby="sg-msg-hint" />
          </Field>
          <Checkbox id="sg-consent" label="J'accepte que le club me recontacte au sujet de cette préinscription." className="sm:col-span-2" />
          <Button type="submit" className="self-start">Envoyer la préinscription</Button>
        </form>
      </Section>
    </div>
  )
}
