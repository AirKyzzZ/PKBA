'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { CLUB_HISTORY, CLUB_MEMBERS } from '@/content/club'
import { cn } from '@/lib/cn'

const PATH = 'M50 0 Q66 62.5 50 125 Q34 250 50 375 Q66 500 50 625 Q34 750 50 875 Q58 937 50 1000'

export const HistorySection = () => {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="histoire" className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Notre histoire"
        title="Un jeune club qui grandit vite"
        intro={`Né en septembre 2025, PKBA est passé de quelques traceurs à ${CLUB_MEMBERS} adhérents, avec sa propre salle et des podiums nationaux.`}
      />
      <ol ref={ref} className="relative mt-12 grid gap-6 md:auto-rows-fr md:gap-0">
        <svg aria-hidden="true" viewBox="0 0 100 1000" preserveAspectRatio="none" className="absolute inset-y-0 left-1/2 hidden h-full w-40 -translate-x-1/2 md:block">
          <path d={PATH} fill="none" stroke="white" strokeWidth="18" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <motion.path
            d={PATH}
            fill="none"
            stroke="#006AFF"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
        </svg>
        <span aria-hidden="true" className="absolute bottom-4 left-[1.375rem] top-4 w-1 rounded-full bg-white md:hidden" />
        {CLUB_HISTORY.map((step, index) => {
          const right = index % 2 === 1
          return (
            <li key={step.title} className="relative grid items-center pl-14 md:grid-cols-2 md:py-6 md:pl-0">
              <span
                className={cn(
                  'absolute left-0 top-6 z-10 grid h-12 w-12 place-items-center rounded-full border-[3px] border-primary bg-white font-display text-2xl normal-case text-primary md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2',
                  index === CLUB_HISTORY.length - 1 && 'bg-primary text-white',
                )}
              >
                {index + 1}
              </span>
              <Reveal className={cn(right ? 'md:col-start-2 md:pl-20' : 'md:pr-20')}>
                <Link href={step.href ?? '#histoire'} className="lift flex gap-4 rounded-card bg-white p-3 pr-5 shadow-card">
                  <span className="relative aspect-square w-24 shrink-0 self-start overflow-hidden rounded-2xl sm:w-36">
                    <Image src={step.image} alt="" fill sizes="144px" className="object-cover" />
                  </span>
                  <span className="flex flex-col items-start gap-1.5 py-1">
                    <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', index === CLUB_HISTORY.length - 1 ? 'bg-primary text-white' : 'bg-cream text-primary')}>
                      {step.date}
                    </span>
                    <span className="font-display text-2xl leading-none sm:text-3xl">{step.title}</span>
                    <span className="text-sm leading-snug text-ink-soft">{step.text}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
