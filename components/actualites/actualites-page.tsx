import { articles } from '@/content/articles'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { ArticleCard, FeaturedArticleCard } from './article-card'

export const ActualitesPage = () => {
  const [latest, ...rest] = [...articles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <>
      <PageHero
        crumb="Actualités"
        title="Actualités PKBA"
        intro="Suivez la vie du club : annonces, bilans, événements et projets."
        className="lg:min-h-0 lg:grid-cols-1 sm:pb-12"
      />
      <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
        {latest && (
          <Reveal>
            <FeaturedArticleCard article={latest} />
          </Reveal>
        )}
        {rest.length > 0 && (
          <>
            <h2 className="mb-6 mt-16 font-display text-[clamp(2rem,4.5vw,3rem)] leading-[0.92] lg:mt-20">Articles précédents</h2>
            <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <RevealItem key={article.slug} className="h-full">
                  <ArticleCard article={article} />
                </RevealItem>
              ))}
            </RevealGroup>
          </>
        )}
      </section>
    </>
  )
}
