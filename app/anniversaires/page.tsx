import { seoFor } from '@/lib/seo'
import { AnniversairesPage } from '@/components/anniversaires/anniversaires-page'

export const metadata = seoFor('anniversaires')

export default function Anniversaires() {
  return <AnniversairesPage />
}
