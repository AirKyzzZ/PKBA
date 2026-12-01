import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'dark' | 'light' | 'outline'
type Size = 'md' | 'sm'

const SHELL: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-deep',
  dark: 'bg-ink text-white hover:bg-ink-soft',
  light: 'bg-white text-ink hover:bg-sky-50',
  outline: 'bg-transparent text-ink ring-1 ring-inset ring-ink/80 hover:bg-ink hover:text-white',
}

const PUCK: Record<Variant, string> = {
  primary: 'bg-white text-primary',
  dark: 'bg-primary text-white',
  light: 'bg-primary text-white',
  outline: 'bg-ink text-white group-hover:bg-white group-hover:text-ink',
}

const SIZE: Record<Size, { shell: string; arrowShell: string; puck: string; icon: number }> = {
  md: { shell: 'h-12 px-6 text-[15px]', arrowShell: 'h-12 pl-6 pr-1.5 text-[15px]', puck: 'h-9 w-9', icon: 18 },
  sm: { shell: 'h-10 px-4 text-sm', arrowShell: 'h-10 pl-4 pr-1 text-sm', puck: 'h-8 w-8', icon: 16 },
}

type CommonProps = {
  variant?: Variant
  size?: Size
  arrow?: boolean
  children: ReactNode
  className?: string
}

const classesFor = ({ variant = 'primary', size = 'md', arrow = true, className }: Omit<CommonProps, 'children'>) =>
  cn(
    'press group inline-flex shrink-0 items-center gap-3 rounded-full font-semibold disabled:pointer-events-none disabled:opacity-40',
    SHELL[variant],
    arrow ? SIZE[size].arrowShell : SIZE[size].shell,
    className,
  )

const Puck = ({ variant = 'primary', size = 'md' }: { variant?: Variant; size?: Size }) => (
  <span
    aria-hidden="true"
    className={cn('grid place-items-center rounded-full transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:rotate-45', PUCK[variant], SIZE[size].puck)}
  >
    <ArrowUpRight size={SIZE[size].icon} strokeWidth={2.25} />
  </span>
)

export const Button = ({
  variant,
  size,
  arrow = true,
  className,
  children,
  type = 'button',
  ...rest
}: CommonProps & Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className'>) => (
  <button type={type} className={classesFor({ variant, size, arrow, className })} {...rest}>
    <span>{children}</span>
    {arrow && <Puck variant={variant} size={size} />}
  </button>
)

export const ButtonLink = ({
  variant,
  size,
  arrow = true,
  className,
  children,
  href,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'className' | 'href'>) => {
  const external = /^(https?:|mailto:|tel:)/.test(href)
  const classes = classesFor({ variant, size, arrow, className })
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Puck variant={variant} size={size} />}
    </>
  )
  if (external) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  )
}
