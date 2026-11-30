import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { CartProvider } from '@/components/CartContext'
import StructuredData from '@/components/StructuredData'

const display = localFont({
  src: './fonts/big-shoulders-stencil.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-display',
})

const body = localFont({
  src: './fonts/montserrat.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'PKBA - Parkour Bassin d\'Arcachon | Club de Parkour Associatif',
      description: 'Club de parkour associatif au Bassin d\'Arcachon. Encadrement diplômé, progression et sécurité. Préinscriptions ouvertes pour la saison 2026/2027. Découvrez nos cours, événements et boutique officielle.',
  keywords: 'parkour, Arcachon, Bassin d\'Arcachon, sport, encadrement, sécurité, progression, club associatif, cours parkour, événements parkour, boutique PKBA',
  authors: [{ name: 'PKBA - Parkour Bassin d\'Arcachon' }],
  creator: 'PKBA - Parkour Bassin d\'Arcachon',
  publisher: 'PKBA - Parkour Bassin d\'Arcachon',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    (() => {
      const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
      return url.startsWith('http') ? url : `https://${url}`
    })()
  ),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/images/full_white.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/full_white.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/images/full_white.png',
    shortcut: '/images/full_white.png',
  },
  openGraph: {
    title: 'PKBA - Parkour Bassin d\'Arcachon | Club de Parkour Associatif',
    description: 'Club de parkour associatif au Bassin d\'Arcachon. Encadrement diplômé, progression et sécurité. Préinscriptions ouvertes pour la saison 2026/2027.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'PKBA - Parkour Bassin d\'Arcachon',
    images: [
      {
        url: '/images/og-card.jpg',
        width: 1200,
        height: 630,
        alt: 'PKBA - Parkour Bassin d\'Arcachon - Club de Parkour Associatif',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PKBA - Parkour Bassin d\'Arcachon | Club de Parkour Associatif',
    description: 'Club de parkour associatif au Bassin d\'Arcachon. Encadrement diplômé, progression et sécurité.',
    images: ['/images/og-card.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code-here',
    yandex: 'your-yandex-verification-code-here',
    yahoo: 'your-yahoo-verification-code-here',
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'PKBA',
    'application-name': 'PKBA',
    'msapplication-TileColor': '#0ea5e9',
    'msapplication-config': '/browserconfig.xml',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="icon" href="/images/full_white.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/full_white.png" />
        <link rel="manifest" href="/manifest.json" />
        <StructuredData 
          type="localSportsOrganization" 
          data={{
            foundingDate: '2025',
            sport: 'Parkour',
            areaServed: 'Bassin d\'Arcachon',
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              availableLanguage: 'French',
            },
          }}
        />
      </head>
      <body className="page-mist">
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <SiteHeader />
            <main className="flex-grow">
              {children}
            </main>
            <SiteFooter />
          </div>
        </CartProvider>
      </body>
    </html>
  )
} 