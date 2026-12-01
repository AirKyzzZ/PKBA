import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

type OptionChipProps = {
  selected: boolean
  onClick: () => void
  children: ReactNode
  label?: string
  className?: string
}

export const SizeChip = ({ selected, onClick, children, label, className }: OptionChipProps) => (
  <button
    type="button"
    aria-pressed={selected}
    aria-label={label}
    onClick={onClick}
    className={cn(
      'press flex min-h-[3.25rem] flex-col items-center justify-center rounded-xl border-2 px-2 py-2 text-sm font-semibold leading-tight',
      selected ? 'border-primary bg-primary text-white' : 'border-ink/15 bg-white text-ink hover:border-primary hover:text-primary',
      className,
    )}
  >
    {children}
  </button>
)

export const ColorChip = ({ selected, onClick, hex, children }: Omit<OptionChipProps, 'label' | 'className'> & { hex: string }) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onClick}
    className={cn(
      'press relative flex items-center gap-3 rounded-2xl border-2 py-2.5 pl-2.5 pr-10 text-sm font-semibold',
      selected ? 'border-primary bg-sky-50' : 'border-ink/15 bg-white hover:border-primary/50',
    )}
  >
    <span aria-hidden="true" className="h-8 w-8 rounded-full ring-1 ring-inset ring-ink/20" style={{ backgroundColor: hex }} />
    {children}
    {selected && (
      <span aria-hidden="true" className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-primary text-white">
        <Check size={14} strokeWidth={3} />
      </span>
    )}
  </button>
)
