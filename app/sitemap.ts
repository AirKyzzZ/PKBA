import { MetadataRoute } from 'next'
import { articles } from '@/content/articles'

type Frequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>

const PAGES: { path: string; changeFrequency: Frequency; priority: number }[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/inscription/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/horaires/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/stage/', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/boutique/', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/boutique/tshirt/', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/boutique/hoodie/', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/boutique/shorts/', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/actualites/', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/planning/', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/contact/', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/anniversaires/', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privatisation/', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/cours-prive/', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/covoiturage/', changeFrequency: 'weekly', priority: 0.6 },
  { path: '/donations/', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/reglement-interieur/', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/mentions-legales/', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/politique-confidentialite/', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/cgv/', changeFrequency: 'yearly', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const lastModified = new Date()
  return [
    ...PAGES.map((page) => ({ url: `${baseUrl}${page.path}`, lastModified, changeFrequency: page.changeFrequency, priority: page.priority })),
    ...articles.map((article) => ({
      url: `${baseUrl}/actualites/${article.slug}/`,
      lastModified: new Date(article.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
