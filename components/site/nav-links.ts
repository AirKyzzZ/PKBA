export type NavLink = { label: string; href: string }

export const PRIMARY_NAV: NavLink[] = [
  { label: 'Horaires et tarifs', href: '/horaires' },
  { label: 'Stages', href: '/stage' },
  { label: 'Anniversaires', href: '/anniversaires' },
  { label: 'Boutique', href: '/boutique' },
  { label: 'Contact', href: '/contact' },
]

export const CLUB_NAV: NavLink[] = [
  { label: 'Planning des événements', href: '/planning' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Cours privé', href: '/cours-prive' },
  { label: 'Privatisation de la salle', href: '/privatisation' },
  { label: 'Covoiturage', href: '/covoiturage' },
  { label: 'Nous soutenir', href: '/donations' },
]

export const SIGNUP_LINK: NavLink = { label: 'Se préinscrire', href: '/inscription' }
