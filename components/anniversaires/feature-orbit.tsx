import Image from 'next/image'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

export type OrbitFeature = { title: string; text: string }

const SLOTS = [
  { card: 'left-0 top-[6%]', line: { x1: 26, y1: 12, x2: 40, y2: 22 } },
  { card: 'right-0 top-[10%]', line: { x1: 74, y1: 16, x2: 59, y2: 34 } },
  { card: 'left-0 top-[58%]', line: { x1: 26, y1: 64, x2: 41, y2: 71 } },
  { card: 'right-0 top-[63%]', line: { x1: 74, y1: 69, x2: 60, y2: 74 } },
]

const FeatureCard = ({ feature, className }: { feature: OrbitFeature; className?: string }) => (
  <div className={cn('rounded-card bg-white px-5 py-4 shadow-card', className)}>
    <h3 className="font-bold">{feature.title}</h3>
    <p className="mt-1 text-sm text-ink-muted">{feature.text}</p>
  </div>
)

const Cutout = ({ image, className }: { image: string; className?: string }) => (
  <div className={cn('relative aspect-square', className)}>
    <div className="absolute inset-0 rounded-full border-2 border-dotted border-primary/50" />
    <div className="absolute inset-[9%] rounded-full bg-gradient-to-b from-white/90 to-white/30" />
    <div className="absolute inset-x-[6%] bottom-[2%] top-[4%]">
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 26rem, 80vw" className="object-contain object-bottom" />
    </div>
  </div>
)

export const FeatureOrbit = ({ features, image }: { features: OrbitFeature[]; image: string }) => (
  <>
    <div className="mt-12 lg:hidden">
      <Reveal>
        <Cutout image={image} className="mx-auto w-full max-w-[22rem]" />
      </Reveal>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.06}>
            <FeatureCard feature={feature} className="h-full" />
          </Reveal>
        ))}
      </div>
    </div>

    <Reveal className="relative mx-auto mt-14 hidden h-[34rem] max-w-6xl lg:block">
      <Cutout image={image} className="absolute left-1/2 top-0 h-full -translate-x-1/2" />
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-primary">
        {SLOTS.slice(0, features.length).map(({ line }) => (
          <line key={`${line.x1}-${line.y1}`} {...line} stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {SLOTS.slice(0, features.length).map(({ line }) => (
        <span
          key={`dot-${line.x2}-${line.y2}`}
          aria-hidden="true"
          className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-white"
          style={{ left: `${line.x2}%`, top: `${line.y2}%` }}
        />
      ))}
      {features.map((feature, index) => (
        <FeatureCard key={feature.title} feature={feature} className={cn('absolute w-[26%]', SLOTS[index]?.card)} />
      ))}
    </Reveal>
  </>
)
