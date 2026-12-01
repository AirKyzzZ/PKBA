'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

export type TimelineStep = {
  time: string
  title: string
  text: string
  highlight?: boolean
}

const WAVE = 'M0 70 C 60 70, 80 20, 200 20 S 340 70, 400 70 S 520 20, 600 20 S 740 70, 800 70 S 940 20, 1000 20'

export const DayTimeline = ({ steps }: { steps: TimelineStep[] }) => {
  const reduce = useReducedMotion() ?? false
  return (
    <div className="relative mt-10 md:mt-14">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1000 90"
        preserveAspectRatio="none"
        className="absolute inset-x-[6%] top-[46%] hidden h-24 w-[88%] -translate-y-1/2 md:block"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={reduce ? { duration: 0 } : { duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
      >
        <path d={WAVE} fill="none" stroke="#006AFF" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.5 12" vectorEffect="non-scaling-stroke" />
      </motion.svg>
      <span aria-hidden="true" className="absolute bottom-6 left-[1.1rem] top-6 border-l-[3px] border-dotted border-primary md:hidden" />
      <RevealGroup as="li" stagger={0.1} className="relative grid gap-4 md:grid-cols-5 md:gap-5">
        {steps.map((step, index) => (
          <RevealItem as="li" key={step.time} className={cn('relative pl-11 md:pl-0', index % 2 === 1 ? 'md:pb-28' : 'md:pt-28')}>
            <span aria-hidden="true" className="absolute left-2 top-5 h-5 w-5 rounded-full border-[3px] border-primary bg-white md:hidden" />
            <div className={cn('rounded-card p-4 shadow-card sm:p-5', step.highlight ? 'bg-primary text-white' : 'bg-white text-ink')}>
              <p className={cn('font-display text-3xl leading-none', step.highlight ? 'text-white' : 'text-primary')}>{step.time}</p>
              <p className="mt-2 text-sm font-bold">{step.title}</p>
              <p className={cn('mt-0.5 text-xs leading-snug', step.highlight ? 'text-white/80' : 'text-ink-muted')}>{step.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  )
}
