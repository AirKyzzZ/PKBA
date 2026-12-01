import type { Metadata } from 'next'
import { PAGE_SEO } from '@/content/seo'

export const SITE_NAME = "PKBA, Parkour Bassin d'Arcachon"

type PageSeo = {
  path: string
  title: string
  description: string
  image?: string
  imageAlt?: string
  absoluteTitle?: boolean
  type?: 'website' | 'article'
  noindex?: boolean
}

const clip = (text: string, max = 160) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '')}…`
}

export const ogImage = (key: string) => `/images/og/${key}.jpg`

export const pageMetadata = ({ path, title, description: rawDescription, image = ogImage('home'), imageAlt, absoluteTitle, type = 'website', noindex }: PageSeo): Metadata => {
  const fullTitle = absoluteTitle ? title : `${title} | PKBA`
  const description = clip(rawDescription)
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: 'fr_FR',
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt ?? fullTitle }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

export const seoFor = (key: keyof typeof PAGE_SEO, overrides: Partial<PageSeo> = {}) => {
  const entry = PAGE_SEO[key]
  return pageMetadata({ path: entry.path, title: entry.title, description: entry.description, image: ogImage(entry.image), absoluteTitle: key === 'home', ...overrides })
}
