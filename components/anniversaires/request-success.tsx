import type { ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'

export const RequestSuccess = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="px-3 pt-28 sm:px-5 sm:pt-36">
    <div className="anim-rise mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
      <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-white">
        <CheckCircle2 size={32} aria-hidden="true" />
      </span>
      <h1 className="font-display text-4xl leading-[0.9] sm:text-6xl">{title}</h1>
      <p className="text-pretty text-ink-soft">{children}</p>
      <ButtonLink href="/" variant="dark">
        Retour à l&apos;accueil
      </ButtonLink>
    </div>
  </section>
)
