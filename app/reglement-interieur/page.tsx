import { seoFor } from '@/lib/seo'
import { ReglementPage } from '@/components/legal/reglement-page'

export const metadata = seoFor('reglement')

export default function ReglementInterieurPage() {
  return <ReglementPage />
}
