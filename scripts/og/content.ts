import { articles } from '@/content/articles'
import { CLUB } from '@/content/club'
import { SEASON_LABEL } from '@/content/schedule'
import { FORMULES } from '@/content/stages'

type Card = { key: string; title: string; subtitle?: string; chip?: string; photo?: string; product?: string; position?: string }

const season = SEASON_LABEL.replace(/\s/g, '').replace('/', '-')
const longDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

export const CARDS: Card[] = [
  { key: 'home', title: 'Parkour dès 3 ans', subtitle: `Le club du Bassin d'Arcachon, à ${CLUB.address.city}`, photo: '/images/club/img_4970.webp', position: '70% center' },
  { key: 'inscription', title: `Préinscriptions ${season}`, subtitle: 'Rapide et sans engagement, dès 3 ans', chip: `Saison ${season}`, photo: '/images/club/img_4912.webp' },
  { key: 'horaires', title: 'Horaires et tarifs', subtitle: 'Groupes loisirs dès 3 ans et compétition', chip: `Saison ${season}`, photo: '/images/club/img_4917.webp' },
  { key: 'stage', title: 'Stages de parkour', subtitle: `Pendant les vacances, dès ${FORMULES[2].minAge} ans`, chip: 'Journée ou découverte', photo: '/images/club/img_5124.webp', position: 'center 30%' },
  { key: 'planning', title: 'Le calendrier du club', subtitle: 'Stages, compétitions et événements', photo: '/images/club/img_5078.webp' },
  { key: 'boutique', title: 'Boutique officielle', subtitle: 'T-shirts, sweats et shorts du club', product: '/images/mockups/tshirt/front_white.webp' },
  { key: 'tshirt', title: 'T-shirt officiel', subtitle: "Personnalisable avec le nom de l'athlète", chip: 'Boutique PKBA', product: '/images/mockups/tshirt/front_white.webp' },
  { key: 'hoodie', title: 'Sweat à capuche', subtitle: 'Le sweat officiel du club', chip: 'Boutique PKBA', product: '/images/mockups/hoodie/front-black.webp' },
  { key: 'shorts', title: 'Short athlétique', subtitle: 'Respirant, séchage rapide', chip: 'Boutique PKBA', product: '/images/mockups/shorts/shorts-front.webp' },
  { key: 'actualites', title: 'Actualités du club', subtitle: 'Compétitions, stages et vie du club', photo: '/images/club/img_5065.webp' },
  { key: 'contact', title: 'Contact', subtitle: `${CLUB.contact.phone}, ${CLUB.address.city}`, photo: '/images/club/img_5047.webp' },
  { key: 'anniversaires', title: 'Ta fête version parkour', subtitle: 'Dès 6 ans, le samedi après-midi', chip: 'Anniversaires', photo: '/images/club/img_5064.webp' },
  { key: 'privatisation', title: 'Privatisez la salle', subtitle: "Jusqu'à 20 personnes, coach et matériel inclus", photo: '/images/club/img_4970.webp', position: '70% center' },
  { key: 'cours-prive', title: 'Cours privé', subtitle: 'Coaching un à un, sur rendez-vous', photo: '/images/club/img_5048.webp' },
  { key: 'covoiturage', title: 'Covoiturage', subtitle: 'Entre les familles du club', photo: '/images/club/img_4915.webp' },
  { key: 'donations', title: 'Soutenez le club', subtitle: 'Un don sur HelloAsso, sans commission', photo: '/images/club/img_4919.webp' },
  ...articles.map((article) => ({
    key: `article-${article.slug}`,
    title: article.title,
    chip: `Actualités, ${longDate(article.date)}`,
    photo: article.image,
  })),
]
