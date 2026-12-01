import { ogImage, pageMetadata } from '@/lib/seo'
import type { ReactNode } from 'react'

export const metadata = pageMetadata({
  path: '/boutique/tshirt/',
  title: 'T-shirt officiel personnalisable',
  description: "T-shirt officiel du club PKBA, design exclusif et confortable, personnalisable avec le nom de l'athlète.",
  image: ogImage('tshirt'),
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
