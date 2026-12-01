import { seoFor } from '@/lib/seo'
import { PreinscriptionPage } from '@/components/inscription/preinscription-page'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata = seoFor('inscription')

export default function Inscription() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Préinscription saison 2026/2027 - PKBA',
            description: 'Préinscription pour la saison 2026/2027 au club de parkour PKBA',
            url: `${siteUrl}/inscription`,
            mainEntity: {
              '@type': 'Form',
              name: 'Formulaire de préinscription PKBA',
              description: 'Formulaire de préinscription pour la saison 2026/2027',
              url: `${siteUrl}/inscription`,
            },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Accueil',
                  item: `${siteUrl}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Préinscription',
                  item: `${siteUrl}/inscription`,
                },
              ],
            },
          }),
        }}
      />
      <PreinscriptionPage />
    </>
  )
}
