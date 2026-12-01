import Image from 'next/image'
import { cn } from '@/lib/cn'

type Bubble = { title: string; text: string; className: string }

export const HeroVisual = ({ bubbles, image = '/images/club/traceur-detoure.webp' }: { bubbles: Bubble[]; image?: string }) => (
  <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
    <div className="anim-fade absolute inset-[8%] rounded-full border-2 border-dashed border-white/40 bg-white/5" />
    <div className="absolute inset-x-[14%] bottom-0 top-[2%]">
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1024px) 30vw, 70vw"
        className="anim-rise object-contain object-bottom"
        style={{ animationDelay: '150ms' }}
      />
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
