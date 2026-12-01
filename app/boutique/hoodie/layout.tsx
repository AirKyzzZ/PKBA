import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: "Sweat à capuche PKBA | Boutique PKBA",
  description: "Le sweat à capuche officiel du club PKBA, conçu pour allier confort et style, pour vos échauffements, entraînements et moments de détente.",
  alternates: { canonical: '/boutique/hoodie/' },
  openGraph: { title: "Sweat à capuche PKBA | Boutique PKBA", description: "Le sweat à capuche officiel du club PKBA, conçu pour allier confort et style, pour vos échauffements, entraînements et moments de détente.", images: ['/images/mockups/hoodie/front-black.png'] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
