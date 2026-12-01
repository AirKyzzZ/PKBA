import type { StageConfig } from '@/content/stages'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

const DAY_SHORT = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
const MONTH_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

export const StageCalendar = ({ stage }: { stage: StageConfig }) => {
  const weekOrder = Array.from(new Set(stage.days.map((day) => day.weekIndex)))
  return (
    <RevealGroup className={cn('grid grid-cols-3 gap-2.5 sm:gap-4', stage.days.length > 6 ? 'md:grid-cols-5' : 'md:grid-cols-6')}>
      {stage.days.map((day) => {
        const date = new Date(`${day.date}T12:00:00Z`)
        const week = weekOrder.indexOf(day.weekIndex)
        const dark = week % 2 === 1
        return (
          <RevealItem
            key={day.date}
            className={cn(
              'flex flex-col items-center rounded-card px-2 py-4 text-center shadow-card sm:py-5',
              dark ? 'bg-ink text-white' : 'bg-white text-ink',
            )}
          >
            <span className={cn('text-xs font-bold sm:text-sm', dark ? 'text-sky-300' : 'text-primary')}>{DAY_SHORT[date.getUTCDay()]}</span>
            <span className="font-display text-[clamp(2.75rem,7vw,4.5rem)] leading-[0.9]">{date.getUTCDate()}</span>
            <span className={cn('text-xs', dark ? 'text-white/70' : 'text-ink-muted')}>{MONTH_SHORT[date.getUTCMonth()]}</span>
            <span className={cn('mt-3 text-[11px] font-semibold sm:text-xs', dark ? 'text-white/80' : 'text-ink-soft')}>Semaine {week + 1}</span>
          </RevealItem>
        )
      })}
    </RevealGroup>
  )
}
