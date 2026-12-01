import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { TimetableDay } from '@/components/ui/timetable'
import { SCHEDULE_CATEGORIES, SELECTION_NOTE, WEEKLY_SCHEDULE } from '@/content/schedule'

export const FullWeek = () => (
  <section id="semaine" className="mx-auto max-w-[84rem] scroll-mt-28 px-4 py-16 sm:px-8 lg:py-24">
    <SectionHeading eyebrow="Planning" title="La semaine complète" intro={`Tous les créneaux du club. ${SELECTION_NOTE}`} />
    <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
      <li className="rounded-full bg-sky-100 px-3 py-1.5 text-primary-deep">{SCHEDULE_CATEGORIES.loisir.label}, {SCHEDULE_CATEGORIES.loisir.note}</li>
      <li className="rounded-full bg-concrete px-3 py-1.5 text-ink-soft">Prépa compét, compétition, anniversaires et cours privés</li>
    </ul>
    <RevealGroup className="mt-6 flex flex-col gap-3" stagger={0.05}>
      {WEEKLY_SCHEDULE.map((day) => (
        <RevealItem key={day.day}>
          <TimetableDay day={day} />
        </RevealItem>
      ))}
    </RevealGroup>
  </section>
)
