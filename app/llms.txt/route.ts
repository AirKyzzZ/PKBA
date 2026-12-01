import { articles } from '@/content/articles'
import { CLUB, CLUB_MEMBERS } from '@/content/club'
import { getUpcomingEvents } from '@/content/events'
import { SEASON_LABEL, SEASON_START, WEEKLY_SCHEDULE } from '@/content/schedule'
import { PAGE_SEO } from '@/content/seo'
import { FORMULES, getUpcomingStages } from '@/content/stages'
import { SEASON_TARIFS } from '@/content/tarifs'

export const dynamic = 'force-static'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pkba.vertiflow.fr'

const longDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

const body = () => {
  const schedule = WEEKLY_SCHEDULE.filter((day) => day.slots.length)
    .map((day) => `- ${day.day} : ${day.slots.map((slot) => `${slot.group} (${slot.time.replace(' / ', ' à ')})`).join(', ')}`)
    .join('\n')
  const tarifs = SEASON_TARIFS.map((row) => `- ${row.group}, ${row.duration} : ${row.price} € la saison`).join('\n')
  const stages = getUpcomingStages()
    .map((stage) => `- ${stage.fullLabel} : ${stage.period}. Journée ${FORMULES[1].time} dès ${FORMULES[1].minAge} ans, ${FORMULES[1].pricePerDay} € par jour. Découverte ${FORMULES[2].time} dès ${FORMULES[2].minAge} ans.`)
    .join('\n')
  const events = getUpcomingEvents(6)
    .map((event) => `- ${longDate(event.startDate)}${event.endDate ? ` au ${longDate(event.endDate)}` : ''} : ${event.title}, ${event.location}`)
    .join('\n')
  const pages = Object.values(PAGE_SEO)
    .map((page) => `- [${page.title}](${SITE_URL}${page.path}) : ${page.description}`)
    .join('\n')
  const news = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map((article) => `- [${article.title}](${SITE_URL}/actualites/${article.slug}/) (${longDate(article.date)}) : ${article.excerpt}`)
    .join('\n')

  return `# PKBA, Parkour Bassin d'Arcachon

> Club de parkour associatif affilié à la Fédération Française de Gymnastique, installé à ${CLUB.address.city} (Gironde) sur le Bassin d'Arcachon. Cours encadrés par des coachs diplômés dès 3 ans, du loisir à la compétition, ${CLUB_MEMBERS} adhérents.

## Infos pratiques

- Adresse : ${CLUB.address.street}, ${CLUB.address.postalCode} ${CLUB.address.city}
- Téléphone : ${CLUB.contact.phone}
- Email : ${CLUB.contact.email}
- Instagram : ${CLUB.social.instagram}${CLUB.social.facebook ? `\n- Facebook : ${CLUB.social.facebook}` : ''}
- Saison ${SEASON_LABEL.replace(/\s/g, '')}, reprise des cours le ${longDate(SEASON_START)}
- Préinscription en ligne : ${SITE_URL}/inscription/

## Planning de la semaine

${schedule}

## Tarifs de la saison

${tarifs}

## Stages pendant les vacances

${stages || '- Les dates du prochain stage seront annoncées sur le site.'}

## Prochains événements

${events}

## Pages du site

${pages}

## Dernières actualités

${news}
`
}

export const GET = () => new Response(body(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
