import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

export type TrackStep = { title: string; text: string }

export const StepsTrack = ({ steps }: { steps: TrackStep[] }) => (
  <div className="relative mt-12">
    <span
      aria-hidden="true"
      className="absolute left-[16.66%] right-[16.66%] top-10 hidden border-t-2 border-dotted border-primary/50 md:block"
    />
    <RevealGroup as="li" stagger={0.1} className="relative grid gap-10 md:grid-cols-3 md:gap-6">
      {steps.map((step, index) => {
        const highlight = index === Math.floor(steps.length / 2)
        return (
          <RevealItem as="li" key={step.title} className="flex flex-col items-center gap-2 text-center">
            <span
              aria-hidden="true"
              className={cn(
                'mb-3 grid h-20 w-20 place-items-center rounded-full font-display text-5xl leading-none shadow-card',
                highlight ? 'bg-primary text-white' : 'bg-white text-primary',
              )}
            >
              {index + 1}
            </span>
            <h3 className="text-lg font-bold">
              <span className="sr-only">Étape {index + 1} : </span>
              {step.title}
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">{step.text}</p>
          </RevealItem>
        )
      })}
    </RevealGroup>
  </div>
)
