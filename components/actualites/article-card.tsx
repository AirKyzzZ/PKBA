import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Article } from '@/content/articles'
import { cn } from '@/lib/cn'

export const formatArticleDate = (date: string) =>
  new Date(date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

const Meta = ({ article, className }: { article: Article; className?: string }) => (
  <div className={cn('flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted', className)}>
    <span className="rounded-full bg-sky-100 px-2.5 py-1 font-semibold capitalize text-primary-deep">{article.category}</span>
    <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
    <span aria-hidden="true">·</span>
    <span>{article.readTime}</span>
  </div>
)

const ReadMore = () => (
  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary">
    Lire l&apos;article
    <span
      aria-hidden="true"
      className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:rotate-45"
    >
      <ArrowUpRight size={15} strokeWidth={2.25} />
    </span>
  </span>
)

export const ArticleCard = ({ article }: { article: Article }) => (
  <Link href={`/actualites/${article.slug}`} className="lift group flex h-full flex-col overflow-hidden rounded-card bg-white p-2.5 shadow-card">
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-sky-100">
      <Image src={article.image} alt={article.title} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
    </div>
    <div className="flex flex-1 flex-col gap-3 p-3 pt-4 sm:p-4">
      <Meta article={article} />
      <h3 className="font-display text-balance text-[1.65rem] leading-[0.95]">{article.title}</h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
      <ReadMore />
    </div>
  </Link>
)

export const FeaturedArticleCard = ({ article }: { article: Article }) => (
  <Link
    href={`/actualites/${article.slug}`}
    className="lift group grid overflow-hidden rounded-panel bg-white p-2.5 shadow-card lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
  >
    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-sky-100 lg:aspect-auto lg:min-h-[26rem]">
      <Image src={article.image} alt={article.title} fill priority sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
      {article.featured && <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">À la une</span>}
    </div>
    <div className="flex flex-col gap-4 p-4 pt-5 sm:p-8 lg:p-10">
      <Meta article={article} />
      <h2 className="font-display text-balance text-[clamp(2rem,4vw,3.25rem)] leading-[0.92]">{article.title}</h2>
      <p className="text-pretty leading-relaxed text-ink-soft">{article.excerpt}</p>
      <p className="text-sm text-ink-muted">{article.author}</p>
      <ReadMore />
    </div>
  </Link>
)
