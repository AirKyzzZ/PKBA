import Image from 'next/image'
import { cn } from '@/lib/cn'

type Bubble = { title: string; text: string; className: string }

type FramedPhotoProps = {
  image: string
  bubbles?: Bubble[]
  className?: string
}

export const FramedPhoto = ({ image, bubbles = [], className }: FramedPhotoProps) => (
  <div className={cn('anim-rise relative mx-auto w-full max-w-[34rem] px-2 py-4 sm:px-6', className)} style={{ animationDelay: '150ms' }}>
    <div className="rotate-[2.5deg] rounded-[1.75rem] bg-white p-2 shadow-lift sm:p-2.5">
      <div className="relative aspect-[10/9] overflow-hidden rounded-[1.35rem]">
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 34rem, 92vw" className="object-cover" />
      </div>
    </div>
    {bubbles.map((bubble, index) => (
      <div
        key={bubble.title}
        className={cn('anim-rise absolute rounded-2xl bg-white px-3.5 py-2.5 text-ink shadow-lift sm:px-4 sm:py-3', bubble.className)}
        style={{ animationDelay: `${450 + index * 90}ms` }}
      >
        <p className="font-display text-xl leading-none text-primary sm:text-2xl">{bubble.title}</p>
        <p className="mt-1 text-[11px] text-ink-soft sm:text-xs">{bubble.text}</p>
      </div>
    ))}
  </div>
)
