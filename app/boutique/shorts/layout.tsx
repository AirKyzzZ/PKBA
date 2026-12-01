import { ogImage, pageMetadata } from '@/lib/seo'
import type { ReactNode } from 'react'

export const metadata = pageMetadata({
  path: '/boutique/shorts/',
  title: 'Short athlétique officiel',
  description: "Le short officiel du PKBA, liberté de mouvement, tissu technique respirant et séchage rapide.",
  image: ogImage('shorts'),
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
