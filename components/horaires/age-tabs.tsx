'use client'

import Image from 'next/image'
import * as Tabs from '@radix-ui/react-tabs'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { formatSlotTime } from '@/components/ui/timetable'
import { AGE_GROUPS, getAgeGroupSlots, getAgeGroupTarif, isAgeGroupId, type AgeGroupId } from '@/content/age-groups'

const EASE_OUT = [0.23, 1, 0.32, 1] as const

export const AgeTabs = () => {
  const [active, setActive] = useState<AgeGroupId>('6-8')

  useEffect(() => {
    const age = new URLSearchParams(window.location.search).get('age')
    if (isAgeGroupId(age)) setActive(age)
  }, [])

  return (
    <Tabs.Root value={active} onValueChange={(value) => isAgeGroupId(value) && setActive(value)}>
      <Tabs.List aria-label="Âge de l'enfant" className="grid grid-cols-2 gap-2 pb-2 sm:flex">
        {AGE_GROUPS.map((group) => (
          <Tabs.Trigger
            key={group.id}
            value={group.id}
            className="press relative shrink-0 rounded-full bg-white px-6 py-3 font-display text-2xl leading-none text-ink shadow-card data-[state=active]:text-white sm:px-8"
          >
            {active === group.id && (
              <motion.span
                layoutId="age-tab"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
              />
            )}
            <span className="relative">{group.tab}</span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {AGE_GROUPS.map((group) => {
        const slots = getAgeGroupSlots(group)
        const tarif = getAgeGroupTarif(group)
        return (
          <Tabs.Content key={group.id} value={group.id} className="mt-4 focus-visible:outline-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={group.id}
                initial={{ opacity: 0, transform: 'translateY(12px)' }}
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="grid gap-6 rounded-panel bg-white p-3 shadow-card ring-2 ring-primary/80 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-8 md:pr-8"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-card md:aspect-auto md:min-h-[17rem]">
                  <Image src={group.image} alt="" fill sizes="(min-width: 768px) 22rem, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-4 px-2 pb-3 md:px-0 md:py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-4xl leading-none">{group.title}</h3>
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-display text-5xl leading-none text-primary">{tarif.price}&nbsp;€</span>
                      <span className="text-sm text-ink-muted">/ an</span>
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {tarif.duration.replace(' / ', ' par ')}. {group.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {slots.map((slot) => (
                      <li key={`${slot.day}-${slot.time}`} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 rounded-2xl bg-cream px-4 py-3 sm:grid-cols-[8rem_1fr]">
                        <span className="font-display text-2xl leading-none">{slot.day}</span>
                        <span className="text-sm font-semibold">
                          {formatSlotTime(slot.time)} <span className="font-normal text-ink-soft">avec {slot.coach.replace('/', ' et ')}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={`/inscription/?groupe=${encodeURIComponent(group.preinscriptionValue)}`} className="mt-1 self-start">
                    Se préinscrire dans ce groupe
                  </ButtonLink>
                </div>
              </motion.div>
            </AnimatePresence>
          </Tabs.Content>
        )
      })}
    </Tabs.Root>
  )
}
