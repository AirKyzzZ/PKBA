import Image from 'next/image'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

export type FormuleCardData = {
  id: 'formule1' | 'formule2'
  name: string
  hours: string
  image: string
  features: string[]
  price: string
  priceNote?: string
  stamp: { value: string; label: string }
  featured?: boolean
}

export const FormuleCards = ({ formules }: { formules: FormuleCardData[] }) => (
  <div className="mt-10 grid gap-4 lg:grid-cols-2">
    {formules.map((formule, index) => (
      <Reveal key={formule.id} delay={index * 0.08}>
        <article
          className={cn(
            'lift grid h-full gap-5 rounded-panel p-3 shadow-card sm:grid-cols-[minmax(0,15rem)_1fr] sm:p-4',
            formule.featured ? 'bg-primary text-white' : 'bg-white text-ink',
          )}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-card sm:aspect-auto sm:min-h-[17rem]">
            <Image src={formule.image} alt="" fill sizes="(min-width: 640px) 240px, 100vw" className="object-cover" />
            <span
              className={cn(
                'absolute bottom-3 right-3 grid h-24 w-24 rotate-[-8deg] place-items-center rounded-full text-center shadow-lift',
                formule.featured ? 'bg-white text-primary' : 'bg-primary text-white',
              )}
            >
              <span>
                <span className="block font-display text-3xl leading-none">{formule.stamp.value}</span>
                <span className="block text-[11px] font-semibold">{formule.stamp.label}</span>
              </span>
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 px-2 pb-3 sm:px-0 sm:py-3 sm:pr-4">
            <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', formule.featured ? 'bg-white/15 ring-1 ring-inset ring-white/30' : 'bg-cream')}>
              {formule.hours}
            </span>
            <h3 className="font-display text-5xl leading-[0.9]">{formule.name}</h3>
            <ul className="flex flex-col gap-1.5">
              {formule.features.map((feature) => (
                <li key={feature} className={cn('flex gap-2 text-sm', formule.featured ? 'text-white/85' : 'text-ink-soft')}>
                  <Check size={16} aria-hidden="true" className={cn('mt-0.5 shrink-0', formule.featured ? 'text-sky-300' : 'text-primary')} />
                  {feature}
                </li>
              ))}
            </ul>
            <p className={cn('mt-auto pt-2 font-display text-4xl leading-none', formule.featured ? 'text-white' : 'text-primary')}>{formule.price}</p>
            {formule.priceNote && <p className={cn('text-xs', formule.featured ? 'text-white/75' : 'text-ink-muted')}>{formule.priceNote}</p>}
          </div>
        </article>
      </Reveal>
    ))}
  </div>
)
