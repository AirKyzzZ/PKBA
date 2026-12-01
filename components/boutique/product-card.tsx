'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Palette, Ruler, Sparkles, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export type ShopProduct = {
  id: number
  name: string
  price: number
  originalPrice: number
  image: string
  description: string
  features: string[]
  colors: string[]
  sizes: string[]
  customization: boolean
  available: boolean
  href: string
}

export const ProductCard = ({ product }: { product: ShopProduct }) => {
  const discount = product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0
  const body = (
    <>
      <div className="relative m-2 aspect-[5/4] overflow-hidden rounded-[1.1rem] bg-concrete">
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount > 0 && <Badge tone="primary">-{discount}%</Badge>}
          {product.customization && (
            <Badge tone="white" className="gap-1">
              <Sparkles size={12} aria-hidden="true" />
              Personnalisable
            </Badge>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 pt-3 sm:p-6 sm:pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-3xl leading-[0.95]">{product.name}</h3>
          <span className="mt-1 flex shrink-0 gap-0.5 text-primary" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={13} className="fill-current" />
            ))}
          </span>
        </div>
        <p className="text-pretty text-sm leading-relaxed text-ink-soft">{product.description}</p>
        <ul className="flex flex-col gap-1.5 text-sm text-ink-soft">
          {product.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1.5 text-xs text-ink-muted">
          <p className="flex items-center gap-2">
            <Palette size={14} aria-hidden="true" />
            Couleurs: {product.colors.slice(0, 2).join(', ')}
            {product.colors.length > 2 && '...'}
          </p>
          <p className="flex items-center gap-2">
            <Ruler size={14} aria-hidden="true" />
            Tailles: {product.sizes.slice(0, 6).join(', ')}
            {product.sizes.length > 6 ? '...' : ''}
          </p>
        </div>
        <div className="mt-auto flex flex-col items-start gap-4 border-t border-concrete-line pt-4">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-5xl leading-none text-primary">{product.price}€</span>
            {discount > 0 && <span className="text-sm text-ink-muted line-through">{product.originalPrice}€</span>}
          </p>
          <span className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-ink pl-4 pr-1 text-sm font-semibold text-white transition-colors group-hover:bg-primary">
            {product.available ? 'Acheter maintenant' : 'Bientôt disponible'}
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-primary transition-transform duration-200 group-hover:rotate-45 group-hover:bg-white group-hover:text-primary">
              <ArrowUpRight size={16} strokeWidth={2.25} />
            </span>
          </span>
        </div>
      </div>
    </>
  )

  const shell = 'lift group flex h-full flex-col overflow-hidden rounded-card bg-white text-left shadow-card'

  if (!product.available) {
    return (
      <button type="button" onClick={() => alert('Ce produit sera bientôt disponible !')} className={shell}>
        {body}
      </button>
    )
  }

  return (
    <Link href={product.href} className={shell}>
      {body}
    </Link>
  )
}
