import Image from 'next/image'
import { ButtonLink } from '@/components/ui/button'
import type { StageId } from '@/content/stages'
import { HeroStageCard } from './hero-stage-card'

export const HomeHero = ({ stageIds }: { stageIds: StageId[] }) => (
  <section className="px-3 pt-3 sm:px-5 sm:pt-5">
    <div className="relative isolate mx-auto flex min-h-[44rem] max-w-[88rem] flex-col justify-end overflow-hidden rounded-panel bg-primary-night px-4 pb-4 pt-28 sm:h-[min(100svh-2.5rem,58rem)] sm:px-6 sm:pb-6">
      <Image
        src="/images/club/img_4970.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="anim-zoom -z-30 object-cover object-[76%_center] sm:object-[70%_center]"
      />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-primary-night/85 via-primary-night/20 to-primary-night/40" />

      <p
        aria-hidden="true"
        className="anim-word pointer-events-none absolute inset-x-0 top-28 -z-10 select-none text-center font-display text-[25vw] leading-[0.8] text-white/25 sm:top-32 lg:text-[min(25vw,23rem)]"
      >
        Parkour
      </p>
      <p
        aria-hidden="true"
        className="anim-word pointer-events-none absolute inset-x-0 top-28 select-none text-center font-display text-[25vw] leading-[0.8] text-white mix-blend-overlay sm:top-32 lg:text-[min(25vw,23rem)]"
      >
        Parkour
      </p>
      <p
        className="anim-rise absolute inset-x-0 top-[calc(7.75rem+21vw)] text-center font-display text-3xl leading-none text-white sm:top-[calc(9.5rem+21vw)] sm:text-5xl lg:top-[min(calc(9.5rem+21vw),29rem)] lg:text-6xl"
        style={{ animationDelay: '250ms' }}
      >
        Bassin d&apos;Arcachon
      </p>

      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="anim-rise flex flex-col gap-4 rounded-card bg-white p-4 sm:max-w-md sm:p-6" style={{ animationDelay: '400ms' }}>
          <h1 className="font-display text-[2rem] leading-[0.95] sm:text-4xl">
            Parkour dès 3 ans,
            <br />à Gujan-Mestras.
          </h1>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/inscription" className="max-sm:h-11 max-sm:text-sm">Se préinscrire</ButtonLink>
            <ButtonLink href="/horaires" variant="dark" className="max-sm:h-11 max-sm:text-sm">
              Horaires et tarifs
            </ButtonLink>
          </div>
        </div>
        <HeroStageCard initialIds={stageIds} className="hidden sm:flex" />
      </div>
    </div>
    <HeroStageCard initialIds={stageIds} className="mt-3 flex sm:hidden" />
  </section>
)
