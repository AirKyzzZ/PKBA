import type { Metadata } from 'next'
import { ReglementPage } from '@/components/legal/reglement-page'

export const metadata: Metadata = {
  title: "Règlement intérieur | PKBA Parkour Bassin d'Arcachon",
  description: "Les règles et bonnes pratiques à respecter au sein de l'association PKBA pour assurer la sécurité et le bon fonctionnement de tous.",
  alternates: { canonical: '/reglement-interieur/' },
}

export default function ReglementInterieurPage() {
  return <ReglementPage />
}
