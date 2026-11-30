import Link from 'next/link'
import type { ClubEvent } from '@/content/events'
import { eventTypeConfig } from '@/content/events'

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

const parts = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`)
  return { day: d.getDate(), month: MONTHS[d.getMonth()] }
}

export const EventCard = ({ event }: { event: ClubEvent }) => {
  const start = parts(event.startDate)
  const end = event.endDate ? parts(event.endDate) : null
  const body = (
    <>
      <div className="flex w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-ink py-3 text-white">
        <span className="font-display text-4xl leading-none">{start.day}</span>
        <span className="text-xs">{start.month}</span>
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="self-start rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-primary">
          {eventTypeConfig[event.type].label}
        </span>
        <h3 className="text-base font-bold leading-snug">{event.title}</h3>
        <p className="text-xs text-ink-muted">
          {end ? `Jusqu'au ${end.day} ${end.month}, ` : ''}
          {event.time ? `${event.time}, ` : ''}
          {event.location}
        </p>
      </div>
    </>
  )
  const classes = 'flex gap-4 rounded-card bg-white p-4 shadow-card transition-shadow hover:shadow-lift'
  return event.link ? (
    <Link href={event.link} className={classes}>
      {body}
    </Link>
  ) : (
    <article className={classes}>{body}</article>
  )
}
