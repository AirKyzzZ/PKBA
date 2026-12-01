'use client'

import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { FileText, Heart } from 'lucide-react'
import { CLUB } from '@/content/club'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/ui/reveal'
import { DonationForm } from './donation-form'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

const TaxCard = () => (
  <div className="anim-rise mx-auto max-w-md rounded-panel bg-white p-6 text-ink shadow-lift sm:p-8 lg:ml-auto lg:mr-0" style={{ animationDelay: '350ms' }}>
    <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-white">
      <FileText size={26} aria-hidden="true" />
    </span>
    <h2 className="mt-5 font-display text-4xl leading-[0.9] sm:text-5xl">Avantages fiscaux</h2>
    <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
      Votre don est déductible de vos impôts selon les articles 200, 200 bis et 238 bis du code des Impôts. Un reçu vous sera adressé par PKBA.
    </p>
  </div>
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
      actions={
        <ButtonLink href="#don" variant="light">
          Faire un don
        </ButtonLink>
      }
      visual={<TaxCard />}
    />

    <section id="don" className="px-3 py-16 sm:px-5 lg:py-24">
      <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
        <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
          <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
              <Heart size={22} aria-hidden="true" />
            </span>
            <Reveal>
              <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Un club associatif</h2>
            </Reveal>
            <p className="text-sm leading-relaxed text-white/85">
              Votre don nous aide à promouvoir le parkour au Bassin d&apos;Arcachon. Un reçu vous sera adressé par PKBA.
            </p>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                {CLUB.contact.phone}
              </ButtonLink>
              <ButtonLink href="/contact" variant="dark" size="sm">
                Nous écrire
              </ButtonLink>
            </div>
          </div>
        </aside>
        <div className="p-5 sm:p-10">
          <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Formulaire de don</h2>
          <p className="mb-8 mt-3 text-sm text-ink-muted">Les champs marqués d&apos;un * sont obligatoires.</p>
          <Elements stripe={stripePromise} options={{ locale: 'fr' }}>
            <DonationForm />
          </Elements>
        </div>
      </div>
    </section>
  </>
)
