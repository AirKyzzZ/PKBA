import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { PageHero } from '@/components/ui/page-hero'

export type LegalSection = {
  id: string
  title: string
  content: ReactNode
}

type LegalPageProps = {
  crumb: string
  title: ReactNode
  intro: ReactNode
  sections: LegalSection[]
  actions?: ReactNode
  children?: ReactNode
}

const PROSE = [
  'text-[15.5px] leading-[1.75] text-ink-soft sm:text-base',
  '[&_strong]:font-semibold [&_strong]:text-ink',
  '[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4',
  '[&_h3]:mb-1.5 [&_h3]:mt-6 [&_h3]:font-bold [&_h3]:text-ink [&_h3:first-child]:mt-0',
  '[&_p+p]:mt-4',
  '[&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-primary',
  '[&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_ol]:marker:font-semibold [&_ol]:marker:text-primary',
].join(' ')

const number = (index: number) => String(index + 1).padStart(2, '0')

const TocLinks = ({ sections }: { sections: LegalSection[] }) => (
  <ol className="flex flex-col gap-0.5">
    {sections.map((section, index) => (
      <li key={section.id}>
        <a
          href={`#${section.id}`}
          className="flex gap-3 rounded-xl px-3 py-2 text-sm text-ink-soft transition-colors duration-150 hover:bg-sky-50 hover:text-primary"
        >
          <span className="font-display text-primary/70">{number(index)}</span>
          <span>{section.title}</span>
        </a>
      </li>
    ))}
  </ol>
)

export const LegalPage = ({ crumb, title, intro, sections, actions, children }: LegalPageProps) => {
  const withToc = sections.length > 3
  return (
    <>
      <PageHero
        crumb={crumb}
        title={title}
        intro={intro}
        actions={actions}
        className="sm:pb-12 lg:min-h-0 lg:grid-cols-1 [&_h1]:text-balance [&_h1]:text-[clamp(2.75rem,7vw,5.5rem)]"
      />
      <div className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
        <div className={withToc ? 'grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12' : 'mx-auto max-w-4xl'}>
          {withToc && (
            <>
              <aside className="hidden lg:block">
                <nav aria-label="Sommaire" className="sticky top-28 rounded-card bg-white p-4 shadow-card">
                  <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">Sommaire</p>
                  <TocLinks sections={sections} />
                </nav>
              </aside>
              <details className="group rounded-card bg-white shadow-card lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  Sommaire
                  <ChevronDown size={18} aria-hidden="true" className="transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <nav aria-label="Sommaire" className="px-2 pb-3">
                  <TocLinks sections={sections} />
                </nav>
              </details>
            </>
          )}
          <div className="flex min-w-0 flex-col gap-8">
            <div className="rounded-panel bg-white px-5 py-8 shadow-card sm:px-12 sm:py-12">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-28 border-t border-concrete-line py-8 first:border-t-0 first:pt-0 last:pb-0 sm:py-10"
                >
                  <div className="flex items-baseline gap-4">
                    <span aria-hidden="true" className="font-display text-xl text-primary">
                      {number(index)}
                    </span>
                    <h2 id={`${section.id}-title`} className="font-display text-balance text-[clamp(1.75rem,3.5vw,2.25rem)] leading-[0.95]">
                      {section.title}
                    </h2>
                  </div>
                  <div className={`mt-4 max-w-[68ch] ${PROSE}`}>{section.content}</div>
                </section>
              ))}
            </div>
            {children}
          </div>
        </div>
      </div>
    </>
  )
}
