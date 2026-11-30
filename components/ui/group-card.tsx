import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/cn'

type GroupCardProps = {
  image: string
  ages: string
  title: string
  text: string
  href: string
  className?: string
}

export const GroupCard = ({ image, ages, title, text, href, className }: GroupCardProps) => (
  <Link
    href={href}
    className={cn('group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card p-5 text-white', className)}
  >
    <Image
      src={image}
      alt=""
      fill
      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      className="-z-10 object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-105"
    />
    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-night via-primary-night/50 to-transparent" />
    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">{ages}</span>
    <h3 className="font-display text-3xl leading-none">{title}</h3>
    <p className="mt-2 text-sm leading-snug text-white/85">{text}</p>
  </Link>
)
