'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'

const VIDEO_ID = 'Pkow2GmHfCk'

export const VideoSection = () => {
  const [playing, setPlaying] = useState(false)
  return (
    <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
      <Reveal className="grid items-center gap-8 rounded-panel bg-white p-3 shadow-card lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:p-3 lg:pr-12">
        <div className="relative aspect-video overflow-hidden rounded-card bg-ink">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title="Reportage France 3 Nouvelle-Aquitaine sur le PKBA"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label="Lire le reportage France 3">
              <Image src="/images/club/img_4915.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.03]" />
              <span className="press absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-lift group-hover:bg-primary group-hover:text-white">
                <Play size={28} fill="currentColor" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
        <div className="flex flex-col items-start gap-4 px-3 pb-5 lg:px-0 lg:pb-0">
          <Badge tone="cream">Vu sur France 3</Badge>
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.92]">Le club à la télé</h2>
          <p className="text-pretty leading-relaxed text-ink-soft">
            France 3 Nouvelle-Aquitaine a consacré un reportage au club et à la dynamique du parkour sur le Bassin d'Arcachon.
          </p>
          <ButtonLink href="/actualites/reportage-france-3-pkba-parkour-bassin-arcachon">Lire l&apos;article</ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
