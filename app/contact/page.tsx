import { seoFor } from '@/lib/seo'
import { ContactPage } from '@/components/contact/contact-page'

export const metadata = seoFor('contact')

export default function Contact() {
  return <ContactPage />
}
