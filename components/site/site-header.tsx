'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as Dialog from '@radix-ui/react-dialog'
import { ChevronDown, Facebook, Instagram, Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/components/CartContext'
import { CLUB } from '@/content/club'
import { ButtonLink } from '@/components/ui/button'
import { CLUB_NAV, PRIMARY_NAV, SIGNUP_LINK } from './nav-links'
import { cn } from '@/lib/cn'

const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5" aria-label="PKBA, accueil">
    <Image src="/images/pkba-medaillon.png" alt="" width={40} height={40} className="h-9 w-9 sm:h-10 sm:w-10" priority />
    <span className="font-display text-2xl leading-none">PKBA</span>
  </Link>
)

const CartLink = ({ className }: { className?: string }) => {
  const { getTotalItems, isLoaded } = useCart()
  const count = isLoaded ? getTotalItems() : 0
  return (
    <Link
      href="/checkout"
      aria-label={count > 0 ? `Panier, ${count} article${count > 1 ? 's' : ''}` : 'Panier'}
      className={cn('relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-sky-50', className)}
    >
      <ShoppingBag size={20} aria-hidden="true" />
      {count > 0 && (
        <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  )
}

const ClubMenu = ({ pathname }: { pathname: string }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const active = CLUB_NAV.some((link) => pathname.startsWith(link.href))

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="club-menu"
        onClick={() => setOpen((value) => !value)}
        className={cn('flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-sky-50', active && 'text-primary')}
      >
        Le club
        <ChevronDown size={16} aria-hidden="true" className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ul id="club-menu" className="anim-pop absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 rounded-2xl bg-white p-2 shadow-lift">
          {CLUB_NAV.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn('block rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:bg-sky-50', pathname.startsWith(link.href) && 'font-semibold text-primary')}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const MobileMenu = ({ pathname }: { pathname: string }) => {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white" aria-label="Ouvrir le menu">
        <Menu size={20} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm" />
        <Dialog.Content className="dialog-sheet fixed inset-2 z-[70] flex flex-col overflow-y-auto rounded-panel bg-primary p-5 text-white focus:outline-none">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-2xl">Menu</Dialog.Title>
            <Dialog.Close className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink" aria-label="Fermer le menu">
              <X size={20} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Navigation principale du site PKBA</Dialog.Description>
          <nav className="mt-8 flex flex-col">
            {[{ label: 'Accueil', href: '/' }, ...PRIMARY_NAV].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className="border-b border-white/20 py-3 font-display text-4xl leading-none aria-[current=page]:text-sky-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="mt-8 text-xs font-semibold text-white/70">Le club</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
            {CLUB_NAV.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block py-2 text-[15px]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-4 pt-8">
            <ButtonLink href={SIGNUP_LINK.href} variant="light" className="justify-between">
              {SIGNUP_LINK.label}
            </ButtonLink>
            <div className="flex gap-2">
              <a href={CLUB.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/40">
                <Instagram size={18} aria-hidden="true" />
              </a>
              {CLUB.social.facebook && (
                <a href={CLUB.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/40">
                  <Facebook size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export const SiteHeader = () => {
  const pathname = usePathname() ?? '/'
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-6 pt-6 sm:px-10 sm:pt-9">
      <div className="anim-drop pointer-events-auto mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 rounded-full bg-white/95 pl-3 pr-2 shadow-card backdrop-blur sm:pl-4">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden items-center lg:flex">
          {PRIMARY_NAV.slice(0, 1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-sky-50 aria-[current=page]:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <ClubMenu pathname={pathname} />
          {PRIMARY_NAV.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
              className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-sky-50 aria-[current=page]:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <CartLink />
          <ButtonLink href={SIGNUP_LINK.href} className="hidden sm:inline-flex">
            {SIGNUP_LINK.label}
          </ButtonLink>
          <div className="lg:hidden">
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </div>
    </header>
  )
}
