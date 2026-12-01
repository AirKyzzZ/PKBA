'use client'

import type { ReactNode } from 'react'
import { Check, CheckCircle2, Minus, Plus, Shield, Star, Truck } from 'lucide-react'
import { formatEuros } from '@/lib/shop-pricing'
import { cn } from '@/lib/cn'
import { Badge } from '@/components/ui/badge'
import { Button, ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { ColorChip, SizeChip } from './option-chip'
import { ProductGallery, type GalleryImage, type ProductColor } from './product-gallery'

type SizeOption = { value: string; display: string; sub?: string }

type SizeGroup = { label?: string; sizes: SizeOption[]; gridClassName?: string }

type ProductPageProps = {
  name: string
  tagline: string
  price: number
  compareAt?: { price: string; badge: string }
  description: string
  features: string[]
  images: GalleryImage[]
  colors: { name: ProductColor; label: string; hex: string }[]
  selectedColor: ProductColor
  onColorChange: (color: ProductColor) => void
  sizeGroups: SizeGroup[]
  selectedSize: string
  onSizeChange: (size: string) => void
  sizeNotice?: ReactNode
  customization?: ReactNode
  quantity: number
  onDecrease: () => void
  onIncrease: () => void
  summary: { label: string; value: string }[]
  total: number
  onAddToCart: () => void
  showSuccess: boolean
  sizeGuide: ReactNode
}

const BENEFITS = [
  { icon: Shield, title: 'Paiement sécurisé', text: 'Paiement 100% sécurisé avec Stripe' },
  { icon: Truck, title: 'Expédition', text: 'Expédition sous 3 à 5 jours ouvrés, en France métropolitaine' },
  { icon: Star, title: 'Qualité garantie', text: 'Produits officiels PKBA de qualité premium' },
]

const OptionGroup = ({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) => (
  <div role="group" aria-label={title} className="flex flex-col gap-3">
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-sm font-bold">{title}</h3>
      {aside}
    </div>
    {children}
  </div>
)

export const ProductPage = ({
  name,
  tagline,
  price,
  compareAt,
  description,
  features,
  images,
  colors,
  selectedColor,
  onColorChange,
  sizeGroups,
  selectedSize,
  onSizeChange,
  sizeNotice,
  customization,
  quantity,
  onDecrease,
  onIncrease,
  summary,
  total,
  onAddToCart,
  showSuccess,
  sizeGuide,
}: ProductPageProps) => (
  <>
    <PageHero
      crumb="Boutique"
      title={name}
      intro={tagline}
      className="lg:min-h-[30rem]"
      actions={
        <>
          <ButtonLink href="#acheter" variant="light">
            Choisir ma taille
          </ButtonLink>
          <ButtonLink href="/boutique" variant="dark">
            Toute la boutique
          </ButtonLink>
        </>
      }
    />

    <section id="acheter" className="mx-auto grid max-w-[84rem] scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-6 px-4 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-10 lg:py-24">
      <div className="min-w-0 lg:sticky lg:top-28">
        <ProductGallery images={images} selectedColor={selectedColor} />
      </div>

      <div className="flex flex-col gap-8 rounded-panel bg-white p-5 shadow-card sm:p-8">
        <div className="flex flex-col gap-4">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <span className="font-display text-6xl leading-none text-primary">{formatEuros(price)}</span>
            {compareAt && (
              <>
                <span className="text-lg text-ink-muted line-through">{compareAt.price}</span>
                <Badge tone="primary">{compareAt.badge}</Badge>
              </>
            )}
          </p>
          <p className="text-pretty leading-relaxed text-ink-soft">{description}</p>
          <ul className="flex flex-col gap-2.5 text-sm">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-7 border-t border-concrete-line pt-7">
          <OptionGroup title="Couleur">
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <ColorChip key={color.name} hex={color.hex} selected={selectedColor === color.name} onClick={() => onColorChange(color.name)}>
                  {color.label}
                </ColorChip>
              ))}
            </div>
          </OptionGroup>

          <OptionGroup title="Taille" aside={<a href="#guide-tailles" className="text-xs font-semibold text-primary underline-offset-2 hover:underline">Guide des tailles</a>}>
            {sizeNotice}
            {sizeGroups.map((group, index) => (
              <div key={group.label ?? index} className="flex flex-col gap-2">
                {group.label && <p className="text-xs font-semibold text-ink-muted">{group.label}</p>}
                <div className={cn('grid grid-cols-3 gap-2 sm:grid-cols-4', group.gridClassName)}>
                  {group.sizes.map((size) => (
                    <SizeChip key={size.value} selected={selectedSize === size.value} onClick={() => onSizeChange(size.value)}>
                      <span>{size.display}</span>
                      {size.sub && <span className="text-[11px] font-medium opacity-75">{size.sub}</span>}
                    </SizeChip>
                  ))}
                </div>
              </div>
            ))}
          </OptionGroup>

          {customization}

          <OptionGroup title="Quantité">
            <div className="flex w-fit items-center gap-1 rounded-full bg-sky-50 p-1">
              <button
                type="button"
                onClick={onDecrease}
                aria-label="Diminuer la quantité"
                className="press grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-card hover:text-primary"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span aria-live="polite" className="w-12 text-center font-display text-2xl leading-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={onIncrease}
                aria-label="Augmenter la quantité"
                className="press grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-card hover:text-primary"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
          </OptionGroup>
        </div>

        <div className="flex flex-col gap-4">
          <dl className="flex flex-col gap-2 rounded-card bg-sky-50 p-5 text-sm">
            {summary.map((line) => (
              <div key={line.label} className="flex items-center justify-between gap-3">
                <dt className="text-ink-soft">{line.label}</dt>
                <dd className="font-semibold">{line.value}</dd>
              </div>
            ))}
            <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-sky-200 pt-3">
              <dt className="font-bold">Total</dt>
              <dd className="font-display text-4xl leading-none text-primary">{formatEuros(total)}</dd>
            </div>
          </dl>

          <Button onClick={onAddToCart} disabled={!selectedSize} className="w-full justify-between">
            Ajouter au panier
          </Button>

          <div aria-live="polite">
            {showSuccess && (
              <p role="status" className="anim-pop flex items-center gap-2.5 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white">
                <CheckCircle2 size={18} aria-hidden="true" />
                Produit ajouté au panier !
              </p>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm">
            <Truck size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="font-bold">Livraison rapide</p>
              <p className="text-ink-soft">Expédition sous 3 à 5 jours ouvrés. Frais de livraison : 4,99 €</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="guide-tailles" className="mx-auto max-w-[84rem] scroll-mt-24 px-4 pb-16 sm:px-8 lg:pb-24">
      <SectionHeading eyebrow="Mesures en cm" title="Guide des tailles" />
      <Reveal className="mt-10 flex flex-col gap-6">{sizeGuide}</Reveal>
    </section>

    <section className="mx-auto max-w-[84rem] px-4 pb-16 sm:px-8 lg:pb-24">
      <RevealGroup className="grid gap-4 md:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <RevealItem key={benefit.title} className="flex items-start gap-4 rounded-card bg-white p-6 shadow-card">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sky-50 text-primary">
              <benefit.icon size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl leading-none">{benefit.title}</h3>
              <p className="mt-1.5 text-sm text-ink-soft">{benefit.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  </>
)
