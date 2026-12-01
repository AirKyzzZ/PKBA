import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Short athlétique PKBA | Boutique PKBA",
  description: "Le short officiel du club PKBA, conçu pour la performance : liberté de mouvement, tissu technique respirant et séchage rapide.",
  alternates: { canonical: '/boutique/shorts/' },
  openGraph: { title: "Short athlétique PKBA | Boutique PKBA", description: "Le short officiel du club PKBA, conçu pour la performance : liberté de mouvement, tissu technique respirant et séchage rapide.", images: ['/images/mockups/shorts/shorts-front.png'] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
