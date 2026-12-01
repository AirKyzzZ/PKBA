import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { StatTile } from '@/components/ui/stat-tile'
import { CLUB_MEMBERS } from '@/content/club'
import { getCoaches, getWeeklyTrainingHours } from '@/content/schedule'

export const ClubSection = () => (
  <section className="mx-auto grid max-w-[84rem] items-center gap-12 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
    <div className="flex flex-col items-start gap-5">
      <Reveal>
        <Badge>Le club</Badge>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display text-balance text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[0.92]">
          Le club de parkour du Bassin d&apos;Arcachon
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="max-w-lg text-pretty leading-relaxed text-ink-soft">
          Dans notre salle de Gujan-Mestras, des coachs bénévoles et diplômés apprennent aux enfants, ados et adultes à courir, sauter et grimper en toute sécurité.
        </p>
      </Reveal>
      <RevealGroup className="grid w-full max-w-lg grid-cols-3 gap-3">
        <RevealItem>
          <StatTile value={CLUB_MEMBERS} label="adhérents" />
        </RevealItem>
        <RevealItem>
          <StatTile value={getCoaches().length} label="coachs diplômés" />
        </RevealItem>
        <RevealItem>
          <StatTile value={getWeeklyTrainingHours()} suffix=" h" label="par semaine" />
        </RevealItem>
      </RevealGroup>
      <Reveal delay={0.15}>
        <ButtonLink href="#histoire" variant="dark">
          Notre histoire
        </ButtonLink>
      </Reveal>
    </div>

    <Reveal className="relative pb-16 pl-8 sm:pb-20 sm:pl-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-lift">
        <Image src="/images/club/img_4970.webp" alt="Un coach passe une barre dans la salle du club, devant un graffiti" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
        <span className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 text-xs font-semibold shadow-card">
          <Image src="/images/ffgym-logo.png" alt="" width={48} height={24} className="h-5 w-auto" />
          Club affilié FFGym
        </span>
      </div>
      <div className="absolute bottom-0 left-0 aspect-square w-[42%] overflow-hidden rounded-card border-4 border-white shadow-lift">
        <Image src="/images/club/img_5047.webp" alt="Un traceur en plein saut dans la salle" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover object-[60%_30%]" />
      </div>
    </Reveal>
  </section>
)
