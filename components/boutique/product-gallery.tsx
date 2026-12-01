'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { cn } from '@/lib/cn'

export type ProductColor = 'white' | 'black'

export type GalleryImage = {
  id: string
  src: string
  alt: string
  color: ProductColor
}

const ROUND_BUTTON = 'press grid place-items-center rounded-full'

export const ProductGallery = ({ images, selectedColor }: { images: GalleryImage[]; selectedColor: ProductColor }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [showLightbox, setShowLightbox] = useState(false)

  useEffect(() => {
    if (!showLightbox) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [showLightbox])

  useEffect(() => {
    if (!showLightbox) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowLightbox(false)
        setIsZoomed(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showLightbox])

  const colorImages = images.filter((img) => img.color === selectedColor)
  const currentImage = colorImages[currentImageIndex] || colorImages[0]
  const fallbackAlt = `T-shirt PKBA ${selectedColor === 'white' ? 'Blanc' : 'Noir'}`

  const nextImage = () => setCurrentImageIndex((prev) => (prev === colorImages.length - 1 ? 0 : prev + 1))
  const previousImage = () => setCurrentImageIndex((prev) => (prev === 0 ? colorImages.length - 1 : prev - 1))
  const closeLightbox = () => {
    setShowLightbox(false)
    setIsZoomed(false)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-panel bg-white shadow-card">
        {currentImage && <Image src={currentImage.src} alt={currentImage.alt || fallbackAlt} fill priority sizes="(min-width: 1024px) 44vw, 92vw" className="object-cover" />}
        {colorImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Image précédente"
              className={cn(ROUND_BUTTON, 'absolute left-3 top-1/2 h-11 w-11 -translate-y-1/2 bg-white text-ink shadow-card hover:bg-sky-50')}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Image suivante"
              className={cn(ROUND_BUTTON, 'absolute right-3 top-1/2 h-11 w-11 -translate-y-1/2 bg-white text-ink shadow-card hover:bg-sky-50')}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
        <button
          type="button"
          onClick={() => setShowLightbox(true)}
          aria-label="Agrandir l'image"
          className={cn(ROUND_BUTTON, 'absolute right-3 top-3 h-11 w-11 bg-ink text-white hover:bg-ink-soft')}
        >
          <ZoomIn size={18} aria-hidden="true" />
        </button>
      </div>

      {colorImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {colorImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              aria-pressed={index === currentImageIndex}
              aria-label={image.alt}
              onClick={() => setCurrentImageIndex(index)}
              className={cn(
                'press relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white sm:h-20 sm:w-20',
                index === currentImageIndex ? 'border-primary' : 'border-transparent hover:border-primary/50',
              )}
            >
              <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {showLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentImage?.alt || fallbackAlt}
          className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-h-full w-full max-w-4xl">
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fermer"
              className={cn(ROUND_BUTTON, 'absolute right-4 top-4 z-10 h-11 w-11 bg-white text-ink hover:bg-sky-50')}
            >
              <X size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setIsZoomed(!isZoomed)
              }}
              aria-label={isZoomed ? 'Dézoomer' : 'Zoomer'}
              className={cn(ROUND_BUTTON, 'absolute left-4 top-4 z-10 h-11 w-11 bg-white text-ink hover:bg-sky-50')}
            >
              {isZoomed ? <ZoomOut size={20} aria-hidden="true" /> : <ZoomIn size={20} aria-hidden="true" />}
            </button>
            <div
              className={cn('relative h-[min(80vh,56rem)] min-h-[400px] overflow-hidden rounded-panel bg-white', isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in')}
              onClick={(event) => {
                event.stopPropagation()
                setIsZoomed(!isZoomed)
              }}
            >
              {currentImage && (
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt || fallbackAlt}
                  fill
                  sizes="(min-width: 896px) 56rem, 100vw"
                  className={cn('object-contain transition-transform duration-300', isZoomed ? 'scale-150' : 'scale-100')}
                />
              )}
            </div>
            {colorImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    previousImage()
                  }}
                  aria-label="Image précédente"
                  className={cn(ROUND_BUTTON, 'absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 bg-white text-ink hover:bg-sky-50')}
                >
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    nextImage()
                  }}
                  aria-label="Image suivante"
                  className={cn(ROUND_BUTTON, 'absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 bg-white text-ink hover:bg-sky-50')}
                >
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
                <div className="absolute bottom-4 left-1/2 flex max-w-[calc(100%-2rem)] -translate-x-1/2 gap-2 overflow-x-auto">
                  {colorImages.map((image, index) => (
                    <button
                      key={image.id}
                      type="button"
                      aria-label={image.alt}
                      aria-pressed={index === currentImageIndex}
                      onClick={(event) => {
                        event.stopPropagation()
                        setCurrentImageIndex(index)
                      }}
                      className={cn(
                        'relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 bg-white',
                        index === currentImageIndex ? 'border-primary' : 'border-white/60 hover:border-white',
                      )}
                    >
                      <Image src={image.src} alt="" fill sizes="48px" className="object-cover" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
