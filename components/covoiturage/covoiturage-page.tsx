'use client'

import { useCallback, useEffect, useState } from 'react'
import { Calendar, Car, MapPin, RefreshCw, Shield, Users } from 'lucide-react'
import { CLUB } from '@/content/club'
import { Badge } from '@/components/ui/badge'
import { Button, ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { CovoiturageForm } from './covoiturage-form'

type Annonce = {
  id: string
  prenom: string
  type: string
  ville: string
  jours: string
  places: string
  message: string
  date: string
}

const STEPS = [
  { icon: Car, title: 'Publiez votre trajet', text: 'Indiquez votre ville, vos jours et si vous proposez ou cherchez un covoiturage' },
  { icon: Users, title: 'Trouvez un partenaire', text: 'Consultez les annonces des autres familles du club' },
  { icon: Shield, title: 'Contact via le club', text: 'Pour votre sécurité, les contacts se font uniquement via le club' },
]

const StepsVisual = () => (
  <ol className="mx-auto flex max-w-md flex-col gap-3 lg:ml-auto lg:mr-0">
    {STEPS.map((step, index) => (
      <li
        key={step.title}
        className="anim-rise flex items-center gap-4 rounded-card bg-white p-4 text-ink shadow-lift sm:p-5"
        style={{ animationDelay: `${350 + index * 110}ms`, marginLeft: `${index * 1.5}rem` }}
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-white">
          <step.icon size={22} aria-hidden="true" />
        </span>
        <span>
          <span className="block font-semibold">{step.title}</span>
          <span className="block text-sm text-ink-muted">{step.text}</span>
        </span>
      </li>
    ))}
  </ol>
)

const AnnonceCard = ({ annonce }: { annonce: Annonce }) => (
  <article className="flex h-full flex-col rounded-card bg-white p-5 shadow-card sm:p-6">
    <div className="flex items-center justify-between gap-3">
      <h3 className="font-display text-3xl leading-none">{annonce.prenom}</h3>
      <Badge tone={annonce.type === 'Propose' ? 'primary' : 'cream'}>{annonce.type === 'Propose' ? 'Propose' : 'Cherche'}</Badge>
    </div>
    <ul className="mt-4 flex flex-col gap-2 text-sm text-ink-soft">
      <li className="flex items-center gap-2">
        <MapPin size={15} aria-hidden="true" className="shrink-0 text-primary" />
        <span>{annonce.ville}</span>
      </li>
      <li className="flex items-center gap-2">
        <Calendar size={15} aria-hidden="true" className="shrink-0 text-primary" />
        <span>{annonce.jours}</span>
      </li>
      {annonce.places && (
        <li className="flex items-center gap-2">
          <Users size={15} aria-hidden="true" className="shrink-0 text-primary" />
          <span>
            {annonce.places} place{Number(annonce.places) > 1 ? 's' : ''}
          </span>
        </li>
      )}
    </ul>
    {annonce.message && <p className="mt-4 border-t border-ink/10 pt-4 text-sm italic text-ink-muted">{annonce.message}</p>}
    <p className="mt-auto pt-4 text-xs text-ink-muted">
      Contact via le club : <strong className="text-ink">{CLUB.contact.phone}</strong>
    </p>
  </article>
)

export const CovoituragePage = () => {
  const [annonces, setAnnonces] = useState<Annonce[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchAnnonces = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/get-covoiturage')
      if (response.ok) {
        const data = await response.json()
        setAnnonces(data.annonces)
      }
    } catch {
      console.error('Erreur lors du chargement des annonces')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAnnonces()
  }, [fetchAnnonces])

  return (
    <>
      <PageHero
        crumb="Covoiturage"
        title={
          <>
            Covoiturage
            <br />
            PKBA
          </>
        }
        intro="Partagez vos trajets avec les autres familles du club ! Proposez ou recherchez un covoiturage pour les entraînements et événements."
        actions={
          <>
            <ButtonLink href="#publier" variant="light">
              Publier une annonce
            </ButtonLink>
            <ButtonLink href="#annonces" variant="dark">
              Voir les annonces
            </ButtonLink>
          </>
        }
        visual={<StepsVisual />}
      />

      <section id="annonces" className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Le tableau" title="Annonces actives" />
          <Button variant="outline" size="sm" arrow={false} onClick={fetchAnnonces} className="self-start md:self-auto">
            <span className="inline-flex items-center gap-2">
              <RefreshCw size={15} aria-hidden="true" />
              Actualiser
            </span>
          </Button>
        </div>

        <div className="mt-10">
          {isLoading ? (
            <div role="status" className="flex flex-col items-center gap-4 rounded-card bg-white p-10 text-center shadow-card">
              <span aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <p className="text-ink-muted">Chargement des annonces...</p>
            </div>
          ) : annonces.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-card bg-white p-10 text-center shadow-card">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-sky-50 text-primary">
                <Car size={30} aria-hidden="true" />
              </span>
              <p className="font-display text-3xl leading-none">Aucune annonce pour le moment</p>
              <p className="text-sm text-ink-muted">Soyez le premier à publier un trajet !</p>
            </div>
          ) : (
            <RevealGroup as="li" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {annonces.map((annonce) => (
                <RevealItem key={annonce.id} as="li">
                  <AnnonceCard annonce={annonce} />
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>

      <section id="publier" className="px-3 pb-16 sm:px-5 lg:pb-24">
        <div className="mx-auto grid max-w-[84rem] overflow-hidden rounded-panel bg-white shadow-card lg:grid-cols-[22rem_1fr]">
          <aside className="bg-gradient-to-b from-primary via-primary to-primary-night p-6 text-white sm:p-10">
            <div className="flex flex-col items-start gap-4 lg:sticky lg:top-28">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
                <Shield size={22} aria-hidden="true" />
              </span>
              <Reveal>
                <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Sécurité et confidentialité</h2>
              </Reveal>
              <p className="text-sm leading-relaxed text-white/85">
                Vos informations personnelles (email, téléphone) ne sont pas affichées publiquement. Pour mettre en relation deux familles, contactez le club
                au <strong className="text-white">{CLUB.contact.phone}</strong> ou par email.
              </p>
              <div className="flex flex-wrap gap-2">
                <ButtonLink href={CLUB.contact.phoneHref} variant="light" size="sm">
                  {CLUB.contact.phone}
                </ButtonLink>
                <ButtonLink href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'parkourBA33@gmail.com'}`} variant="dark" size="sm">
                  Email
                </ButtonLink>
              </div>
            </div>
          </aside>
          <div className="p-5 sm:p-10">
            <h2 className="font-display text-4xl leading-[0.9] sm:text-5xl">Publier une annonce</h2>
            <p className="mb-8 mt-3 text-sm text-ink-muted">Vos informations de contact (email, téléphone) resteront confidentielles.</p>
            <CovoiturageForm onPublished={fetchAnnonces} />
          </div>
        </div>
      </section>
    </>
  )
}
