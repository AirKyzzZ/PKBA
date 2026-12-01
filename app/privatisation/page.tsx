import { seoFor } from '@/lib/seo'
import { PrivatisationPage } from '@/components/privatisation/privatisation-page'

export const metadata = seoFor('privatisation')

export default function Privatisation() {
  return <PrivatisationPage />
}
