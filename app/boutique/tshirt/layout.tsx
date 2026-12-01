import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "T-shirt officiel PKBA | Boutique PKBA",
  description: "T-shirt officiel du club PKBA, design exclusif haute qualité pour les performances sportives et le confort. Personnalisable avec le nom de l'athlète.",
  alternates: { canonical: '/boutique/tshirt/' },
  openGraph: { title: "T-shirt officiel PKBA | Boutique PKBA", description: "T-shirt officiel du club PKBA, design exclusif haute qualité pour les performances sportives et le confort. Personnalisable avec le nom de l'athlète.", images: ['/images/mockups/tshirt/front_white.png'] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
