import { ogImage, pageMetadata } from '@/lib/seo'
import type { ReactNode } from 'react'

export const metadata = pageMetadata({
  path: '/boutique/hoodie/',
  title: 'Sweat à capuche officiel',
  description: "Le sweat à capuche officiel du PKBA, confortable pour l'échauffement, l'entraînement et après les sessions.",
  image: ogImage('hoodie'),
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
