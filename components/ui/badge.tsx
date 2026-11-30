import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'white' | 'cream' | 'primary' | 'dark' | 'glass'

const TONE: Record<Tone, string> = {
  white: 'bg-white text-primary',
  cream: 'bg-cream text-ink',
  primary: 'bg-primary text-white',
  dark: 'bg-ink text-white',
  glass: 'bg-white/15 text-white ring-1 ring-inset ring-white/30 backdrop-blur',
}

export const Badge = ({ tone = 'white', className, children }: { tone?: Tone; className?: string; children: ReactNode }) => (
  <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold leading-none', TONE[tone], className)}>
    {children}
  </span>
)
