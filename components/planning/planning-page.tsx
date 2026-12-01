'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CalendarDays, Clock, MapPin } from 'lucide-react'
import { eventTypeConfig, getUpcomingEvents, type ClubEvent, type EventType } from '@/content/events'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
const TYPE_ORDER: EventType[] = ['stage', 'competition', 'entrainement', 'sortie', 'gala', 'autre']

const asDate = (iso: string) => new Date(`${iso}T12:00:00`)
const longDate = (iso: string) => asDate(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const monthKey = (iso: string) => asDate(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
const dateRange = (event: ClubEvent) => (event.endDate ? `Du ${longDate(event.startDate)} au ${longDate(event.endDate)}` : longDate(event.startDate))

const DateBlock = ({ iso, dark }: { iso: string; dark?: boolean }) => {
  const date = asDate(iso)
  return (
    <span className={cn('flex w-16 shrink-0 flex-col items-center justify-center self-start rounded-2xl py-2.5 sm:w-24 sm:py-3', dark ? 'bg-ink text-white' : 'bg-primary text-white')}>
      <span className="font-display text-3xl leading-none sm:text-5xl">{date.getDate()}</span>
      <span className="text-xs">{MONTHS[date.getMonth()]}</span>
    </span>
  )
}

const NextEvent = ({ event }: { event: ClubEvent }) => (
  <div className="anim-rise mx-auto max-w-md rounded-panel bg-white p-5 text-ink shadow-lift sm:p-6 lg:ml-auto lg:mr-0" style={{ animationDelay: '350ms' }}>
    <p className="text-sm font-semibold text-primary">Prochain rendez-vous</p>
    <div className="mt-4 flex gap-4">
      <DateBlock iso={event.startDate} dark />
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2 className="font-display text-3xl leading-[0.95]">{event.title}</h2>
        <p className="text-sm text-ink-muted">{dateRange(event)}</p>
        <p className="text-sm text-ink-muted">{event.location}</p>
      </div>
    </div>
    {event.link && (
      <ButtonLink href={event.link} size="sm" className="mt-5">
        En savoir plus
      </ButtonLink>
    )}
  </div>
)

export const PlanningPage = () => {
  const events = useMemo(() => [...getUpcomingEvents()].sort((a, b) => a.startDate.localeCompare(b.startDate)), [])
  const today = new Date().toLocaleDateString('sv-SE')
  const next = events.find((event) => event.startDate >= today) ?? events[0]
  const types = TYPE_ORDER.filter((type) => events.some((event) => event.type === type))
  const [filter, setFilter] = useState<EventType | 'all'>('all')
  const visible = filter === 'all' ? events : events.filter((event) => event.type === filter)
  const groups = visible.reduce<{ month: string; items: ClubEvent[] }[]>((acc, event) => {
    const month = monthKey(event.startDate)
    const last = acc[acc.length - 1]
    if (last?.month === month) last.items.push(event)
    else acc.push({ month, items: [event] })
    return acc
  }, [])

  return (
    <>
      <PageHero
        crumb="Calendrier"
        title={
          <>
            Le calendrier
            <br />
            du club
          </>
        }
        intro="Stages, compétitions, entraînements et sorties : tous les rendez-vous de la saison, au même endroit."
        actions={
          <>
            <ButtonLink href="#evenements" variant="light">
              Voir les événements
            </ButtonLink>
            <ButtonLink href="/horaires" variant="dark">
              Horaires des cours
            </ButtonLink>
          </>
        }
        visual={next ? <NextEvent event={next} /> : undefined}
      />

      <section id="evenements" className="mx-auto max-w-[64rem] px-4 py-16 sm:px-8 lg:py-24">
        {types.length > 1 && (
          <div role="group" aria-label="Filtrer par type" className="flex flex-wrap gap-2">
            {[{ id: 'all' as const, label: 'Tous' }, ...types.map((type) => ({ id: type, label: eventTypeConfig[type].label }))].map((option) => {
              const active = filter === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={cn('press relative h-10 rounded-full px-4 text-sm font-semibold', active ? 'text-white' : 'bg-white text-ink shadow-card hover:bg-sky-50')}
                >
                  {active && <motion.span layoutId="planning-filter" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }} />}
                  <span className="relative">{option.label}</span>
                </button>
              )
            })}
          </div>
        )}

        {groups.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-4 rounded-panel bg-white p-10 text-center shadow-card">
            <CalendarDays size={32} aria-hidden="true" className="text-primary" />
            <p className="text-ink-soft">Aucun événement à venir pour ce type. Les prochaines dates seront annoncées ici.</p>
          </div>
        ) : (
          <div className="mt-10 flex flex-col gap-12">
            {groups.map((group) => (
              <section key={`${filter}-${group.month}`} aria-labelledby={`m-${group.month}`}>
                <h2 id={`m-${group.month}`} className="font-display text-4xl capitalize leading-none sm:text-5xl">
                  {group.month}
                </h2>
                <RevealGroup as="li" className="mt-5 flex flex-col gap-3">
                  {group.items.map((event) => (
                    <RevealItem as="li" key={event.id}>
                      <article className="flex gap-4 rounded-card bg-white p-4 shadow-card sm:gap-6 sm:p-5">
                        <DateBlock iso={event.startDate} dark={event.type !== 'stage'} />
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-primary-deep">{eventTypeConfig[event.type].label}</span>
                          </div>
                          <h3 className="text-lg font-bold leading-snug">{event.title}</h3>
                          <p className="text-pretty text-sm leading-relaxed text-ink-soft">{event.description}</p>
                          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                            <li className="flex items-center gap-1.5">
                              <CalendarDays size={14} aria-hidden="true" />
                              {dateRange(event)}
                            </li>
                            {event.time && (
                              <li className="flex items-center gap-1.5">
                                <Clock size={14} aria-hidden="true" />
                                {event.time}
                              </li>
                            )}
                            <li className="flex items-center gap-1.5">
                              <MapPin size={14} aria-hidden="true" />
                              {event.location}
                            </li>
                          </ul>
                          {event.link && (
                            <Link href={event.link} className="mt-1 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline">
                              Voir les détails
                            </Link>
                          )}
                        </div>
                      </article>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </section>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
