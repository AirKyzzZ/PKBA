import Image from 'next/image'
import Link from 'next/link'
import { CLUB } from '@/content/club'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import type { IconType } from 'react-icons'
import { ButtonLink } from '@/components/ui/button'

const COLUMNS = [
  {
    title: 'Le club',
    links: [
      { label: 'Horaires et tarifs', href: '/horaires' },
      { label: 'Planning', href: '/planning' },
      { label: 'Stages', href: '/stage' },
      { label: 'Anniversaires', href: '/anniversaires' },
      { label: 'Cours privé', href: '/cours-prive' },
      { label: 'Privatisation', href: '/privatisation' },
    ],
  },
  {
    title: 'Infos',
    links: [
      { label: 'Préinscription', href: '/inscription' },
      { label: 'Actualités', href: '/actualites' },
      { label: 'Boutique', href: '/boutique' },
      { label: 'Nous soutenir', href: '/donations' },
      { label: 'Covoiturage', href: '/covoiturage' },
      { label: 'Règlement intérieur', href: '/reglement-interieur' },
    ],
  },
]

const LEGAL = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/politique-confidentialite' },
  { label: 'CGV', href: '/cgv' },
]

type Social = { label: string; href: string; Icon: IconType }

const SOCIALS = [
  { label: 'Instagram', href: CLUB.social.instagram, Icon: FaInstagram },
  { label: 'Facebook', href: CLUB.social.facebook, Icon: FaFacebookF },
  { label: 'Google', href: CLUB.google.mapsUrl, Icon: FcGoogle },
].filter((social): social is Social => Boolean(social.href))

export const SiteFooter = () => (
  <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
    <div className="mx-auto max-w-[84rem] rounded-panel bg-ink px-5 py-8 text-white sm:px-10 sm:py-10">
      <div className="flex flex-col gap-5 rounded-[1.75rem] bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10 sm:flex-row sm:items-center sm:justify-between sm:p-4 sm:pl-7">
        <p className="text-lg font-semibold sm:text-xl">Prêt à essayer ? La première séance est offerte.</p>
        <ButtonLink href="/inscription" className="self-start sm:self-auto">
          Se préinscrire
        </ButtonLink>
      </div>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="PKBA, accueil">
            <Image src="/images/pkba-medaillon.png" alt="" width={40} height={40} className="h-10 w-10" />
            <span className="font-display text-3xl leading-none">PKBA</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-white/70">Le club de parkour du Bassin d&apos;Arcachon, à Gujan-Mestras.</p>
          <ul className="flex flex-wrap gap-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex h-10 items-center gap-2 rounded-full pl-3 pr-4 text-sm ring-1 ring-inset ring-white/30 hover:bg-white hover:text-ink"
                >
                  <social.Icon size={16} aria-hidden="true" />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-bold">{column.title}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-sm font-bold">Nous trouver</h2>
          <address className="mt-3 flex flex-col gap-2 text-sm not-italic text-white/70">
            <a href={CLUB.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              {CLUB.address.street}
              <br />
              {CLUB.address.postalCode} {CLUB.address.city}
            </a>
            <a href={CLUB.contact.phoneHref} className="transition-colors hover:text-white">
              {CLUB.contact.phone}
            </a>
            <a href={`mailto:${CLUB.contact.email}`} className="transition-colors hover:text-white">
              {CLUB.contact.email}
            </a>
          </address>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="rounded-lg bg-white p-1.5">
            <Image src="/images/ffgym-logo.png" alt="Club affilié à la Fédération Française de Gymnastique" width={288} height={143} className="h-8 w-auto" />
          </span>
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} PKBA, Parkour Bassin d&apos;Arcachon. Site par{' '}
            <a href="https://klyx.fr/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
              Klyx
            </a>
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {LEGAL.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-xs text-white/60 transition-colors hover:text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
)
