'use client'

import { useState, useRef, useCallback, type ChangeEvent, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js'
import emailjs from '@emailjs/browser'
import { Eraser, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input, Textarea } from '@/components/ui/field'

interface DonationFormData {
  nom: string
  prenom: string
  raisonSociale: string
  adresse: string
  codePostal: string
  ville: string
  telephone: string
  email: string
  montant: string
  signature: string | null
}

const Step = ({ index, title, intro, children }: { index: number; title: string; intro?: ReactNode; children: ReactNode }) => (
  <div className="border-t border-ink/10 pt-7 first:border-t-0 first:pt-0">
    <fieldset>
      <legend className="flex items-center gap-3">
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-primary font-display text-lg leading-none text-white">
          {index}
        </span>
        <span className="font-display text-2xl leading-none sm:text-3xl">{title}</span>
      </legend>
      {intro && <p className="mt-2 text-sm text-ink-muted">{intro}</p>}
      <div className="mt-5 grid gap-4">{children}</div>
    </fieldset>
  </div>
)

export const DonationForm = () => {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [signatureData, setSignatureData] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef(false)
  const hasStrokeRef = useRef(false)
  const [currentDate] = useState(new Date().toLocaleDateString('fr-FR'))

  const [formData, setFormData] = useState<DonationFormData>({
    nom: '',
    prenom: '',
    raisonSociale: '',
    adresse: '',
    codePostal: '',
    ville: '',
    telephone: '',
    email: '',
    montant: '',
    signature: null,
  })

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const setupCanvas = useCallback((canvas: HTMLCanvasElement | null) => {
    canvasRef.current = canvas
    if (!canvas) return
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round((canvas.clientWidth || 400) * ratio)
    canvas.height = Math.round((canvas.clientHeight || 200) * ratio)
  }, [])

  const canvasPoint = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget
    const rect = canvas.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left - canvas.clientLeft) * (canvas.width / canvas.clientWidth),
      y: (e.clientY - rect.top - canvas.clientTop) * (canvas.height / canvas.clientHeight),
    }
  }

  const startDrawing = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return
    const canvas = e.currentTarget
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    e.preventDefault()
    canvas.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    const { x, y } = canvasPoint(e)
    ctx.lineWidth = 2 * (canvas.width / canvas.clientWidth)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#1f2937'
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const ctx = e.currentTarget.getContext('2d')
    if (!ctx) return
    const { x, y } = canvasPoint(e)
    ctx.lineTo(x, y)
    ctx.stroke()
    hasStrokeRef.current = true
  }

  const stopDrawing = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    if (hasStrokeRef.current) setSignatureData(e.currentTarget.toDataURL())
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        hasStrokeRef.current = false
        setSignatureData(null)
      }
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      console.error('Stripe not loaded')
      return
    }

    if (!signatureData) {
      alert('Veuillez signer le formulaire')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/create-donation-intent/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(parseFloat(formData.montant) * 100),
          currency: 'eur',
        }),
      })

      const intent = await response.json().catch(() => ({}))
      if (!response.ok || !intent.clientSecret) {
        alert(intent.error || "Le paiement n'a pas pu être préparé. Aucun montant n'a été débité, réessayez.")
        return
      }

      const { error: paymentError } = await stripe.confirmCardPayment(intent.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: `${formData.prenom} ${formData.nom}`,
            email: formData.email,
          },
        },
      })

      if (paymentError) {
        console.error('Payment error:', paymentError)
        alert('Erreur de paiement: ' + paymentError.message)
        return
      }

      const templateParams = {
        to_name: `${formData.prenom} ${formData.nom}`,
        from_name: 'PKBA',
        nom: formData.nom,
        prenom: formData.prenom,
        raison_sociale: formData.raisonSociale,
        adresse: formData.adresse,
        code_postal: formData.codePostal,
        ville: formData.ville,
        telephone: formData.telephone,
        email: formData.email,
        montant: formData.montant,
        date: currentDate,
        signature: signatureData,
      }

      let receiptRequested = true
      try {
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
          templateParams,
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        )
      } catch (emailError) {
        console.error('EmailJS error after successful payment:', emailError)
        receiptRequested = false
      }

      alert(
        receiptRequested
          ? 'Don effectué avec succès! Un reçu vous sera envoyé par email.'
          : `Don effectué avec succès, merci ! Le paiement est bien passé, ne le refaites pas. Nous n'avons pas pu transmettre vos informations pour le reçu fiscal : écrivez à ${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'parkourBA33@gmail.com'} avec votre nom et le montant.`,
      )

      setFormData({
        nom: '',
        prenom: '',
        raisonSociale: '',
        adresse: '',
        codePostal: '',
        ville: '',
        telephone: '',
        email: '',
        montant: '',
        signature: null,
      })
      clearSignature()
    } catch (error) {
      console.error('Error:', error)
      alert(`Une erreur est survenue. Si un débit apparaît sur votre compte, écrivez à ${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'parkourBA33@gmail.com'} avant de réessayer.`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-7">
      <Step index={1} title="Montant du don">
        <div className="rounded-card border-2 border-primary bg-sky-50 p-5 sm:p-6">
          <label htmlFor="don-montant" className="text-sm font-semibold">
            Montant (€) <span aria-hidden="true">*</span>
          </label>
          <div className="mt-2 flex items-baseline gap-3">
            <input
              id="don-montant"
              type="number"
              name="montant"
              inputMode="decimal"
              autoComplete="transaction-amount"
              value={formData.montant}
              onChange={handleInputChange}
              min="1"
              step="0.01"
              required
              placeholder="0"
              className="w-full min-w-0 border-0 border-b-2 border-ink/20 bg-transparent px-0 pb-1 font-display text-6xl leading-none text-primary placeholder:text-primary/30 focus:border-primary focus:outline-none focus:ring-0 sm:text-7xl"
            />
            <span aria-hidden="true" className="font-display text-5xl leading-none text-primary sm:text-6xl">
              €
            </span>
          </div>
        </div>
      </Step>

      <Step index={2} title="Je soussigné(e)">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="don-nom" label="Nom" required>
            <Input id="don-nom" type="text" name="nom" autoComplete="family-name" value={formData.nom} onChange={handleInputChange} required />
          </Field>
          <Field id="don-prenom" label="Prénom" required>
            <Input id="don-prenom" type="text" name="prenom" autoComplete="given-name" value={formData.prenom} onChange={handleInputChange} required />
          </Field>
          <Field id="don-raison-sociale" label="Raison sociale" className="sm:col-span-2">
            <Input
              id="don-raison-sociale"
              type="text"
              name="raisonSociale"
              autoComplete="organization"
              value={formData.raisonSociale}
              onChange={handleInputChange}
            />
          </Field>
          <Field id="don-telephone" label="Téléphone" required>
            <Input id="don-telephone" type="tel" name="telephone" autoComplete="tel" value={formData.telephone} onChange={handleInputChange} required />
          </Field>
          <Field id="don-email" label="Email" required>
            <Input id="don-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange} required />
          </Field>
          <Field id="don-adresse" label="Adresse complète" required className="sm:col-span-2">
            <Textarea
              id="don-adresse"
              name="adresse"
              autoComplete="street-address"
              value={formData.adresse}
              onChange={handleInputChange}
              required
              rows={3}
              className="min-h-0"
            />
          </Field>
          <Field id="don-code-postal" label="Code postal" required>
            <Input
              id="don-code-postal"
              type="text"
              name="codePostal"
              autoComplete="postal-code"
              value={formData.codePostal}
              onChange={handleInputChange}
              required
            />
          </Field>
          <Field id="don-ville" label="Ville" required>
            <Input id="don-ville" type="text" name="ville" autoComplete="address-level2" value={formData.ville} onChange={handleInputChange} required />
          </Field>
        </div>
      </Step>

      <Step index={3} title="Informations légales">
        <div className="rounded-card bg-cream p-5 text-sm leading-relaxed text-ink-soft">
          <p>
            Un reçu vous sera adressé par PKBA afin de vous permettre de bénéficier des dispositions des articles 200, 200 bis et 238 bis du code des Impôts.
          </p>
          <p className="mt-3 font-semibold text-ink">Date: {currentDate}</p>
        </div>
        <div className="grid gap-1.5">
          <p id="don-signature-label" className="text-sm font-semibold">
            Signature <span aria-hidden="true">*</span>
          </p>
          <div className="relative">
            <canvas
              ref={setupCanvas}
              role="img"
              aria-labelledby="don-signature-label"
              aria-describedby="don-signature-hint"
              className="block h-[200px] w-full cursor-crosshair touch-none select-none rounded-xl border border-dashed border-ink/30 bg-white"
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <p id="don-signature-hint" className="text-xs text-ink-muted">
              Signez dans la zone ci-dessus
            </p>
            <button
              type="button"
              onClick={clearSignature}
              className="press inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-ink-soft ring-1 ring-inset ring-ink/20 hover:bg-ink hover:text-white"
            >
              <Eraser size={14} aria-hidden="true" />
              Effacer
            </button>
          </div>
        </div>
      </Step>

      <Step index={4} title="Paiement sécurisé">
        <div className="rounded-xl border border-ink/25 bg-white px-4 py-4">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
        <p className="flex items-center gap-2 text-xs text-ink-muted">
          <Lock size={14} aria-hidden="true" className="shrink-0" />
          Paiement sécurisé par Stripe
        </p>
      </Step>

      <Button type="submit" disabled={isLoading || !signatureData} arrow={!isLoading} className="justify-self-start">
        {isLoading ? 'Traitement en cours...' : 'Effectuer le don'}
      </Button>
    </form>
  )
}
