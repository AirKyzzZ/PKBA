import { seoFor } from '@/lib/seo'
import { ActualitesPage } from '@/components/actualites/actualites-page'

export const metadata = seoFor('actualites')

export default function Actualites() {
  return <ActualitesPage />
}