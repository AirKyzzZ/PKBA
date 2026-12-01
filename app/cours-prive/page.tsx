import { seoFor } from '@/lib/seo'
import { CoursPrivePage } from '@/components/cours-prive/cours-prive-page'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata = seoFor('coursPrive')

export default function CoursPrive() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Cours privé de parkour, coaching individuel',
            serviceType: 'Coaching individuel de parkour',
            description: 'Coaching individuel un à un de parkour, sur rendez-vous, encadré par un coach diplômé du club PKBA à Gujan-Mestras.',
            url: `${siteUrl}/cours-prive`,
            areaServed: 'Bassin d\'Arcachon',
            provider: {
              '@type': 'SportsClub',
              name: 'PKBA - Parkour Bassin d\'Arcachon',
              telephone: '+33660147144',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '4 Av. de L\'actipôle',
                postalCode: '33470',
                addressLocality: 'Gujan-Mestras',
                addressCountry: 'FR',
              },
            },
          }),
        }}
      />
      <CoursPrivePage />
    </>
  )
}
