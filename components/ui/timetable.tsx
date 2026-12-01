import type { ScheduleDay, ScheduleSlot } from '@/content/schedule'
import { SCHEDULE_CATEGORIES } from '@/content/schedule'
import { cn } from '@/lib/cn'

export const formatSlotTime = (time: string) => time.replace(/\s*\/\s*/, ' à ')
export const formatGroup = (group: string) => group.replace(/(\d+)\/(\d+)/, '$1-$2')

export const SlotChip = ({ slot }: { slot: ScheduleSlot }) => {
  const open = slot.category === 'loisir'
  const category = SCHEDULE_CATEGORIES[slot.category]
  return (
    <li className={cn('flex w-full flex-col sm:w-auto sm:min-w-[10.5rem] gap-0.5 rounded-xl px-3.5 py-2.5', open ? 'bg-sky-100' : 'bg-concrete')}>
      <span className={cn('text-xs font-semibold', open ? 'text-primary' : 'text-ink-soft')}>{formatSlotTime(slot.time)}</span>
      <span className="text-sm font-bold leading-tight">{formatGroup(slot.group)}</span>
      <span className="text-xs text-ink-muted">
        {slot.coach.replace('/', ' et ')}
        {category.selection && ', sur sélection'}
      </span>
    </li>
  )
}

export const TimetableDay = ({ day }: { day: ScheduleDay }) => (
  <div className="grid gap-4 rounded-card bg-white p-5 shadow-card md:grid-cols-[9rem_minmax(0,1fr)] md:items-center md:gap-6">
    <div className="flex items-baseline justify-between md:flex-col md:items-start md:gap-1">
      <h3 className="font-display text-4xl leading-none">{day.day}</h3>
      <span className="text-xs text-ink-muted">
        {day.slots.length} créneau{day.slots.length > 1 ? 'x' : ''}
      </span>
    </div>
    <ul className="flex flex-wrap gap-2">
      {day.slots.map((slot) => (
        <SlotChip key={`${day.day}-${slot.time}`} slot={slot} />
      ))}
    </ul>
  </div>
)
