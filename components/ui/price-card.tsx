import { Check } from 'lucide-react'
import { ButtonLink } from './button'
import { cn } from '@/lib/cn'

type PriceCardProps = {
  label: string
  ages: string
  price: number
  unit?: string
  features: string[]
  href: string
  cta?: string
  featured?: boolean
  tone?: 'white' | 'cream'
}

export const PriceCard = ({ label, ages, price, unit = '/ an', features, href, cta = 'Se préinscrire', featured = false, tone = 'white' }: PriceCardProps) => (
  <article
    className={cn(
      'lift flex w-full flex-col gap-6 rounded-card p-6 sm:p-7',
      featured ? 'bg-primary text-white shadow-lift' : tone === 'cream' ? 'bg-cream text-ink' : 'bg-white text-ink shadow-card',
    )}
  >
    <header className="flex items-center justify-between gap-3">
      <h3 className="text-base font-bold">{label}</h3>
      <span className={cn('rounded-full px-2.5 py-1 text-xs font-semibold', featured || tone === 'cream' ? 'bg-white text-primary' : 'bg-sky-50 text-primary')}>
        {ages}
      </span>
    </header>
    <p className="flex items-baseline gap-2">
      <span className={cn('font-display text-6xl leading-none', featured ? 'text-white' : 'text-primary')}>{price}&nbsp;€</span>
      <span className={cn('text-sm', featured ? 'text-white/80' : 'text-ink-muted')}>{unit}</span>
    </p>
    <ul className="flex flex-col gap-2.5 text-sm">
      {features.map((feature) => (
        <li key={feature} className="flex items-center gap-2.5">
          <span className={cn('grid h-5 w-5 place-items-center rounded-full', featured ? 'bg-white text-primary' : 'bg-primary text-white')}>
            <Check size={12} strokeWidth={3} aria-hidden="true" />
          </span>
          {feature}
        </li>
      ))}
    </ul>
    <ButtonLink href={href} variant={featured ? 'light' : 'primary'} className="mt-auto self-start">
      {cta}
    </ButtonLink>
  </article>
)
