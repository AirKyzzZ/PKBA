import { seoFor } from '@/lib/seo'
import { CovoituragePage } from '@/components/covoiturage/covoiturage-page'

export const metadata = seoFor('covoiturage')

export default function Covoiturage() {
  return <CovoituragePage />
}
