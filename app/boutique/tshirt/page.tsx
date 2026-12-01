'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'
import { useCart } from '@/components/CartContext'
import { ProductPage } from '@/components/boutique/product-page'
import { SizeGuideTable } from '@/components/boutique/size-guide-table'
import { Badge } from '@/components/ui/badge'
import { Field, Input } from '@/components/ui/field'
import { cn } from '@/lib/cn'

type ColorName = 'white' | 'black'

const TshirtPage = () => {
  const [selectedColor, setSelectedColor] = useState<ColorName>('white')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [customization, setCustomization] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [customizationError, setCustomizationError] = useState('')

  const { addToCart } = useCart()

  const MAX_CUSTOMIZATION_LENGTH = 7

  const isChildSize = (size: string) => {
    return ['5-6', '7-8', '9-11', '12-13'].includes(size)
  }

  const handleCustomizationChange = (value: string) => {
    if (value.length <= MAX_CUSTOMIZATION_LENGTH) {
      setCustomization(value)
      setCustomizationError('')
    } else {
      setCustomizationError(`La personnalisation ne peut pas dépasser ${MAX_CUSTOMIZATION_LENGTH} caractères`)
    }
  }

  const product = {
    id: 'pkba-tshirt-2025',
    name: 'T-shirt Officiel PKBA',
    price: 19.99,
    description: 'T-shirt officiel du club PKBA, design exclusif haute qualité pour les performances sportives et le confort. Parfait pour afficher fièrement vos couleurs et faire partie de l\'équipe.',
    features: [
      '100% coton premium',
      'Design exclusif PKBA',
      'Haute qualité pour performances sportives',
      'Confort optimal pour l\'entraînement',
      'Fabrication durable'
    ],
    colors: [
      { name: 'white' as const, label: 'Blanc', hex: '#FFFFFF' },
      { name: 'black' as const, label: 'Noir', hex: '#000000' }
    ],
    sizes: [
      { value: '5-6', label: '5-6 ans', isChild: true },
      { value: '7-8', label: '7-8 ans', isChild: true },
      { value: '9-11', label: '9-11 ans', isChild: true },
      { value: '12-13', label: '12-13 ans', isChild: true },
      { value: 'S', label: 'S - Small', isChild: false },
      { value: 'M', label: 'M - Medium', isChild: false },
      { value: 'L', label: 'L - Large', isChild: false },
      { value: 'XL', label: 'XL - Extra Large', isChild: false },
      { value: '2XL', label: '2XL - Double Extra Large', isChild: false }
    ]
  }

  const productImages = [
    { id: 'white-front', src: '/images/mockups/tshirt/front_white.webp', alt: 'T-shirt PKBA Blanc - Vue de face', color: 'white' as const },
    { id: 'white-back', src: '/images/mockups/tshirt/back_white.webp', alt: 'T-shirt PKBA Blanc - Vue de dos', color: 'white' as const },
    { id: 'white-side', src: '/images/mockups/tshirt/men_side_white.webp', alt: 'T-shirt PKBA Blanc - Vue de côté', color: 'white' as const },
    { id: 'white-detail', src: '/images/mockups/tshirt/front_and_back_white.webp', alt: 'T-shirt PKBA Blanc - Vue avant et arrière', color: 'white' as const },
    { id: 'white-wear', src: '/images/mockups/tshirt/men_front_white.webp', alt: 'T-shirt PKBA Blanc - Porté', color: 'white' as const },
    { id: 'black-front', src: '/images/mockups/tshirt/front_black.webp', alt: 'T-shirt PKBA Noir - Vue de face', color: 'black' as const },
    { id: 'black-back', src: '/images/mockups/tshirt/back_black.webp', alt: 'T-shirt PKBA Noir - Vue de dos', color: 'black' as const },
    { id: 'black-side', src: '/images/mockups/tshirt/men_side_black.webp', alt: 'T-shirt PKBA Noir - Vue de côté', color: 'black' as const },
    { id: 'black-detail', src: '/images/mockups/tshirt/front_and_back_black.webp', alt: 'T-shirt PKBA Noir - Vue avant et arrière', color: 'black' as const },
    { id: 'black-wear', src: '/images/mockups/tshirt/men_front_black.webp', alt: 'T-shirt PKBA Noir - Porté', color: 'black' as const }
  ]

  const sizeGuide = [
    { size: '5-6', chest: '58-63', length: '42', shoulders: '28', isChild: true },
    { size: '7-8', chest: '63-68', length: '46', shoulders: '30', isChild: true },
    { size: '9-11', chest: '68-73', length: '50', shoulders: '32', isChild: true },
    { size: '12-13', chest: '73-78', length: '54', shoulders: '34', isChild: true },
    { size: 'S', chest: '86-91', length: '66', shoulders: '43', isChild: false },
    { size: 'M', chest: '91-96', length: '68', shoulders: '45', isChild: false },
    { size: 'L', chest: '96-101', length: '70', shoulders: '47', isChild: false },
    { size: 'XL', chest: '101-106', length: '72', shoulders: '49', isChild: false },
    { size: '2XL', chest: '106-111', length: '74', shoulders: '51', isChild: false }
  ]

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Veuillez sélectionner une taille')
      return
    }

    const cartItem = {
      id: `${product.id}-${selectedColor}-${selectedSize}${customization ? `-${customization}` : ''}`,
      name: product.name,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity,
      customization: customization || undefined,
      image: `/images/mockups/tshirt/front_${selectedColor}.png`
    }

    addToCart(cartItem)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const totalPrice = (product.price + (customization ? 5 : 0)) * quantity

  return (
    <ProductPage
      name={product.name}
      tagline="T-shirt officiel du club PKBA, qualité premium et design exclusif"
      price={product.price}
      compareAt={{ price: '24.99€', badge: '-20%' }}
      description={product.description}
      features={product.features}
      images={productImages}
      colors={product.colors}
      selectedColor={selectedColor}
      onColorChange={setSelectedColor}
      sizeGroups={[
        {
          sizes: product.sizes.map((size) => ({ value: size.value, display: size.value, sub: size.isChild ? 'Enfant' : undefined })),
          gridClassName: 'sm:grid-cols-5',
        },
      ]}
      selectedSize={selectedSize}
      onSizeChange={setSelectedSize}
      sizeNotice={
        selectedSize &&
        isChildSize(selectedSize) && (
          <div role="status" className="anim-pop flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm">
            <Info size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="font-semibold">Attention : Taille enfant sélectionnée</p>
              <p className="text-ink-soft">Les T-shirts en tailles enfants n&apos;ont pas de logo sur les manches pour un confort optimal.</p>
            </div>
          </div>
        )
      }
      customization={
        <div className="flex flex-col gap-1.5">
          <Field id="customization" label="Personnalisation (+5€)" error={customizationError}>
            <Input
              id="customization"
              type="text"
              autoComplete="off"
              placeholder="Nom de l'athlète (optionnel)"
              value={customization}
              onChange={(e) => handleCustomizationChange(e.target.value)}
              maxLength={MAX_CUSTOMIZATION_LENGTH}
              aria-invalid={customizationError ? true : undefined}
              aria-describedby={customizationError ? 'customization-error' : 'customization-hint'}
            />
          </Field>
          <div className="flex items-start justify-between gap-3 text-xs">
            <p id="customization-hint" className="text-ink-muted">
              Ajoutez le nom de l&apos;athlète sur le T-shirt pour un look unique
            </p>
            <span className={cn('shrink-0 font-semibold', customization.length === MAX_CUSTOMIZATION_LENGTH ? 'text-red-700' : 'text-ink-muted')}>
              {customization.length}/{MAX_CUSTOMIZATION_LENGTH}
            </span>
          </div>
        </div>
      }
      quantity={quantity}
      onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
      onIncrease={() => setQuantity(quantity + 1)}
      summary={[
        { label: 'Prix unitaire', value: `${product.price.toFixed(2)}€` },
        ...(customization ? [{ label: 'Personnalisation', value: '+5.00€' }] : []),
        { label: 'Quantité', value: String(quantity) },
      ]}
      total={totalPrice}
      onAddToCart={handleAddToCart}
      showSuccess={showSuccess}
      sizeGuide={
        <>
          <div className="flex max-w-3xl items-start gap-3 rounded-card bg-cream p-5 text-sm">
            <Info size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="font-semibold">Information importante sur les tailles enfants</p>
              <p className="mt-1 text-ink-soft">
                Les T-shirts en tailles enfants (5-6, 7-8, 9-11, 12-13) n&apos;ont pas de logo sur les manches pour garantir un confort optimal et éviter toute irritation.
              </p>
            </div>
          </div>
          <SizeGuideTable
            columns={['Taille', 'Poitrine (cm)', 'Longueur (cm)', 'Épaules (cm)', 'Type']}
            rows={sizeGuide.map((size) => ({
              key: size.size,
              highlight: size.isChild,
              cells: [
                size.size,
                size.chest,
                size.length,
                size.shoulders,
                size.isChild ? <Badge tone="cream" className="bg-white">Enfant</Badge> : <Badge tone="primary">Adulte</Badge>,
              ],
            }))}
          />
        </>
      }
    />
  )
}

export default TshirtPage
