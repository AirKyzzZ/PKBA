'use client'

import { useState } from 'react'
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { AlertCircle, CheckCircle2, Lock, Mail, Shield } from 'lucide-react'
import type { CartItem } from '@/components/CartContext'
import { Button, ButtonLink } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { formatEuros } from '@/lib/shop-pricing'

type CheckoutFormProps = {
  items: CartItem[]
  total: number
  onSuccess: () => void
  onError: (error: unknown) => void
}

type CustomerData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
}

type OrderData = {
  paymentIntentId: string
  items: CartItem[]
  total: number
  customer: CustomerData
}

const colorLabel = (color: string) => (color === 'white' ? 'Blanc' : color === 'black' ? 'Noir' : color)

export const CheckoutForm = ({ items, total, onSuccess, onError }: CheckoutFormProps) => {
  const stripe = useStripe()
  const elements = useElements()
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')
  const [paymentIntentId, setPaymentIntentId] = useState('')
  const [formData, setFormData] = useState<CustomerData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const sendOrderNotification = async (orderData: OrderData) => {
    try {
      const response = await fetch(`https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ORDER_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: new URLSearchParams({
          type: 'order_notification',
          customer_name: `${formData.firstName} ${formData.lastName}`,
          customer_email: formData.email,
          customer_phone: formData.phone,
          customer_address: formData.address,
          customer_city: formData.city,
          customer_postal_code: formData.postalCode,
          payment_intent_id: orderData.paymentIntentId,
          items_summary: items.map(item =>
            `${item.name} - ${item.color === 'white' ? 'Blanc' : item.color === 'black' ? 'Noir' : item.color} - Taille ${item.size}${item.customization ? ` - Personnalisation: ${item.customization}` : ''} x${item.quantity}`
          ).join('\n'),
          total_amount: total.toFixed(2),
          order_details: JSON.stringify(orderData, null, 2),
          order_date: new Date().toISOString()
        }).toString(),
      })

      if (response.status < 200 || response.status >= 400) {
        console.error('Error sending order notification to Formspree')
      }
    } catch (error) {
      console.error('Error sending order notification:', error)
    }
  }

  const sendOrderConfirmationEmail = async (orderData: OrderData) => {
    try {
      const response = await fetch('/api/send-order-confirmation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Error sending confirmation email:', errorData)
      } else {
        console.log('Order confirmation email sent successfully')
      }
    } catch (error) {
      console.error('Error sending confirmation email:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsProcessing(true)
    setError('')

    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(total * 100),
          currency: 'eur',
          items: items.map(item => ({
            name: item.name,
            color: item.color,
            size: item.size,
            customization: item.customization,
            quantity: item.quantity,
            price: item.price
          }))
        }),
      })

      const { clientSecret } = await response.json()
      if (!response.ok || !clientSecret) {
        throw new Error('Impossible de préparer le paiement, réessayez ou contactez le club.')
      }

      const { error: paymentError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            address: {
              line1: formData.address,
              city: formData.city,
              postal_code: formData.postalCode,
              country: 'FR'
            }
          }
        }
      })

      if (paymentError) {
        setError(paymentError.message || 'Une erreur est survenue lors du paiement.')
      } else if (paymentIntent.status === 'succeeded') {
        setIsSuccess(true)
        setPaymentIntentId(paymentIntent.id)

        const orderData = {
          paymentIntentId: paymentIntent.id,
          items: items,
          total: total,
          customer: formData
        }

        await sendOrderNotification(orderData)

        await sendOrderConfirmationEmail(orderData)

        onSuccess()
      }
    } catch (error) {
      setError(error instanceof Error && error.message.startsWith('Impossible') ? error.message : 'Une erreur est survenue. Veuillez réessayer.')
      onError(error)
    } finally {
      setIsProcessing(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="anim-rise flex flex-col gap-6">
        <div className="flex flex-col items-center gap-4 rounded-card bg-gradient-to-br from-primary via-primary to-primary-night p-8 text-center text-white">
          <span className="anim-pop grid h-16 w-16 place-items-center rounded-full bg-white text-primary">
            <CheckCircle2 size={32} aria-hidden="true" />
          </span>
          <h2 className="font-display text-5xl leading-[0.9] sm:text-6xl">Paiement confirmé !</h2>
          <p className="text-lg font-semibold text-white/90">Votre commande a été payée avec succès</p>
        </div>

        <section className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 font-display text-3xl leading-none">
            <Shield size={22} className="text-primary" aria-hidden="true" />
            Détails du paiement
          </h3>
          <dl className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-sky-50 p-4">
              <dt className="font-semibold">Montant payé</dt>
              <dd className="font-display text-3xl leading-none text-primary">{formatEuros(total)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-concrete p-4">
              <dt className="font-semibold">Articles commandés</dt>
              <dd className="font-semibold">
                {items.length} article{items.length > 1 ? 's' : ''}
              </dd>
            </div>
            <div className="rounded-2xl bg-concrete p-4">
              <dt className="font-semibold">Numéro de transaction</dt>
              <dd className="mt-2 break-all rounded-lg bg-white p-2 font-mono text-xs text-ink-soft">{paymentIntentId}</dd>
            </div>
            <div className="rounded-2xl bg-concrete p-4 text-ink-soft">
              <p>
                <span className="font-semibold text-ink">Client :</span> {formData.firstName} {formData.lastName}
              </p>
              <p>
                <span className="font-semibold text-ink">Email :</span> {formData.email}
              </p>
            </div>
          </dl>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="font-display text-3xl leading-none">Votre commande</h3>
          <ul className="flex flex-col gap-2">
            {items.map((item, index) => (
              <li key={index} className="flex items-center justify-between gap-3 rounded-2xl bg-concrete p-4 text-sm">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-ink-soft">
                    {colorLabel(item.color)}, taille {item.size}
                    {item.customization && `, perso : ${item.customization}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl leading-none">{formatEuros((item.price + (item.customization ? 5 : 0)) * item.quantity)}</p>
                  <p className="text-xs text-ink-muted">x{item.quantity}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex items-start gap-4 rounded-card bg-cream p-5">
          <Mail size={26} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
          <div className="text-sm">
            <h3 className="text-base font-bold">Email de confirmation envoyé !</h3>
            <p className="mt-1 text-ink-soft">Un email de confirmation détaillé avec tous les détails de votre commande a été envoyé à :</p>
            <p className="mt-1 text-base font-bold">{formData.email}</p>
            <p className="mt-2 text-xs text-ink-muted">
              Vérifiez votre boîte de réception (et vos spams si nécessaire). L&apos;email contient tous les détails de votre commande.
            </p>
          </div>
        </section>

        <section className="rounded-card bg-sky-50 p-5">
          <h3 className="font-display text-3xl leading-none">Prochaines étapes</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-soft">
            {[
              <>
                Un <strong className="text-ink">email de confirmation HTML</strong> avec tous les détails a été envoyé à <strong className="text-ink">{formData.email}</strong>
              </>,
              <>
                Vos produits seront préparés et expédiés sous <strong className="text-ink">2-3 jours ouvrés</strong>
              </>,
              <>
                Livraison prévue à votre adresse en <strong className="text-ink">8-10 jours ouvrés</strong>
              </>,
              <>
                Vous recevrez un <strong className="text-ink">numéro de suivi</strong> dès l&apos;expédition
              </>,
            ].map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <p>{step}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-card bg-concrete p-5 text-sm">
          <h3 className="text-base font-bold">Besoin d&apos;aide ?</h3>
          <p className="mt-1 text-ink-soft">Pour toute question sur votre commande, contactez-nous :</p>
          <p className="mt-1">
            <a href="mailto:parkourBA33@gmail.com" className="font-bold underline-offset-2 hover:underline">
              parkourBA33@gmail.com
            </a>
          </p>
          <p className="mt-2 text-xs text-ink-muted">(N&apos;oubliez pas de mentionner votre numéro de transaction)</p>
        </section>

        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
          <ButtonLink href="/boutique" variant="outline">
            Continuer les achats
          </ButtonLink>
        </div>

        <p className="text-center text-xs text-ink-muted">Vous pouvez fermer cette page en toute sécurité. Votre paiement a bien été enregistré.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 font-display text-3xl leading-none">Informations de livraison</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="checkout-firstName" label="Prénom" required>
            <Input
              id="checkout-firstName"
              type="text"
              name="firstName"
              autoComplete="given-name"
              value={formData.firstName}
              onChange={handleInputChange}
              required
              placeholder="ex: Martin"
            />
          </Field>
          <Field id="checkout-lastName" label="Nom" required>
            <Input
              id="checkout-lastName"
              type="text"
              name="lastName"
              autoComplete="family-name"
              value={formData.lastName}
              onChange={handleInputChange}
              required
              placeholder="ex: John"
            />
          </Field>
          <Field id="checkout-email" label="Email" required>
            <Input
              id="checkout-email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="ex: martinjohn@gmail.com"
            />
          </Field>
          <Field id="checkout-phone" label="Téléphone" required>
            <Input
              id="checkout-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleInputChange}
              required
              placeholder="ex: 06 12 34 56 78"
            />
          </Field>
        </div>
        <Field id="checkout-address" label="Adresse" required>
          <Input
            id="checkout-address"
            type="text"
            name="address"
            autoComplete="street-address"
            value={formData.address}
            onChange={handleInputChange}
            required
            placeholder="ex: 123 Rue de la Paix"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="checkout-city" label="Ville" required>
            <Input
              id="checkout-city"
              type="text"
              name="city"
              autoComplete="address-level2"
              value={formData.city}
              onChange={handleInputChange}
              required
              placeholder="ex: Bordeaux"
            />
          </Field>
          <Field id="checkout-postalCode" label="Code postal" required>
            <Input
              id="checkout-postalCode"
              type="text"
              name="postalCode"
              autoComplete="postal-code"
              inputMode="numeric"
              value={formData.postalCode}
              onChange={handleInputChange}
              required
              placeholder="ex: 33000"
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-4 font-display text-3xl leading-none">Paiement sécurisé</legend>
        <div className="rounded-xl border border-ink/25 bg-white px-4 py-4 transition-colors focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15 hover:border-ink/50">
          <CardElement
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: '16px',
                  color: '#0A0A0A',
                  '::placeholder': {
                    color: '#6B6B6B',
                  },
                },
                invalid: {
                  color: '#B91C1C',
                },
              },
            }}
          />
        </div>
        <p className="flex items-center gap-2 text-xs text-ink-muted">
          <Shield size={14} className="text-primary" aria-hidden="true" />
          Paiement sécurisé par Stripe
        </p>
      </fieldset>

      {error && (
        <div role="alert" className="anim-pop flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <Button type="submit" disabled={!stripe || isProcessing} arrow={!isProcessing} className={isProcessing ? 'w-full justify-center' : 'w-full justify-between'}>
        {isProcessing ? (
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Traitement en cours...
          </span>
        ) : (
          <span className="flex items-center gap-2.5">
            <Lock size={16} aria-hidden="true" />
            Payer {formatEuros(total)}
          </span>
        )}
      </Button>
    </form>
  )
}
