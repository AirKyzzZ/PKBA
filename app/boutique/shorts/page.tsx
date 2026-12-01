'use client'

import { useState } from 'react'
import { useCart } from '@/components/CartContext'
import { ProductPage } from '@/components/boutique/product-page'
import { SizeGuideTable } from '@/components/boutique/size-guide-table'

type ColorName = 'white'

const ShortsPage = () => {
  const [selectedColor, setSelectedColor] = useState<ColorName>('white')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)

  const { addToCart } = useCart()

  const product = {
    id: 'pkba-shorts-2025',
    name: 'Short athlétique PKBA',
    price: 34.99,
    description: 'Le short officiel du club PKBA, spécialement conçu pour la performance. Offrant une liberté de mouvement maximale, il est parfait pour vos entraînements de parkour les plus intenses sur le Bassin d\'Arcachon. Tissu technique respirant et séchage rapide pour rester au top de votre forme. Affichez fièrement vos couleurs pendant vos sessions !',
    features: [
      '91% polyester recyclé, 9% élasthanne',
      'Poids du tissu : 174 g/m² (5,13 oz/yd²)',
      'Tissu microfibre extensible dans les quatre sens',
      'Matériau respirant et à séchage rapide',
      'Protection SPF : 50+',
      'Ceinture élastique avec cordon plat blanc',
      'Poches latérales en maille'
    ],
    colors: [
      { name: 'white' as const, label: 'Blanc', hex: '#FFFFFF' }
    ],
    sizes: [
      { value: '2XS', label: '2XS - Double Extra Small' },
      { value: 'XS', label: 'XS - Extra Small' },
      { value: 'S', label: 'S - Small' },
      { value: 'M', label: 'M - Medium' },
      { value: 'L', label: 'L - Large' },
      { value: 'XL', label: 'XL - Extra Large' },
      { value: '2XL', label: '2XL - Double Extra Large' },
      { value: '3XL', label: '3XL - Triple Extra Large' },
      { value: '4XL', label: '4XL - Quadruple Extra Large' },
      { value: '5XL', label: '5XL - Quintuple Extra Large' },
      { value: '6XL', label: '6XL - Sextuple Extra Large' }
    ]
  }

  const productImages = [
    { id: 'white-front', src: '/images/mockups/shorts/shorts-front.webp', alt: 'Short PKBA Blanc - Vue de face', color: 'white' as const },
    { id: 'white-back', src: '/images/mockups/shorts/shorts-back.webp', alt: 'Short PKBA Blanc - Vue de dos', color: 'white' as const },
    { id: 'white-men-front', src: '/images/mockups/shorts/men-front.webp', alt: 'Short PKBA Blanc - Porté homme face', color: 'white' as const },
    { id: 'white-men-back', src: '/images/mockups/shorts/men-back.webp', alt: 'Short PKBA Blanc - Porté homme dos', color: 'white' as const },
    { id: 'white-women-front', src: '/images/mockups/shorts/women-front.webp', alt: 'Short PKBA Blanc - Porté femme face', color: 'white' as const },
    { id: 'white-women-back', src: '/images/mockups/shorts/women-back.webp', alt: 'Short PKBA Blanc - Porté femme dos', color: 'white' as const },
    { id: 'white-women-side', src: '/images/mockups/shorts/women-side.webp', alt: 'Short PKBA Blanc - Porté femme côté', color: 'white' as const }
  ]

  const sizeGuide = [
    { size: '2XS', waist: '66-71', length: '41' },
    { size: 'XS', waist: '71-76', length: '43' },
    { size: 'S', waist: '76-81', length: '44' },
    { size: 'M', waist: '81-86', length: '46' },
    { size: 'L', waist: '86-91', length: '48' },
    { size: 'XL', waist: '91-97', length: '50' },
    { size: '2XL', waist: '97-102', length: '51' },
    { size: '3XL', waist: '102-107', length: '53' },
    { size: '4XL', waist: '107-112', length: '55' },
    { size: '5XL', waist: '112-117', length: '56' },
    { size: '6XL', waist: '117-122', length: '58' }
  ]

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Veuillez sélectionner une taille')
      return
    }

    const cartItem = {
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      name: product.name,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity,
      image: '/images/mockups/shorts/shorts-front.png'
    }

    addToCart(cartItem)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const totalPrice = product.price * quantity

  return (
    <ProductPage
      name={product.name}
      tagline="Short athlétique officiel PKBA, performance et confort"
      price={product.price}
      description={product.description}
      features={product.features}
      images={productImages}
      colors={product.colors}
      selectedColor={selectedColor}
      onColorChange={(color) => setSelectedColor(color as ColorName)}
      sizeGroups={[
        {
          sizes: product.sizes.map((size) => ({ value: size.value, display: size.value })),
          gridClassName: 'sm:grid-cols-6',
        },
      ]}
      selectedSize={selectedSize}
      onSizeChange={setSelectedSize}
      quantity={quantity}
      onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
      onIncrease={() => setQuantity(quantity + 1)}
      summary={[
        { label: 'Prix unitaire', value: `${product.price.toFixed(2)}€` },
        { label: 'Quantité', value: String(quantity) },
      ]}
      total={totalPrice}
      onAddToCart={handleAddToCart}
      showSuccess={showSuccess}
      sizeGuide={
        <SizeGuideTable
          columns={['Taille', 'Tour de taille (cm)', 'Longueur (cm)']}
          rows={sizeGuide.map((size) => ({ key: size.size, cells: [size.size, size.waist, size.length] }))}
        />
      }
    />
  )
}

export default ShortsPage
