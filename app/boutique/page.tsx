import { seoFor } from '@/lib/seo'
import { BoutiquePage } from '@/components/boutique/boutique-page'
import StructuredData from '@/components/StructuredData'

export const metadata = seoFor('boutique')

export default function Boutique() {
  return (
    <>
      <StructuredData 
        type="product" 
        data={{
          name: 'Collection Vêtements PKBA Officiel',
          description: 'Collection officielle du club de parkour PKBA : T-shirts personnalisables, sweats à capuche et shorts athlétiques',
          brand: 'PKBA',
          category: 'Vêtements de sport',
          offers: [
            {
              '@type': 'Offer',
              name: 'T-shirt PKBA',
              price: '19.99',
              priceCurrency: 'EUR',
              availability: 'https://schema.org/InStock',
              seller: {
                '@type': 'Organization',
                name: 'PKBA - Parkour Bassin d\'Arcachon',
              },
            },
            {
              '@type': 'Offer',
              name: 'Sweat à capuche PKBA',
              price: '49.99',
              priceCurrency: 'EUR',
              availability: 'https://schema.org/InStock',
              seller: {
                '@type': 'Organization',
                name: 'PKBA - Parkour Bassin d\'Arcachon',
              },
            },
            {
              '@type': 'Offer',
              name: 'Short athlétique PKBA',
              price: '34.99',
              priceCurrency: 'EUR',
              availability: 'https://schema.org/InStock',
              seller: {
                '@type': 'Organization',
                name: 'PKBA - Parkour Bassin d\'Arcachon',
              },
            }
          ],
        }}
      />
      <BoutiquePage />
    </>
  )
} 