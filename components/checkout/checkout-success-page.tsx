import { CheckCircle2, LifeBuoy, Mail, PackageSearch, Truck } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'

const DETAILS = [
  { icon: Mail, title: 'Email de confirmation', text: 'Vous recevrez un email de confirmation dans quelques minutes' },
  { icon: Truck, title: 'Expédition', text: 'Expédition sous 3 à 5 jours ouvrés' },
  { icon: PackageSearch, title: 'Suivi de commande', text: 'Vous recevrez un email avec le numéro de suivi dès que votre commande sera expédiée.' },
  { icon: LifeBuoy, title: 'Support client', text: 'Pour toute question, contactez-nous à parkourBA33@gmail.com' },
]

const NEXT_STEPS = [
  'Vous recevrez un email de confirmation avec les détails de votre commande',
  'Les articles personnalisés sont préparés selon vos indications',
  "Vous recevrez un email de suivi dès l'expédition",
  'Expédition à votre adresse sous 3 à 5 jours ouvrés',
]

export const CheckoutSuccessPage = () => (
  <section className="px-3 pb-16 pt-28 sm:px-5 sm:pt-36 lg:pb-24">
    <div className="anim-rise mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-panel bg-white p-6 text-center shadow-card sm:p-12">
      <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-primary text-white">
        <CheckCircle2 size={32} aria-hidden="true" />
      </span>
      <h1 className="font-display text-5xl leading-[0.9] sm:text-6xl">Commande confirmée !</h1>
      <p className="max-w-xl text-pretty text-ink-soft sm:text-lg">
        Merci pour votre commande ! Vos articles PKBA seront bientôt entre vos mains.
      </p>

      <div className="w-full text-left">
        <h2 className="font-display text-3xl leading-none">Détails de votre commande</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {DETAILS.map((detail) => (
            <div key={detail.title} className="flex items-start gap-3 rounded-card bg-sky-50 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-primary">
                <detail.icon size={18} aria-hidden="true" />
              </span>
              <div className="text-sm">
                <dt className="font-bold">{detail.title}</dt>
                <dd className="mt-0.5 text-ink-soft">{detail.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className="w-full rounded-card bg-cream p-5 text-left">
        <h2 className="font-display text-3xl leading-none">Prochaines étapes</h2>
        <ul className="mt-4 flex flex-col gap-2.5 text-sm text-ink-soft">
          {NEXT_STEPS.map((step) => (
            <li key={step} className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              {step}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
        <ButtonLink href="/boutique" variant="outline">
          Continuer les achats
        </ButtonLink>
      </div>
    </div>
  </section>
)
