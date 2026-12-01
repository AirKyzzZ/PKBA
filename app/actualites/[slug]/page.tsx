import { Metadata } from 'next'
import { ogImage, pageMetadata } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { articles, getArticleBySlug } from '@/content/articles'
import StructuredData from '@/components/StructuredData'
import { ArticlePage as ArticleView } from '@/components/actualites/article-page'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug)
  if (!article) return {}

  const base = pageMetadata({
    path: `/actualites/${article.slug}/`,
    title: article.title,
    description: article.excerpt,
    image: ogImage(`article-${article.slug}`),
    imageAlt: article.title,
    type: 'article',
  })
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', publishedTime: new Date(article.date).toISOString(), authors: [article.author] },
  }
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug)
  if (!article) return notFound()

  const related = [...articles]
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [`${baseUrl}${article.image}`],
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    datePublished: new Date(article.date).toISOString(),
    dateModified: new Date(article.date).toISOString(),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/actualites/${article.slug}`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'PKBA - Parkour Bassin d\'Arcachon',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/transparent_full.png`,
      },
    },
  }

  return (
    <>
      <StructuredData type={'organization'} data={{}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
      <ArticleView article={article} related={related} />
    </>
  )
}
