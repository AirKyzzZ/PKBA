'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { Minus, Plus, Shield, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { useCart } from '@/components/CartContext'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { formatEuros, roundEuros } from '@/lib/shop-pricing'
import { CheckoutForm } from './checkout-form'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

const colorLabel = (color: string) => (color === 'white' ? 'Blanc' : color === 'black' ? 'Noir' : color)

const InfoList = ({ icon: Icon, title, lines }: { icon: typeof Truck; title: string; lines: string[] }) => (
  <div className="rounded-card bg-white p-6 shadow-card">
    <h3 className="flex items-center gap-3 font-display text-2xl leading-none">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky-50 text-primary">
        <Icon size={18} aria-hidden="true" />
      </span>
      {title}
    </h3>
    <ul className="mt-4 flex flex-col gap-2 text-sm text-ink-soft">
      {lines.map((line) => (
        <li key={line} className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          {line}
        </li>
      ))}
    </ul>
  </div>
)

export const CheckoutPage = () => {
  const { items: cartItems, isLoaded, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()
  const router = useRouter()
  const [, setIsProcessing] = useState(false)
  const [completedOrder, setCompletedOrder] = useState<{ items: typeof cartItems; subtotal: number } | null>(null)

  const shippingCost = 4.99
  const items = completedOrder?.items ?? cartItems
  const subtotal = completedOrder?.subtotal ?? getTotalPrice()
  const total = roundEuros(subtotal + shippingCost)

  useEffect(() => {
    if (isLoaded && items.length === 0 && !completedOrder) {
      router.push('/boutique')
    }
  }, [isLoaded, items, completedOrder, router])

  if (items.length === 0) {
    return (
      <section className="px-3 pt-28 sm:px-5 sm:pt-36">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-panel bg-white p-8 text-center shadow-card sm:p-12">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-sky-50 text-primary">
            <ShoppingBag size={30} aria-hidden="true" />
          </span>
          <h1 className="font-display text-4xl leading-[0.9] sm:text-5xl">Votre panier est vide</h1>
          <p className="text-pretty text-ink-soft">Ajoutez des produits à votre panier pour continuer</p>
          <Button onClick={() => router.push('/boutique')}>Retourner à la boutique</Button>
        </div>
      </section>
    )
  }

  return (
    <>
      <PageHero
        crumb="Panier"
        title="Finaliser votre commande"
        intro="Récapitulatif de votre panier et informations de livraison"
        className="lg:min-h-[26rem]"
      />

      <section className="mx-auto grid max-w-[84rem] grid-cols-[minmax(0,1fr)] gap-6 px-4 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-panel bg-white shadow-card">
            <h2 className="px-5 pt-6 font-display text-4xl leading-[0.9] sm:px-8 sm:pt-8">
              Votre panier ({items.length} article{items.length > 1 ? 's' : ''})
            </h2>
            <ul className="mt-4 flex flex-col px-3 sm:px-6">
              {items.map((item, index) => (
                <li key={index} className="flex items-center gap-4 border-b border-concrete-line px-2 py-4 last:border-b-0">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-concrete">
                    <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold leading-snug">{item.name}</h3>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      Couleur: {colorLabel(item.color)} | Taille: {item.size}
                      {item.customization && ` | Personnalisation: ${item.customization}`}
                    </p>
                    <div className="mt-2 flex w-fit items-center gap-1 rounded-full bg-sky-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Diminuer la quantité, ${item.name}`}
                        className="press grid h-8 w-8 place-items-center rounded-full bg-white text-ink shadow-card hover:text-primary"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Augmenter la quantité, ${item.name}`}
                        className="press grid h-8 w-8 place-items-center rounded-full bg-white text-ink shadow-card hover:text-primary"
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-display text-2xl leading-none">{formatEuros((item.price + (item.customization ? 5 : 0)) * item.quantity)}</p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Retirer ${item.name} du panier`}
                      className="press grid h-9 w-9 place-items-center rounded-full text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="m-2 rounded-[1.6rem] bg-sky-50 p-5 sm:p-6">
              <h3 className="text-sm font-bold">Récapitulatif de la commande</h3>
              <dl className="mt-3 flex flex-col gap-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-soft">Sous-total</dt>
                  <dd className="font-semibold">{formatEuros(subtotal)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-soft">Livraison</dt>
                  <dd className="font-semibold">{formatEuros(shippingCost)}</dd>
                </div>
                <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-sky-200 pt-3">
                  <dt className="font-bold">Total</dt>
                  <dd className="font-display text-4xl leading-none text-primary">{formatEuros(total)}</dd>
                </div>
              </dl>
            </div>
          </div>

          <InfoList
            icon={Truck}
            title="Informations de livraison"
            lines={['Livraison en 8-10 jours ouvrés', `Frais de livraison: ${formatEuros(shippingCost)} (obligatoire)`, 'Suivi de commande par email', 'Retours acceptés sous 30 jours']}
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-panel bg-white p-5 shadow-card sm:p-8">
            <p className="mb-6 text-sm text-ink-muted">Les champs marqués d&apos;un * sont obligatoires.</p>
            <Elements stripe={stripePromise} options={{ locale: 'fr' }}>
              <CheckoutForm
                items={items}
                total={total}
                onSuccess={() => {
                  setCompletedOrder({ items: cartItems, subtotal })
                  clearCart()
                }}
                onError={(error) => {
                  console.error('Payment error:', error)
                  setIsProcessing(false)
                }}
              />
            </Elements>
          </div>

          <InfoList
            icon={Shield}
            title="Paiement sécurisé"
            lines={['Paiement 100% sécurisé avec Stripe', 'Vos données sont protégées', 'Aucune information bancaire stockée', 'Support client disponible']}
          />
        </div>
      </section>
    </>
  )
}
