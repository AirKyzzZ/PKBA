'use client'

import Image from 'next/image'
import { CreditCard, Shield, Star, Truck } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/lib/cn'
import { ProductCard, type ShopProduct } from './product-card'

const PRODUCTS: ShopProduct[] = [
  {
    id: 1,
    name: 'T-shirt officiel PKBA',
    price: 19.99,
    originalPrice: 24.99,
    image: '/images/mockups/tshirt/front_white.webp',
    description: 'T-shirt officiel du club PKBA, design exclusif haute qualité pour les performances sportives et le confort.',
    features: ['100% coton premium', 'Design exclusif PKBA', 'Haute qualité pour performances sportives', 'Confort optimal'],
    colors: ['Blanc', 'Noir'],
    sizes: ['5-6', '7-8', '9-11', '12-13', 'S', 'M', 'L', 'XL', '2XL'],
    customization: true,
    available: true,
    href: '/boutique/tshirt',
  },
  {
    id: 2,
    name: 'Sweat à capuche PKBA',
    price: 49.99,
    originalPrice: 49.99,
    image: '/images/mockups/hoodie/front-black.webp',
    description:
      'Le sweat à capuche officiel PKBA, parfait pour vos entraînements et vos moments de détente. Confort absolu et style unique pour représenter fièrement votre club.',
    features: ['Design exclusif PKBA', 'Confort optimal toute saison', '100% coton extérieur', 'Idéal entraînement et quotidien'],
    colors: ['Noir', 'Blanc'],
    sizes: ['4', '6', '8', '10', '12', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    customization: false,
    available: true,
    href: '/boutique/hoodie',
  },
  {
    id: 3,
    name: 'Short athlétique PKBA',
    price: 34.99,
    originalPrice: 34.99,
    image: '/images/mockups/shorts/shorts-front.webp',
    description:
      "Le short officiel PKBA conçu pour la performance. Liberté de mouvement maximale pour vos entraînements de parkour les plus intenses sur le Bassin d'Arcachon.",
    features: ['Design exclusif PKBA', 'Polyester recyclé écoresponsable', 'Séchage ultra-rapide', 'Parfait pour le parkour'],
    colors: ['Blanc'],
    sizes: ['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'],
    customization: false,
    available: true,
    href: '/boutique/shorts',
  },
]

const BENEFITS = [
  { icon: Shield, title: 'Paiement sécurisé', description: 'Stripe - Protection des données' },
  { icon: Star, title: 'Qualité garantie', description: 'Produits officiels PKBA' },
  { icon: CreditCard, title: 'Retours faciles', description: "30 jours pour changer d'avis" },
  { icon: Truck, title: 'Livraison rapide', description: '8-10 jours ouvrés' },
]

const STEPS = [
  { title: 'Choisissez votre T-shirt', text: 'Sélectionnez la couleur qui vous plaît' },
  { title: 'Personnalisez', text: "Ajoutez le nom de l'athlète (optionnel)" },
  { title: 'Commande sécurisée', text: 'Paiement Stripe et livraison rapide' },
]

const DELIVERY = [
  { icon: Truck, text: 'Livraison 3-5 jours ouvrés' },
  { icon: Shield, text: 'Paiement 100% sécurisé' },
  { icon: Star, text: 'Qualité premium garantie' },
]

const HERO_CARDS = [
  { src: '/images/mockups/hoodie/front-black.webp', className: 'left-0 top-[6%] w-[52%] -rotate-6', delay: 150 },
  { src: '/images/mockups/shorts/shorts-front.webp', className: 'bottom-[2%] right-0 w-[46%] rotate-6', delay: 250 },
  { src: '/images/mockups/tshirt/front_white.webp', className: 'left-[24%] top-[24%] w-[54%] -rotate-1', delay: 350 },
]

const HeroVisual = () => (
  <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[32rem]">
    <div className="anim-fade absolute inset-[8%] rounded-full border-2 border-dashed border-white/40 bg-white/5" />
    {HERO_CARDS.map((card) => (
      <div
        key={card.src}
        className={cn('anim-rise absolute aspect-square overflow-hidden rounded-card bg-white p-2 shadow-lift', card.className)}
        style={{ animationDelay: `${card.delay}ms` }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.1rem]">
          <Image src={card.src} alt="" fill priority sizes="(min-width: 1024px) 16rem, 50vw" className="object-cover" />
        </div>
      </div>
    ))}
  </div>
)

export const BoutiquePage = () => (
  <>
    <PageHero
      crumb="Boutique"
      title="Boutique officielle PKBA"
      intro="Découvrez notre collection officielle PKBA : T-shirts personnalisables, sweats à capuche et shorts athlétiques. Affichez fièrement vos couleurs !"
      actions={
        <>
          <ButtonLink href="#produits" variant="light">
            Voir les produits
          </ButtonLink>
          <ButtonLink href="#personnalisation" variant="dark">
            Personnalisation
          </ButtonLink>
        </>
      }
      visual={<HeroVisual />}
    />

    <section className="mx-auto max-w-[84rem] px-4 pt-6 sm:px-8">
      <RevealGroup className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {BENEFITS.map((benefit) => (
          <RevealItem key={benefit.title} className="flex flex-col gap-3 rounded-card bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky-50 text-primary">
              <benefit.icon size={20} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold">{benefit.title}</h2>
              <p className="mt-0.5 text-xs text-ink-soft">{benefit.description}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>

    <section id="produits" className="mx-auto max-w-[84rem] scroll-mt-24 px-4 py-16 sm:px-8 lg:py-24">
      <SectionHeading eyebrow="La collection" title="Nos produits" intro="Collection officielle PKBA, qualité premium et design exclusif." />
      <RevealGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <RevealItem key={product.id} className="h-full">
            <ProductCard product={product} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>

    <section id="personnalisation" className="scroll-mt-24 px-3 pb-16 sm:px-5 lg:pb-24">
      <div className="mx-auto grid max-w-[84rem] gap-10 rounded-panel bg-cream p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-14 lg:p-14">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="T-shirt uniquement"
            title="Personnalisation disponible"
            intro="Ajoutez le nom de l'athlète sur votre T-shirt pour un look unique et personnalisé ! (Personnalisation disponible uniquement pour le T-shirt)"
            className="md:grid-cols-1 md:gap-5"
          />
          <div>
            <h3 className="font-display text-3xl leading-none">Comment ça marche ?</h3>
            <RevealGroup as="li" className="mt-5 grid gap-3 sm:grid-cols-3">
              {STEPS.map((step, index) => (
                <RevealItem as="li" key={step.title} className="flex flex-col gap-3 rounded-card bg-white p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-display text-xl leading-none text-white">{index + 1}</span>
                  <div>
                    <p className="font-bold">{step.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{step.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
        <Reveal className="flex flex-col gap-5 rounded-card bg-white p-6 shadow-card sm:p-8">
          <h3 className="font-display text-3xl leading-none">Informations de livraison</h3>
          <ul className="flex flex-col gap-3 text-ink-soft">
            {DELIVERY.map((item) => (
              <li key={item.text} className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-50 text-primary">
                  <item.icon size={18} aria-hidden="true" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
          <ButtonLink href="/boutique/tshirt" className="self-start">
            Personnaliser mon T-shirt
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  </>
)
