'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'
import { FORMULES, STAGES, type StageId } from '@/content/stages'
import { useUpcomingStageIds } from '@/lib/use-upcoming-stages'
import { getStageFormulesSummary, getStageWeeks } from '@/lib/stage-display'

export const StageBanner = ({ initialIds }: { initialIds: StageId[] }) => {
  const nextId = useUpcomingStageIds(initialIds)[0]
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? ['translateY(8%) rotate(-14deg)', 'translateY(8%) rotate(-14deg)'] : ['translateY(8%) rotate(-14deg)', 'translateY(-8%) rotate(10deg)'])

  if (!nextId) return null
  const stage = STAGES[nextId]
  const weeks = getStageWeeks(stage)

  return (
    <section className="mx-auto max-w-[84rem] px-4 pb-16 pt-24 sm:px-8 lg:pb-24">
      <Reveal>
        <div ref={ref} className="relative grid rounded-panel bg-gradient-to-br from-primary to-primary-deep p-6 text-white sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative z-10 flex flex-col items-start gap-5">
            <Badge>Inscriptions ouvertes</Badge>
            <h2 className="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[0.88]">{stage.badgeLabel}</h2>
            <ul className="flex flex-wrap gap-2">
              {weeks.map((week) => (
                <li key={week.index} className="rounded-2xl bg-white/10 px-4 py-2.5 ring-1 ring-inset ring-white/25">
                  <span className="block font-display text-3xl normal-case leading-none">
                    {week.fromDay === week.toDay ? week.fromDay : `${week.fromDay} → ${week.toDay}`} {week.month}
                  </span>
                  <span className="text-xs text-white/80">{week.label}</span>
                </li>
              ))}
            </ul>
            <p className="max-w-lg text-sm text-white/85">{getStageFormulesSummary(stage)}</p>
            <ButtonLink href="/stage" variant="light">
              S&apos;inscrire au stage
            </ButtonLink>
          </div>
          <div className="pointer-events-none relative mt-6 h-64 lg:mt-0 lg:h-auto">
            <motion.div style={{ transform: rotate }} className="absolute -top-4 right-0 h-[130%] w-full lg:-top-24 lg:h-[150%]">
              <Image src="/images/club/salto-detoure.webp" alt="" fill sizes="(min-width: 1024px) 35vw, 80vw" className="object-contain object-right-top" />
            </motion.div>
            <span className="absolute bottom-0 right-2 rotate-6 rounded-2xl bg-white px-4 py-3 text-center text-primary shadow-lift lg:bottom-2 lg:right-4">
              <span className="block font-display text-4xl normal-case leading-none">{FORMULES[1].pricePerDay} €</span>
              <span className="text-xs text-ink">la journée</span>
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
