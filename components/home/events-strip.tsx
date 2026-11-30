'use client'

import { useEffect, useState } from 'react'
import { EventCard } from '@/components/ui/event-card'
import { ButtonLink } from '@/components/ui/button'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { getUpcomingEvents, type ClubEvent } from '@/content/events'

export const EventsStrip = ({ initial }: { initial: ClubEvent[] }) => {
  const [events, setEvents] = useState(initial)
  useEffect(() => setEvents(getUpcomingEvents(3)), [])
  if (events.length === 0) return null
  return (
    <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-20">
      <SectionHeading eyebrow="À venir" title="Les prochains rendez-vous" intro="Stages, compétitions et événements du club. Tout le calendrier est sur la page planning." />
      <RevealGroup className="mt-10 grid gap-4 lg:grid-cols-3" stagger={0.08}>
        {events.map((event) => (
          <RevealItem key={event.id}>
            <EventCard event={event} />
          </RevealItem>
        ))}
      </RevealGroup>
      <ButtonLink href="/planning" variant="outline" className="mt-6">
        Voir le planning
      </ButtonLink>
    </section>
  )
}
