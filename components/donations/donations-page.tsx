import { Heart, HeartHandshake, Medal, Users } from 'lucide-react'
import { CLUB } from '@/content/club'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'

const USES = [
  { icon: Medal, title: 'Les compétitions', text: 'Emmener nos athlètes en compétition partout en France.' },
  { icon: Users, title: 'La formation', text: 'Former nos coachs et nos juges.' },
  { icon: HeartHandshake, title: 'Les familles', text: 'Aider les familles qui ont du mal à payer la cotisation.' },
]

const GoalCard = () => (
  <div className="anim-rise mx-auto max-w-md rounded-panel bg-white p-6 text-ink shadow-lift sm:p-8 lg:ml-auto lg:mr-0" style={{ animationDelay: '350ms' }}>
    <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-white">
      <Heart size={26} aria-hidden="true" />
    </span>
    <h2 className="mt-5 font-display text-4xl leading-[0.9] sm:text-5xl">Objectif 1 000 €</h2>
    <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
      D&apos;ici le 31 décembre 2026. HelloAsso ne prend aucune commission sur votre don, tout va au club.
    </p>
  </div>
)

const DonateLink = ({ variant }: { variant: 'light' | 'primary' }) => (
  <ButtonLink href={CLUB.donationUrl} target="_blank" rel="noopener noreferrer" variant={variant}>
    Faire un don sur HelloAsso
  </ButtonLink>
)

export const DonationsPage = () => (
  <>
    <PageHero
      crumb="Dons"
      title={
        <>
          Soutenez
          <br />
          PKBA
        </>
      }
      intro="Votre don nous aide à continuer notre mission de promouvoir le parkour au Bassin d'Arcachon et à développer notre club associatif."
      actions={<DonateLink variant="light" />}
      visual={<GoalCard />}
    />

    <section id="don" className="px-3 py-16 sm:px-5 lg:py-24">
      <div className="mx-auto max-w-[84rem] rounded-panel bg-white p-6 shadow-card sm:p-10">
        <Reveal>
          <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">À quoi sert votre don</h2>
        </Reveal>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {USES.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <DonateLink variant="primary" />
          <ButtonLink href="/contact" variant="outline">
            Nous écrire
          </ButtonLink>
        </div>
      </div>
    </section>
  </>
)
