'use client'

import { useState } from 'react'
import { useCart } from '@/components/CartContext'
import { ProductPage } from '@/components/boutique/product-page'
import { SizeGuideTable } from '@/components/boutique/size-guide-table'

type ColorName = 'white' | 'black'

const HoodiePage = () => {
  const [selectedColor, setSelectedColor] = useState<ColorName>('black')
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)

  const { addToCart } = useCart()

  const product = {
    id: 'pkba-hoodie-2025',
    name: 'Sweat à capuche PKBA',
    price: 49.99,
    description: 'Le sweat à capuche officiel du club PKBA, conçu pour allier confort et style. Parfait pour vos échauffements, vos entraînements et vos moments de détente après les sessions de parkour. Représentez fièrement votre club avec ce design exclusif qui incarne l\'esprit PKBA et la passion du parkour sur le Bassin d\'Arcachon.',
    features: [
      '65% coton filé à l\'anneau, 35% polyester',
      'Face 100% coton',
      'Poids du tissu : 8,5 oz/yd² (288,2 g/m²)',
      'Poche avant',
      'Cordons de serrage plats assortis',
      'Capuche à 3 panneaux'
    ],
    colors: [
      { name: 'black' as const, label: 'Noir', hex: '#000000' },
      { name: 'white' as const, label: 'Blanc', hex: '#FFFFFF' }
    ],
    sizes: [
      { value: '4', label: '4 ans', isChild: true },
      { value: '6', label: '6 ans', isChild: true },
      { value: '8', label: '8 ans', isChild: true },
      { value: '10', label: '10 ans', isChild: true },
      { value: '12', label: '12 ans', isChild: true },
      { value: 'S', label: 'S - Small', isChild: false },
      { value: 'M', label: 'M - Medium', isChild: false },
      { value: 'L', label: 'L - Large', isChild: false },
      { value: 'XL', label: 'XL - Extra Large', isChild: false },
      { value: '2XL', label: '2XL - Double Extra Large', isChild: false },
      { value: '3XL', label: '3XL - Triple Extra Large', isChild: false }
    ]
  }

  const productImages = [
    { id: 'black-front', src: '/images/mockups/hoodie/front-black.webp', alt: 'Hoodie PKBA Noir - Vue de face', color: 'black' as const },
    { id: 'black-back', src: '/images/mockups/hoodie/back-black.webp', alt: 'Hoodie PKBA Noir - Vue de dos', color: 'black' as const },
    { id: 'black-men-front', src: '/images/mockups/hoodie/men-front-black.webp', alt: 'Hoodie PKBA Noir - Porté homme face', color: 'black' as const },
    { id: 'black-men-back', src: '/images/mockups/hoodie/men-back-black.webp', alt: 'Hoodie PKBA Noir - Porté homme dos', color: 'black' as const },
    { id: 'black-women-front', src: '/images/mockups/hoodie/women-black-front.webp', alt: 'Hoodie PKBA Noir - Porté femme face', color: 'black' as const },
    { id: 'black-women-back', src: '/images/mockups/hoodie/women-black-back.webp', alt: 'Hoodie PKBA Noir - Porté femme dos', color: 'black' as const },
    
    { id: 'white-front', src: '/images/mockups/hoodie/white-front.webp', alt: 'Hoodie PKBA Blanc - Vue de face', color: 'white' as const },
    { id: 'white-back', src: '/images/mockups/hoodie/white-back.webp', alt: 'Hoodie PKBA Blanc - Vue de dos', color: 'white' as const },
    { id: 'white-men-front', src: '/images/mockups/hoodie/men-front-white.webp', alt: 'Hoodie PKBA Blanc - Porté homme face', color: 'white' as const },
    { id: 'white-men-back', src: '/images/mockups/hoodie/men-back-white.webp', alt: 'Hoodie PKBA Blanc - Porté homme dos', color: 'white' as const },
    { id: 'white-women-front', src: '/images/mockups/hoodie/women-white-front.webp', alt: 'Hoodie PKBA Blanc - Porté femme face', color: 'white' as const },
    { id: 'white-women-back', src: '/images/mockups/hoodie/women-white-back.webp', alt: 'Hoodie PKBA Blanc - Porté femme dos', color: 'white' as const }
  ]

  const sizeGuide = [
    { size: '4', chest: '56-60', length: '40', shoulders: '26', isChild: true },
    { size: '6', chest: '60-64', length: '44', shoulders: '28', isChild: true },
    { size: '8', chest: '64-68', length: '48', shoulders: '30', isChild: true },
    { size: '10', chest: '68-72', length: '52', shoulders: '32', isChild: true },
    { size: '12', chest: '72-76', length: '56', shoulders: '34', isChild: true },
    { size: 'S', chest: '86-91', length: '66', shoulders: '43', isChild: false },
    { size: 'M', chest: '91-96', length: '68', shoulders: '45', isChild: false },
    { size: 'L', chest: '96-101', length: '70', shoulders: '47', isChild: false },
    { size: 'XL', chest: '101-106', length: '72', shoulders: '49', isChild: false },
    { size: '2XL', chest: '106-111', length: '74', shoulders: '51', isChild: false },
    { size: '3XL', chest: '111-116', length: '76', shoulders: '53', isChild: false }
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
      image: selectedColor === 'white' ? '/images/mockups/hoodie/white-front.png' : '/images/mockups/hoodie/front-black.png'
    }

    addToCart(cartItem)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const totalPrice = product.price * quantity
  const sizeColumns = ['Poitrine (cm)', 'Longueur (cm)', 'Épaules (cm)']

  return (
    <ProductPage
      name={product.name}
      tagline="Sweat à capuche officiel PKBA, confort et qualité premium"
      price={product.price}
      description={product.description}
      features={product.features}
      images={productImages}
      colors={product.colors}
      selectedColor={selectedColor}
      onColorChange={setSelectedColor}
      sizeGroups={[
        {
          label: 'Tailles enfants',
          sizes: product.sizes.filter(size => size.isChild).map((size) => ({ value: size.value, display: size.label })),
          gridClassName: 'sm:grid-cols-5',
        },
        {
          label: 'Tailles adultes',
          sizes: product.sizes.filter(size => !size.isChild).map((size) => ({ value: size.value, display: size.value })),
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
        <div className="grid gap-6 lg:grid-cols-2">
          <SizeGuideTable
            title="Tailles enfants"
            columns={['Taille (ans)', ...sizeColumns]}
            rows={sizeGuide.filter(size => size.isChild).map((size) => ({ key: size.size, cells: [`${size.size} ans`, size.chest, size.length, size.shoulders] }))}
          />
          <SizeGuideTable
            title="Tailles adultes"
            columns={['Taille', ...sizeColumns]}
            rows={sizeGuide.filter(size => !size.isChild).map((size) => ({ key: size.size, cells: [size.size, size.chest, size.length, size.shoulders] }))}
          />
        </div>
      }
    />
  )
}

export default HoodiePage
