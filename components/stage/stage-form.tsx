'use client'

import { useCallback, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { AlertCircle, Check, Eraser } from 'lucide-react'
import { DEFAULT_STAGE_ID, FORMULES, STAGES, formule2PriceLabel, getStageById, getStageFirstDay, type StageId } from '@/content/stages'
import { computeStageTotals } from '@/lib/stage-pricing'
import { formatWeekLabel, isMinorOn, parseFormuleId, validateStageInscription } from '@/lib/stage-inscription'
import { formatHours } from '@/lib/stage-display'
import { ageOn, isValidIsoDate, toLocalIsoDate } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Checkbox, Field, Input, Select } from '@/components/ui/field'
import { cn } from '@/lib/cn'

type Guardian = {
  title: string
  lastName: string
  firstName: string
  phone: string
  email: string
}
type GuardianKey = 'legalGuardian1' | 'legalGuardian2'
type FormuleValue = '' | 'formule1' | 'formule2'

const EMPTY_GUARDIAN: Guardian = {
  title: '',
  lastName: '',
  firstName: '',
  phone: '',
  email: '',
}

const ADHESION_TYPES = [
  { value: 'ancien', label: 'Ancien Adhérent', display: 'Ancien adhérent' },
  { value: 'nouveau', label: 'Nouvel Adhérent', display: 'Nouvel adhérent' },
  {
    value: 'autre_club',
    label: "En provenance d'un autre club",
    display: "Vient d'un autre club",
  },
]

const emptyForm = (stageId: StageId) => ({
  selectedStage: stageId,
  firstName: '',
  lastName: '',
  birthDate: '',
  gender: '',
  adhesionType: [] as string[],
  otherClub: '',
  address: '',
  postalCode: '',
  city: '',
  phone: '',
  email: '',
  legalGuardian1: { ...EMPTY_GUARDIAN },
  legalGuardian2: { ...EMPTY_GUARDIAN },
  emergencyContact: { name: '', phone: '' },
  imageRights: false,
  termsAccepted: false,
  selectedFormule: '' as FormuleValue,
  selectedDates: [] as string[],
  signature: '',
  signatureDate: '',
})

const Step = ({ index, title, intro, children }: { index: number; title: string; intro?: ReactNode; children: ReactNode }) => (
  <div className="border-t border-ink/10 pt-7 first:border-t-0 first:pt-0">
    <fieldset>
      <legend className="flex items-center gap-3">
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-primary font-display text-lg normal-case leading-none text-white">
          {index}
        </span>
        <span className="font-display text-2xl leading-none sm:text-3xl">{title}</span>
      </legend>
      {intro && <p className="mt-2 text-sm text-ink-muted">{intro}</p>}
      <div className="mt-5 grid gap-4">{children}</div>
    </fieldset>
  </div>
)

const Choice = ({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: ReactNode; className?: string }) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={onClick}
    className={cn(
      'press relative rounded-2xl border-2 p-4 text-left',
      selected ? 'border-primary bg-sky-50' : 'border-ink/15 bg-white hover:border-primary/50',
      className,
    )}
  >
    {selected && (
      <span aria-hidden="true" className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-primary text-white">
        <Check size={14} strokeWidth={3} />
      </span>
    )}
    {children}
  </button>
)

type StageFormProps = {
  stageIds: StageId[]
  onSuccess: (stageId: StageId, dates: string[]) => void
}

export const StageForm = ({ stageIds, onSuccess }: StageFormProps) => {
  const initialStage = stageIds[0] ?? DEFAULT_STAGE_ID
  const [formData, setFormData] = useState(() => emptyForm(initialStage))
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef(false)
  const hasStrokeRef = useRef(false)

  const currentStage = useMemo(() => getStageById(formData.selectedStage), [formData.selectedStage])
  const stageWeeks = useMemo(() => {
    const weeks = new Map<number, typeof currentStage.days>()
    for (const day of currentStage.days) weeks.set(day.weekIndex, [...(weeks.get(day.weekIndex) ?? []), day])
    return Array.from(weeks.values())
  }, [currentStage])

  const update = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setFormData((prev) => ({ ...prev, [key]: value }))

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target
    const next = type === 'checkbox' ? (event.target as HTMLInputElement).checked : value
    setFormData((prev) => ({ ...prev, [name]: next }))
  }

  const handleGuardianChange = (key: GuardianKey, field: keyof Guardian, value: string) =>
    setFormData((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: value },
    }))

  const toggleAdhesion = (label: string) =>
    setFormData((prev) => ({
      ...prev,
      adhesionType: prev.adhesionType.includes(label) ? prev.adhesionType.filter((item) => item !== label) : [...prev.adhesionType, label],
    }))

  const isFullWeek = (dates: string[]) => dates.every((date) => formData.selectedDates.includes(date))

  const toggleDate = (date: string) =>
    setFormData((prev) => ({
      ...prev,
      selectedDates: prev.selectedDates.includes(date) ? prev.selectedDates.filter((item) => item !== date) : [...prev.selectedDates, date],
    }))

  const toggleWeek = (dates: string[]) =>
    setFormData((prev) => {
      const all = dates.every((date) => prev.selectedDates.includes(date))
      return {
        ...prev,
        selectedDates: all ? prev.selectedDates.filter((date) => !dates.includes(date)) : Array.from(new Set([...prev.selectedDates, ...dates])),
      }
    })

  const setupCanvas = useCallback((canvas: HTMLCanvasElement | null) => {
    canvasRef.current = canvas
    if (!canvas) return
    // capped so the PNG stays under the server's SIGNATURE_MAX_LEN
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round((canvas.clientWidth || 400) * ratio)
    canvas.height = Math.round((canvas.clientHeight || 150) * ratio)
  }, [])

  const canvasPoint = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget
    const rect = canvas.getBoundingClientRect()
    return {
      x: (event.clientX - rect.left - canvas.clientLeft) * (canvas.width / canvas.clientWidth),
      y: (event.clientY - rect.top - canvas.clientTop) * (canvas.height / canvas.clientHeight),
    }
  }

  const startDrawing = (event: PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0) return
    const canvas = event.currentTarget
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    event.preventDefault()
    canvas.setPointerCapture(event.pointerId)
    isDrawingRef.current = true
    const { x, y } = canvasPoint(event)
    ctx.lineWidth = 2 * (canvas.width / canvas.clientWidth)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#0A0A0A'
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const ctx = event.currentTarget.getContext('2d')
    if (!ctx) return
    const { x, y } = canvasPoint(event)
    ctx.lineTo(x, y)
    ctx.stroke()
    hasStrokeRef.current = true
  }

  const stopDrawing = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    if (!hasStrokeRef.current) return
    const signature = event.currentTarget.toDataURL()
    setFormData((prev) => ({
      ...prev,
      signature,
      signatureDate: prev.signatureDate || toLocalIsoDate(),
    }))
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    hasStrokeRef.current = false
    setFormData((prev) => ({ ...prev, signature: '', signatureDate: '' }))
  }

  const hasValidBirthDate = isValidIsoDate(formData.birthDate)
  const isMinor = hasValidBirthDate && isMinorOn(formData.birthDate, toLocalIsoDate())
  const selectedFormuleId = parseFormuleId(formData.selectedFormule)
  const minAge = FORMULES[selectedFormuleId ?? 2].minAge
  const ageReferenceDay = [...formData.selectedDates].sort()[0] ?? getStageFirstDay(currentStage)
  const isTooYoung = hasValidBirthDate && ageOn(formData.birthDate, ageReferenceDay) < minAge
  const pricing = computeStageTotals(currentStage, formData.selectedDates)
  const weekPriceApplied = currentStage.weekDiscount && stageWeeks.some((week) => week.length === 5 && isFullWeek(week.map((day) => day.date)))
  const otherClubLabel = ADHESION_TYPES[2].label

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const check = validateStageInscription(formData, toLocalIsoDate())
    if (!check.ok) {
      setError(check.message)
      return
    }
    setIsSubmitting(true)
    setError('')
    try {
      const response = await fetch('/api/submit-inscription/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        onSuccess(formData.selectedStage, formData.selectedDates)
        setFormData(emptyForm(stageIds[0] ?? DEFAULT_STAGE_ID))
        clearSignature()
        return
      }
      const errorData = await response.json().catch(() => ({}))
      setError(errorData.message || "Une erreur est survenue lors de l'envoi de l'inscription. Veuillez réessayer.")
    } catch {
      setError("Une erreur est survenue lors de l'envoi de l'inscription. Veuillez réessayer.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const submitLabel = isTooYoung ? `Âge minimum ${minAge} ans requis` : !formData.signature ? 'Signature requise' : "Envoyer l'inscription"

  return (
    <form onSubmit={handleSubmit} className="grid gap-8">
      <Step index={1} title="Le stage">
        {stageIds.length > 1 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {stageIds.map((stageId) => {
              const stage = STAGES[stageId]
              return (
                <Choice
                  key={stageId}
                  selected={formData.selectedStage === stageId}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      selectedStage: stageId,
                      selectedDates: [],
                    }))
                  }
                >
                  <span className="block font-semibold">{stage.fullLabel}</span>
                  <span className="mt-1 block text-sm text-ink-muted">{stage.period}</span>
                </Choice>
              )
            })}
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <Choice
            selected={formData.selectedFormule === 'formule1'}
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                selectedFormule: 'formule1',
                selectedDates: [],
              }))
            }
          >
            <span className="block font-semibold">Journée</span>
            <span className="mt-1 block text-sm text-ink-muted">
              {formatHours(FORMULES[1].time)}, licenciés ou initiés, dès {FORMULES[1].minAge} ans
            </span>
            <span className="mt-2 block text-sm font-bold text-primary">
              {FORMULES[1].pricePerDay} € / jour
              {currentStage.weekDiscount ? `, ${FORMULES[1].priceWeek} € / semaine` : ''}
            </span>
          </Choice>
          <Choice
            selected={formData.selectedFormule === 'formule2'}
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                selectedFormule: 'formule2',
                selectedDates: [],
              }))
            }
          >
            <span className="block font-semibold">Découverte</span>
            <span className="mt-1 block text-sm text-ink-muted">
              {formatHours(FORMULES[2].time)}, débutants non licenciés, dès {FORMULES[2].minAge} ans
            </span>
            <span className="mt-2 block text-sm font-bold text-primary">{formule2PriceLabel(currentStage.formule2Price)}</span>
          </Choice>
        </div>
        {formData.selectedFormule && (
          <div className="grid gap-4">
            <p className="text-sm text-ink-muted">
              Choisissez vos jours
              {currentStage.weekDiscount && formData.selectedFormule === 'formule1' ? `, ou une semaine complète au tarif de ${FORMULES[1].priceWeek} €` : ''}.
            </p>
            {stageWeeks.map((weekDays, weekIdx) => {
              const weekDates = weekDays.map((day) => day.date)
              const fullWeek = isFullWeek(weekDates)
              const showWeekToggle = currentStage.weekDiscount && formData.selectedFormule === 'formule1' && weekDays.length === 5
              return (
                <div key={weekDates[0]} className="grid gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold">
                      Semaine {weekIdx + 1}, {formatWeekLabel(weekDays)}
                    </p>
                    {showWeekToggle && (
                      <button
                        type="button"
                        aria-pressed={fullWeek}
                        onClick={() => toggleWeek(weekDates)}
                        className={cn(
                          'press rounded-full px-3 py-1.5 text-xs font-semibold',
                          fullWeek ? 'bg-primary text-white' : 'bg-sky-50 text-primary-deep hover:bg-sky-100',
                        )}
                      >
                        {fullWeek ? `Semaine complète, ${FORMULES[1].priceWeek} €` : `Toute la semaine, ${FORMULES[1].priceWeek} €`}
                      </button>
                    )}
                  </div>
                  <div
                    className={cn(
                      'grid grid-cols-2 gap-2',
                      weekDays.length >= 5 ? 'sm:grid-cols-5' : weekDays.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3',
                    )}
                  >
                    {weekDays.map((day) => {
                      const selected = formData.selectedDates.includes(day.date)
                      return (
                        <button
                          key={day.date}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleDate(day.date)}
                          className={cn(
                            'press rounded-xl border-2 px-2 py-3 text-sm font-semibold',
                            selected ? 'border-primary bg-primary text-white' : 'border-ink/15 bg-white hover:border-primary hover:text-primary',
                          )}
                        >
                          {day.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
            {formData.selectedDates.length > 0 && (
              <div aria-live="polite" className="rounded-2xl bg-cream p-4 text-sm">
                <p className="font-semibold">
                  Estimation pour {formData.selectedDates.length} jour
                  {formData.selectedDates.length > 1 ? 's' : ''} :{' '}
                  {formData.selectedFormule === 'formule1' && (
                    <span className="text-primary">
                      {pricing.f1} €{weekPriceApplied ? ', tarif semaine appliqué' : ''}
                    </span>
                  )}
                  {formData.selectedFormule === 'formule2' &&
                    (currentStage.formule2Price === null ? (
                      <span className="text-primary">tarif à confirmer par le club</span>
                    ) : (
                      <span className="text-primary">
                        {formData.selectedDates.length} × {currentStage.formule2Price} € = {pricing.f2} €
                      </span>
                    ))}
                </p>
                <p className="mt-1 text-xs text-ink-muted">Le paiement se fait sur place. Le tarif exact sera confirmé par email.</p>
              </div>
            )}
          </div>
        )}
        {isTooYoung && formData.selectedFormule && (
          <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
            <AlertCircle size={18} aria-hidden="true" className="shrink-0" />
            L&apos;enfant n&apos;a pas l&apos;âge minimum requis pour cette formule ({minAge} ans).
          </p>
        )}
      </Step>

      <Step index={2} title="Le traceur">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="stage-first-name" label="Prénom" required>
            <Input id="stage-first-name" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleInputChange} required />
          </Field>
          <Field id="stage-last-name" label="Nom" required>
            <Input id="stage-last-name" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleInputChange} required />
          </Field>
          <Field id="stage-birth-date" label="Date de naissance" required hint={`Dès ${FORMULES[2].minAge} ans, avec autorisation parentale pour les mineurs.`}>
            <Input
              id="stage-birth-date"
              name="birthDate"
              type="date"
              autoComplete="bday"
              aria-describedby="stage-birth-date-hint"
              value={formData.birthDate}
              onChange={handleInputChange}
              required
            />
          </Field>
          <Field id="stage-gender" label="Sexe" required>
            <Select id="stage-gender" name="gender" value={formData.gender} onChange={handleInputChange} required>
              <option value="">Choisir</option>
              <option value="Masculin">Masculin</option>
              <option value="Féminin">Féminin</option>
              <option value="Autre">Autre</option>
            </Select>
          </Field>
        </div>
        <div className="grid gap-2">
          <p className="text-sm font-semibold">
            Type d&apos;adhésion <span aria-hidden="true">*</span>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {ADHESION_TYPES.map((type) => (
              <Checkbox
                key={type.value}
                id={`stage-adhesion-${type.value}`}
                label={type.display}
                checked={formData.adhesionType.includes(type.label)}
                onChange={() => toggleAdhesion(type.label)}
              />
            ))}
          </div>
        </div>
        {formData.adhesionType.includes(otherClubLabel) && (
          <Field id="stage-other-club" label="Nom du club d'origine">
            <Input id="stage-other-club" name="otherClub" autoComplete="organization" value={formData.otherClub} onChange={handleInputChange} />
          </Field>
        )}
      </Step>

      <Step index={3} title="Coordonnées">
        <Field id="stage-address" label="Adresse" required>
          <Input
            id="stage-address"
            name="address"
            autoComplete="street-address"
            placeholder="N° et rue"
            value={formData.address}
            onChange={handleInputChange}
            required
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,10rem)_1fr]">
          <Field id="stage-postal-code" label="Code postal" required>
            <Input
              id="stage-postal-code"
              name="postalCode"
              inputMode="numeric"
              autoComplete="postal-code"
              value={formData.postalCode}
              onChange={handleInputChange}
              required
            />
          </Field>
          <Field id="stage-city" label="Ville" required>
            <Input id="stage-city" name="city" autoComplete="address-level2" value={formData.city} onChange={handleInputChange} required />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="stage-phone" label="Téléphone" required>
            <Input
              id="stage-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="06 12 34 56 78"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
          </Field>
          <Field id="stage-email" label="Email" required>
            <Input
              id="stage-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="vous@exemple.fr"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </Field>
        </div>
      </Step>

      {isMinor && (
        <Step index={4} title="Responsables légaux" intro="Le responsable 1 est obligatoire, le second est facultatif.">
          {(['legalGuardian1', 'legalGuardian2'] as const).map((key, index) => {
            const guardian = formData[key]
            const required = index === 0
            const prefix = `stage-g${index + 1}`
            const section = `section-guardian${index + 1}`
            return (
              <div key={key} className="grid gap-4 rounded-2xl bg-sky-50/70 p-4 sm:grid-cols-2 sm:p-5">
                <p className="text-sm font-bold sm:col-span-2">Responsable {index + 1}</p>
                <Field id={`${prefix}-title`} label="Civilité">
                  <Select id={`${prefix}-title`} value={guardian.title} onChange={(event) => handleGuardianChange(key, 'title', event.target.value)}>
                    <option value="">Choisir</option>
                    <option value="Mme">Mme</option>
                    <option value="Mr">Mr</option>
                  </Select>
                </Field>
                <Field id={`${prefix}-last-name`} label="Nom" required={required}>
                  <Input
                    id={`${prefix}-last-name`}
                    autoComplete={`${section} family-name`}
                    value={guardian.lastName}
                    onChange={(event) => handleGuardianChange(key, 'lastName', event.target.value)}
                    required={required}
                  />
                </Field>
                <Field id={`${prefix}-first-name`} label="Prénom" required={required}>
                  <Input
                    id={`${prefix}-first-name`}
                    autoComplete={`${section} given-name`}
                    value={guardian.firstName}
                    onChange={(event) => handleGuardianChange(key, 'firstName', event.target.value)}
                    required={required}
                  />
                </Field>
                <Field id={`${prefix}-phone`} label="Téléphone" required={required}>
                  <Input
                    id={`${prefix}-phone`}
                    type="tel"
                    autoComplete={`${section} tel`}
                    value={guardian.phone}
                    onChange={(event) => handleGuardianChange(key, 'phone', event.target.value)}
                    required={required}
                  />
                </Field>
                <Field id={`${prefix}-email`} label="Email" className="sm:col-span-2">
                  <Input
                    id={`${prefix}-email`}
                    type="email"
                    autoComplete={`${section} email`}
                    value={guardian.email}
                    onChange={(event) => handleGuardianChange(key, 'email', event.target.value)}
                  />
                </Field>
              </div>
            )
          })}
        </Step>
      )}

      <Step index={isMinor ? 5 : 4} title="Contact d'urgence" intro="Une personne joignable pendant les horaires du stage.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="stage-emergency-name" label="Nom et prénom" required>
            <Input
              id="stage-emergency-name"
              autoComplete="off"
              value={formData.emergencyContact.name}
              onChange={(event) =>
                update('emergencyContact', {
                  ...formData.emergencyContact,
                  name: event.target.value,
                })
              }
              required
            />
          </Field>
          <Field id="stage-emergency-phone" label="Téléphone" required>
            <Input
              id="stage-emergency-phone"
              type="tel"
              autoComplete="off"
              value={formData.emergencyContact.phone}
              onChange={(event) =>
                update('emergencyContact', {
                  ...formData.emergencyContact,
                  phone: event.target.value,
                })
              }
              required
            />
          </Field>
        </div>
      </Step>

      <Step index={isMinor ? 6 : 5} title="Autorisations et signature">
        <div className="rounded-2xl bg-sky-50/70 p-4 text-sm leading-relaxed text-ink-soft">
          <p className="font-semibold text-ink">
            Des photos où apparaît mon enfant peuvent être prises au cours des différentes manifestations auxquelles participe l&apos;association ou organisées
            par elle.
          </p>
          <p className="mt-2">
            Je note que je ne suis pas obligé(e) de les acheter. Ces photos peuvent être utilisées dans le cadre de la promotion de PKBA (presse, affichage,
            site web, etc.).
          </p>
        </div>
        <Checkbox
          id="stage-image-rights"
          name="imageRights"
          checked={formData.imageRights}
          onChange={handleInputChange}
          label="J'accepte l'utilisation de mon image (ou de celle de mon enfant si mineur) dans le cadre de la promotion de PKBA."
        />
        <Checkbox
          id="stage-terms"
          name="termsAccepted"
          checked={formData.termsAccepted}
          onChange={handleInputChange}
          required
          label={
            <>
              J&apos;ai lu le{' '}
              <Link href="/reglement-interieur" className="font-semibold text-primary underline-offset-2 hover:underline">
                règlement intérieur
              </Link>{' '}
              *
            </>
          }
        />
        <div className="grid gap-1.5">
          <p id="stage-signature-label" className="text-sm font-semibold">
            Signature <span aria-hidden="true">*</span>
          </p>
          <div className="relative">
            <canvas
              ref={setupCanvas}
              role="img"
              aria-labelledby="stage-signature-label"
              aria-describedby="stage-signature-hint"
              className="block h-[160px] w-full cursor-crosshair touch-none select-none rounded-xl border border-dashed border-ink/30 bg-white"
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />
            {!formData.signature && (
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-ink-muted">
                Signez ici avec le doigt ou la souris
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-3">
            <p id="stage-signature-hint" className="text-xs text-ink-muted">
              {formData.signature ? 'Signature enregistrée.' : 'Signature du responsable légal ou du participant majeur.'}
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
        <Field id="stage-signature-date" label="Date d'inscription" required className="sm:max-w-xs">
          <Input id="stage-signature-date" name="signatureDate" type="date" value={formData.signatureDate} onChange={handleInputChange} required />
        </Field>
      </Step>

      {error && (
        <p role="alert" className="anim-pop flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting || isTooYoung || !formData.signature} arrow={!isSubmitting} className="justify-self-start">
        {isSubmitting ? 'Envoi en cours…' : submitLabel}
      </Button>
    </form>
  )
}
