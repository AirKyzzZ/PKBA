'use client'

import Image from 'next/image'
import Link from 'next/link'
import { STAGES, FORMULES, type StageId } from '@/content/stages'
import { useUpcomingStageIds } from '@/lib/use-upcoming-stages'
import { getStageWeeks } from '@/lib/stage-display'
import { cn } from '@/lib/cn'

export const HeroStageCard = ({ initialIds, className }: { initialIds: StageId[]; className?: string }) => {
  const nextId = useUpcomingStageIds(initialIds)[0]
  if (!nextId) return null
  const stage = STAGES[nextId]
  const weeks = getStageWeeks(stage)
  const dates = weeks.map((week) => `${week.fromDay}-${week.toDay}`).join(' et ')
  return (
    <Link
      href="/stage"
      className={cn('anim-rise lift group items-center gap-4 rounded-card bg-white p-3 pr-5 shadow-card sm:max-w-sm', className)}
      style={{ animationDelay: '520ms' }}
    >
      <span className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl">
        <Image src="/images/club/img_4919.webp" alt="" fill sizes="112px" className="object-cover" />
      </span>
      <span className="flex flex-col gap-1">
        <span className="font-display text-2xl leading-none">{stage.badgeLabel}</span>
        <span className="text-xs text-ink-soft">
          {dates} {stage.monthLabel.split(' ')[0]}
        </span>
        <span className="text-xs text-ink-soft">Dès {FORMULES[2].minAge} ans, inscription à la journée</span>
        <span className="text-xs font-semibold text-primary underline underline-offset-2">S&apos;inscrire au stage</span>
      </span>
    </Link>
  )
}
