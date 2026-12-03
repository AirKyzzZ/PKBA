export const CLUB = {
  name: 'Parkour Bassin d\'Arcachon',
  shortName: 'PKBA',
  address: {
    street: '4 Av. de L\'actipôle',
    postalCode: '33470',
    city: 'Gujan-Mestras',
    country: 'FR',
    full: '4 Av. de L\'actipôle, 33470 Gujan-Mestras',
    geo: {
      latitude: 44.6092918,
      longitude: -1.0725013,
    },
  },
  google: {
    mapsUrl: 'https://share.google/UrLrtmfeh45d819kt',
    reviewUrl: 'https://g.page/r/CdKrCf5LnFWiEBM/review',
    embedSrc:
      'https://www.google.com/maps?q=Parkour+Bassin+d%27Arcachon%2C+4+Av.+de+L%27actipole%2C+33470+Gujan-Mestras&output=embed',
  },
  contact: {
    phone: '06 60 14 71 44',
    phoneHref: 'tel:+33660147144',
    email: 'parkourBA33@gmail.com',
  },
  social: {
    instagramHandle: 'parkourbassindarcachon',
    instagram: 'https://instagram.com/parkourbassindarcachon',
    facebook: 'https://www.facebook.com/parkourbassindarcachon' as string | null,
  },
  donationUrl: 'https://www.helloasso.com/associations/parkour-bassin-d-arcachon/formulaires/1',
  travelTime: {
    arcachon: '15 min',
    laTeste: '10 min',
    bordeaux: '50 min',
  },
} as const

export const CLUB_MEMBERS = 105

export type ClubMilestone = {
  date: string
  title: string
  text: string
  image: string
  href?: string
}

export const CLUB_HISTORY: ClubMilestone[] = [
  {
    date: 'Sept. 2025',
    title: 'Ouverture du club',
    text: 'Le club ouvre ses portes le 16 septembre. Un mois plus tard, une soixantaine d\'adhérents ont déjà rejoint l\'aventure.',
    image: '/images/club/img_4912.webp',
    href: '/actualites/bilan-premier-mois-pkba-60-adherents-septembre-2025',
  },
  {
    date: 'Avril 2026',
    title: 'Notre propre salle',
    text: 'PKBA s\'installe dans un hangar de 200 m² à Gujan-Mestras, notre premier local fixe.',
    image: '/images/club/img_4970.webp',
    href: '/actualites/nouveau-local-gujan-mestras-circuit-national-rennes-pkba',
  },
  {
    date: 'Juin 2026',
    title: 'Championnat de France',
    text: 'À Bourges, nos traceurs décrochent 4 podiums, dont un premier podium par équipe.',
    image: '/images/bourges-championnat-france-pkba.jpg',
    href: '/actualites/championnat-france-parkour-bourges-podiums-gala-pkba',
  },
  {
    date: 'Nov. 2026',
    title: 'Finale internationale',
    text: `4e place à Rouen. Le club compte aujourd'hui ${CLUB_MEMBERS} adhérents.`,
    image: '/images/ag-2026-nouveau-bureau-nfx-rouen-pkba.jpg',
    href: '/actualites/assemblee-generale-2026-nouveau-bureau-nfx-rouen-pkba',
  },
]
