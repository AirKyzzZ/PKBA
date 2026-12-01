import { ogImage, pageMetadata } from '@/lib/seo'
import { PlanningPage } from '@/components/planning/planning-page'
import { getEventsJsonLd } from '@/content/events'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pkba.vertiflow.fr'

export const metadata = pageMetadata({
  path: '/planning/',
  title: 'Calendrier et événements de la saison 2026-2027',
  description: "Reprise des cours, stages pendant les vacances, compétitions FFGym et gala : tous les rendez-vous du club de parkour du Bassin d'Arcachon.",
  image: ogImage('planning'),
})

export default function Planning() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getEventsJsonLd(SITE_URL)).replace(/</g, '\\u003c'),
        }}
      />
      <PlanningPage />
    </>
  )
}
