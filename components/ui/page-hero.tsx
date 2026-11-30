import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type PageHeroProps = {
  crumb: string
  title: ReactNode
  intro: ReactNode
  actions?: ReactNode
  visual?: ReactNode
  className?: string
}

export const PageHero = ({ crumb, title, intro, actions, visual, className }: PageHeroProps) => (
  <section className="px-3 pt-3 sm:px-5 sm:pt-5">
    <div
      className={cn(
        'relative isolate mx-auto grid max-w-[88rem] overflow-hidden rounded-panel bg-gradient-to-br from-primary via-primary to-primary-night px-5 pb-8 pt-28 text-white sm:px-12 sm:pb-14 sm:pt-36 lg:min-h-[38rem] lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-8',
        className,
      )}
    >
      <div className="relative z-10 flex flex-col items-start gap-5">
        <nav aria-label="Fil d'Ariane" className="anim-fade text-xs text-white/75">
          <Link href="/" className="hover:text-white">
            Accueil
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="anim-word font-display text-[clamp(3.25rem,9vw,7rem)] leading-[0.85]">{title}</h1>
        <p className="anim-rise max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg" style={{ animationDelay: '200ms' }}>
          {intro}
        </p>
        {actions && (
          <div className="anim-rise flex flex-wrap gap-2" style={{ animationDelay: '300ms' }}>
            {actions}
          </div>
        )}
      </div>
      {visual && <div className="relative mt-10 lg:mt-0">{visual}</div>}
    </div>
  </section>
)
