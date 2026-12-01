import type { LucideIcon } from 'lucide-react'

export type Tile = { icon: LucideIcon; title: string; text: string }

export const TileCard = ({ tile, tone = 'white' }: { tile: Tile; tone?: 'white' | 'cream' }) => (
  <article className={tone === 'cream' ? 'flex h-full flex-col gap-3 rounded-card bg-cream p-6' : 'lift flex h-full flex-col gap-3 rounded-card bg-white p-6 shadow-card'}>
    <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white">
      <tile.icon size={22} aria-hidden="true" />
    </span>
    <h3 className="text-lg font-bold">{tile.title}</h3>
    <p className="text-sm leading-relaxed text-ink-muted">{tile.text}</p>
  </article>
)
