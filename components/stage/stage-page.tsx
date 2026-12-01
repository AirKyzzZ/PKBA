'use client'

import { useMemo, useState } from 'react'
import { CalendarDays, CheckCircle2 } from 'lucide-react'
import { CLUB } from '@/content/club'
import { FORMULES, STAGES, type StageConfig, type StageId } from '@/content/stages'
import { useUpcomingStageIds } from '@/lib/use-upcoming-stages'
import { formatDuration, formatHours, getHourBounds, numberWord } from '@/lib/stage-display'
import { HeroVisual } from '@/components/horaires/hero-visual'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { DayTimeline } from './day-timeline'
import { FormuleCards, type FormuleCardData } from './formule-cards'
import { StageCalendar } from './stage-calendar'
import { StageForm } from './stage-form'

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

const calendarTitle = (stage: StageConfig) => {
  const days = stage.days.length
  const weeks = new Set(stage.days.map((day) => day.weekIndex)).size
  const dayPart = `${numberWord(days)} jour${days > 1 ? 's' : ''}`
  return weeks > 1 ? `${capitalize(dayPart)}, ${numberWord(weeks)} semaines` : capitalize(dayPart)
}

const formulesFor = (stage: StageConfig): FormuleCardData[] => [
  {
    id: 'formule1',
    name: 'Journée',
    hours: formatHours(FORMULES[1].time),
    image: '/images/club/img_5124.webp',
    features: [`Licenciés ou initiés, dès ${FORMULES[1].minAge} ans`, '20 places par jour', 'Pique-nique à apporter, goûter offert'],
    price: `${FORMULES[1].pricePerDay} € / jour`,
    priceNote: stage.weekDiscount ? `${FORMULES[1].priceWeek} € la semaine complète, du lundi au vendredi` : undefined,
    stamp: { value: `${FORMULES[1].pricePerDay} €`, label: 'la journée' },
    featured: true,
  },
  {
    id: 'formule2',
    name: 'Découverte',
    hours: formatHours(FORMULES[2].time),
    image: '/images/club/img_4917.webp',
    features: [
      `Débutants non licenciés, dès ${FORMULES[2].minAge} ans`,
      `Une séance courte de ${formatDuration(FORMULES[2].time)}`,
      'Idéale pour découvrir le parkour',
    ],
    price: stage.formule2Price === null ? 'Tarif à venir' : `${stage.formule2Price} € / séance`,
    stamp: { value: formatDuration(FORMULES[2].time), label: 'pour essayer' },
  },
]

const EmptyState = () => (
  <section className="px-3 pt-28 sm:px-5 sm:pt-36">
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-sky-50 text-primary">
        <CalendarDays size={30} aria-hidden="true" />
      </span>
      <h1 className="font-display text-4xl leading-[0.9] sm:text-5xl">Aucun stage ouvert pour le moment</h1>
      <p className="text-pretty text-ink-soft">
        Le club organise des stages de parkour pendant les vacances scolaires. Les dates du prochain stage seront annoncées sur cette page et sur le calendrier
        du club.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <ButtonLink href="/inscription">Préinscription à l&apos;année</ButtonLink>
        <ButtonLink href="/planning" variant="outline">
          Voir le calendrier
        </ButtonLink>
      </div>
    </div>
  </section>
)

const SuccessState = ({ stageId, dates }: { stageId: StageId; dates: string[] }) => {
  const stage = STAGES[stageId]
  const days = stage.days.filter((day) => dates.includes(day.date)).map((day) => day.label)
  return (
    <section className="px-3 pt-28 sm:px-5 sm:pt-36">
      <div className="anim-rise mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
        <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-white">
          <CheckCircle2 size={32} aria-hidden="true" />
        </span>
        <h1 className="font-display text-4xl leading-[0.9] sm:text-6xl">Inscription envoyée</h1>
        <p className="text-pretty text-ink-soft">
          Votre inscription au {stage.fullLabel} est enregistrée. Le club vous recontacte rapidement pour confirmer les détails et le paiement.
        </p>
        <dl className="grid w-full gap-3 rounded-card bg-sky-50 p-5 text-left text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Dates du stage</dt>
            <dd className="text-ink-soft">{stage.period}</dd>
          </div>
          <div>
            <dt className="font-semibold">Vos jours</dt>
            <dd className="text-ink-soft">{days.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-semibold">Une question ?</dt>
            <dd className="text-ink-soft">
              <a href={CLUB.contact.phoneHref} className="underline-offset-2 hover:underline">
                {CLUB.contact.phone}
              </a>{' '}
              (David)
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Infos pratiques</dt>
            <dd className="text-ink-soft">Confirmation par email</dd>
          </div>
        </dl>
        <ButtonLink href="/" variant="dark">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </section>
  )
}

export const StagePage = ({ initialStageIds }: { initialStageIds: StageId[] }) => {
  const upcomingIds = useUpcomingStageIds(initialStageIds)
  const stages = useMemo(() => upcomingIds.map((id) => STAGES[id]), [upcomingIds])
  const [submitted, setSubmitted] = useState<{ stageId: StageId; dates: string[] } | null>(null)

  if (submitted) return <SuccessState stageId={submitted.stageId} dates={submitted.dates} />
  if (stages.length === 0) return <EmptyState />

  const stage = stages[0]
  const day = getHourBounds(FORMULES[1].time)
  const dayCount = stages.reduce((total, item) => total + item.days.length, 0)
  const title = stages.length > 1 ? 'Stages de parkour' : stage.badgeLabel
  const intro =
    stages.length > 1
      ? `${capitalize(numberWord(stages.length))} sessions pendant les vacances, ${stages.map((item) => item.shortLabel.toLowerCase()).join(' et ')}, dans notre salle de Gujan-Mestras. Dès ${FORMULES[2].minAge} ans.`
      : `${capitalize(numberWord(dayCount))} journées de parkour pendant les vacances, ${lowerFirst(stage.period)}, dans notre salle de Gujan-Mestras. Dès ${FORMULES[2].minAge} ans.`

  return (
    <>
      <PageHero
        crumb="Stages"
        title={title}
        intro={intro}
        actions={
          <>
            <ButtonLink href="#formulaire" variant="light">
              S&apos;inscrire au stage
            </ButtonLink>
            <ButtonLink href="#formules" variant="dark">
              Voir les formules
            </ButtonLink>
          </>
        }
        visual={
          <HeroVisual
            image="/images/club/salto-detoure.webp"
            bubbles={[
              { title: `${FORMULES[1].pricePerDay} €`, text: 'la journée, goûter offert', className: 'left-0 top-[16%]' },
              { title: `Dès ${FORMULES[2].minAge} ans`, text: 'Débutants ou initiés', className: 'right-0 top-[44%]' },
              { title: `${day.start} à ${day.end}`, text: 'Pique-nique à apporter', className: 'bottom-[8%] left-[4%]' },
            ]}
          />
        }
      />

      <section id="calendrier" className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
        {stages.map((item, index) => (
          <div key={item.id} className={index > 0 ? 'mt-14' : undefined}>
            <SectionHeading
              eyebrow={stages.length > 1 ? item.fullLabel : 'Le calendrier'}
              title={calendarTitle(item)}
              intro={`Inscription à la journée : un seul jour ou les ${numberWord(item.days.length)}, c'est vous qui choisissez.`}
            />
            <div className="mt-10">
              <StageCalendar stage={item} />
            </div>
          </div>
        ))}
      </section>

      <section id="journee" className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
        <SectionHeading eyebrow="Formule journée" title="Une journée au stage" intro={`De ${day.start} à ${day.end}, encadrée par nos coachs diplômés.`} />
        <DayTimeline
          steps={[
            { time: day.start, title: 'On arrive', text: 'Accueil des traceurs' },
            { time: 'Matin', title: 'Entraînement', text: 'Encadré par un coach diplômé', highlight: true },
            { time: 'Midi', title: 'Pique-nique', text: "Repas apporté par l'enfant" },
            { time: 'Après-midi', title: 'Entraînement', text: 'Groupes adaptés à chaque âge', highlight: true },
            { time: day.end, title: 'Goûter offert', text: 'Fin de la journée' },
          ]}
        />
      </section>

      <section id="formules" className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
        <SectionHeading eyebrow="Deux formules" title="Choisissez la vôtre" intro="La journée pour les traceurs déjà initiés, la découverte pour essayer." />
        <FormuleCards formules={formulesFor(stage)} />
      </section>

      <section id="formulaire" className="px-3 pb-16 sm:px-5 lg:pb-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
          <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
              <Reveal>
                <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Une question sur le stage ?</h2>
              </Reveal>
              <p className="text-sm leading-relaxed text-white/85">
                Appelez David, il vous répond directement. Places limitées, âge minimum {FORMULES[2].minAge} ans avec autorisation parentale.
              </p>
              <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                {CLUB.contact.phone}
              </ButtonLink>
            </div>
          </aside>
          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Inscription au stage</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Les champs marqués d&apos;un * sont obligatoires.</p>
            <StageForm
              stageIds={upcomingIds}
              onSuccess={(stageId, dates) => {
                setSubmitted({ stageId, dates })
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
