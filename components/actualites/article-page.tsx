import Image from 'next/image'
import type { Article } from '@/content/articles'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { ArticleCard, formatArticleDate } from './article-card'

const BODY = [
  'text-[17px] leading-[1.75] text-ink-soft',
  '[&_p]:leading-[1.75]',
  '[&_strong]:font-semibold [&_strong]:text-ink',
  '[&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-primary',
  '[&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:font-display [&_h2]:text-balance [&_h2]:text-[clamp(1.85rem,3.5vw,2.4rem)] [&_h2]:leading-[0.95] [&_h2]:text-ink',
  '[&_h3]:font-display [&_h3]:text-[1.4rem] [&_h3]:leading-[1.05] [&_h3]:text-ink',
  '[&_li]:text-ink-soft [&_ul]:text-ink-soft',
  '[&_.border-l-4]:rounded-r-2xl [&_.rounded-lg]:rounded-2xl',
  '[&_iframe]:rounded-card [&_iframe]:bg-sky-100',
].join(' ')

export const ArticlePage = ({ article, related }: { article: Article; related: Article[] }) => (
  <>
    <PageHero
      crumb="Actualités"
      title={article.title}
      intro={article.excerpt}
      className="[&_h1]:text-balance [&_h1]:text-[clamp(2.25rem,5.2vw,4.25rem)] [&_h1]:leading-[0.92]"
      actions={
        <>
          <Badge tone="glass" className="capitalize">
            {article.category}
          </Badge>
          <Badge tone="glass">
            <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          </Badge>
          <Badge tone="glass">{article.author}</Badge>
          <Badge tone="glass">{article.readTime}</Badge>
        </>
      }
      visual={
        <div className="anim-rise relative aspect-[4/3] overflow-hidden rounded-card bg-primary-deep shadow-lift ring-1 ring-white/20" style={{ animationDelay: '250ms' }}>
          <Image src={article.image} alt={article.title} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
      }
    />

    <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
      <article className="mx-auto max-w-[56rem] rounded-panel bg-white px-5 py-10 shadow-card sm:px-12 sm:py-16">
        <div className={`mx-auto max-w-[68ch] ${BODY}`} dangerouslySetInnerHTML={{ __html: article.content }} />
        <div className="mx-auto mt-12 flex max-w-[68ch] flex-wrap items-center justify-between gap-4 border-t border-concrete-line pt-8">
          <p className="text-sm text-ink-muted">
            Publié le {formatArticleDate(article.date)} par {article.author}
          </p>
          <ButtonLink href="/actualites" variant="outline" size="sm">
            Toutes les actualités
          </ButtonLink>
        </div>
      </article>
    </section>

    {related.length > 0 && (
      <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-[0.92]">À lire aussi</h2>
          <ButtonLink href="/actualites" variant="dark" size="sm">
            Toutes les actualités
          </ButtonLink>
        </Reveal>
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <RevealItem key={item.slug} className="h-full">
              <ArticleCard article={item} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    )}
  </>
)
