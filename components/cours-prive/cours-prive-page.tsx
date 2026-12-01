import Link from 'next/link'
import { ArrowRight, CalendarCheck, Check, Heart, MapPin, Shield, Sparkles, Target, TrendingUp, Trophy, User } from 'lucide-react'
import { CLUB } from '@/content/club'
import { FramedPhoto } from '@/components/anniversaires/framed-photo'
import { StepsTrack } from '@/components/anniversaires/steps-track'
import { TileCard, type Tile } from '@/components/privatisation/tile-card'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'parkourBA33@gmail.com'

const USE_CASES: Tile[] = [
  { icon: Target, title: 'Débloquer une figure', text: 'Un saut, un passage de barre, une réception qui coince : on travaille le point précis qui bloque.' },
  { icon: Trophy, title: 'Préparer une échéance', text: 'Peaufiner avant une compétition ou un passage de niveau, avec un objectif clair.' },
  { icon: Heart, title: 'Reprendre en confiance', text: 'Après une blessure ou une pause, on reprend en douceur et à votre rythme.' },
  { icon: TrendingUp, title: 'Progresser plus vite', text: 'Un suivi 100% personnalisé, sans attendre le rythme du groupe.' },
]

const INCLUDED: Tile[] = [
  { icon: Shield, title: 'Coach diplômé', text: 'Encadrement par un coach du club.' },
  { icon: Sparkles, title: '100% personnalisé', text: 'La séance s\'adapte à votre objectif et votre niveau.' },
  { icon: User, title: 'Salle et matériel', text: 'Accès à la salle PKBA et à tous les modules.' },
  { icon: CalendarCheck, title: 'Rythme libre', text: 'Ponctuel ou régulier, comme vous le souhaitez.' },
]

const STEPS = [
  { title: 'Vous appelez', text: `David au ${CLUB.contact.phone}, on parle de votre objectif.` },
  { title: 'On cale un créneau', text: 'Selon vos disponibilités, à la salle de Gujan-Mestras.' },
  { title: 'Séance perso', text: 'Coaching individuel, 100% concentré sur vous.' },
]

const OfferCard = () => (
  <article className="lift flex w-full flex-col gap-6 rounded-card bg-primary p-6 text-white shadow-lift sm:p-7">
    <header className="flex items-center justify-between gap-3">
      <h3 className="text-base font-bold">Cours privé</h3>
      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-primary">Dès 6 ans</span>
    </header>
    <div>
      <p className="font-display text-5xl leading-none">Tarif sur demande</p>
      <p className="mt-2 text-sm text-white/80">On en parle de vive voix selon votre objectif.</p>
    </div>
    <ul className="flex flex-col gap-2.5 text-sm">
      {['Un à un', 'Séance d\'environ 1h', 'Sur rendez-vous'].map((feature) => (
        <li key={feature} className="flex items-center gap-2.5">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-primary">
            <Check size={12} strokeWidth={3} aria-hidden="true" />
          </span>
          {feature}
        </li>
      ))}
    </ul>
    <ButtonLink href={CLUB.contact.phoneHref} variant="light" className="mt-auto self-start">
      Appeler David
    </ButtonLink>
  </article>
)

export const CoursPrivePage = () => (
  <>
    <PageHero
      crumb="Cours privé"
      title={
        <>
          Cours
          <br />
          privé
        </>
      }
      intro="Du coaching individuel, un à un, pour progresser à votre rythme avec un coach rien que pour vous."
      actions={
        <>
          <ButtonLink href={CLUB.contact.phoneHref} variant="light">
            Appeler David, {CLUB.contact.phone}
          </ButtonLink>
          <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="dark">
            Nous écrire
          </ButtonLink>
        </>
      }
      visual={
        <FramedPhoto
          image="/images/club/img_5048.webp"
          bubbles={[
            { title: 'Un à un', text: 'Un coach rien que pour vous', className: 'left-0 top-[8%]' },
            { title: 'Environ 1h', text: 'par séance', className: 'right-0 top-[46%]' },
            { title: 'Sur rendez-vous', text: 'À la salle de Gujan-Mestras', className: 'bottom-0 left-[8%]' },
          ]}
        />
      }
    />

    <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Pour quoi faire ?"
          title="Une séance pensée pour votre objectif"
          intro="Le cours privé s'adapte à votre objectif, quel que soit votre niveau, dès 6 ans."
        />
      </Reveal>
      <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {USE_CASES.map((tile) => (
          <RevealItem key={tile.title}>
            <TileCard tile={tile} tone="cream" />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>

    <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
      <Reveal>
        <SectionHeading eyebrow="La formule" title="Ce qui est inclus" />
      </Reveal>
      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,24rem)_1fr]">
        <Reveal className="flex">
          <OfferCard />
        </Reveal>
        <RevealGroup className="grid gap-4 sm:grid-cols-2">
          {INCLUDED.map((tile) => (
            <RevealItem key={tile.title}>
              <TileCard tile={tile} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>

    <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
      <Reveal>
        <SectionHeading eyebrow="Comment ça marche" title="Trois étapes, un coach pour vous" />
      </Reveal>
      <StepsTrack steps={STEPS} />
    </section>

    <section className="px-3 pb-16 sm:px-5 lg:pb-24">
      <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
        <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
          <Reveal>
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Envie d&apos;une séance perso ?</h2>
          </Reveal>
          <p className="mt-4 text-sm leading-relaxed text-white/85">Appelez ou écrivez à David, on cale ça ensemble.</p>
        </aside>
        <div className="flex flex-col items-start gap-6 p-5 sm:p-10">
          <p className="text-pretty text-ink-soft">Tarif sur demande, on en parle de vive voix selon votre objectif.</p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={CLUB.contact.phoneHref}>{CLUB.contact.phone}</ButtonLink>
            <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="outline">
              Nous écrire
            </ButtonLink>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            Page contact
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="flex items-center gap-2 border-t border-ink/10 pt-6 text-sm text-ink-muted">
            <MapPin size={16} aria-hidden="true" className="shrink-0 text-primary" />
            {CLUB.address.full}
          </p>
        </div>
      </div>
    </section>
  </>
)
