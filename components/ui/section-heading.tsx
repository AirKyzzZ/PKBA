import type { ReactNode } from 'react'
import { Badge } from './badge'
import { cn } from '@/lib/cn'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'split' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}

export const SectionHeading = ({ eyebrow, title, intro, align = 'split', as: Tag = 'h2', className }: SectionHeadingProps) => {
  if (align === 'center') {
    return (
      <div className={cn('mx-auto flex max-w-2xl flex-col items-center gap-4 text-center', className)}>
        {eyebrow && <Badge>{eyebrow}</Badge>}
        <Tag className="font-display text-balance text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[0.92]">{title}</Tag>
        {intro && <p className="text-pretty text-base leading-relaxed text-ink-soft">{intro}</p>}
      </div>
    )
  }
  return (
    <div className={cn('grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:gap-12', className)}>
      <div className="flex flex-col items-start gap-4">
        {eyebrow && <Badge>{eyebrow}</Badge>}
        <Tag className="font-display text-balance text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[0.92]">{title}</Tag>
      </div>
      {intro && <p className="text-pretty text-base leading-relaxed text-ink-soft md:pb-1">{intro}</p>}
    </div>
  )
}
