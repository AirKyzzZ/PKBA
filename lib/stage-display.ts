import type { StageConfig } from '@/content/stages'
import { FORMULES } from '@/content/stages'

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
const DAY_NAMES = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']

const asDate = (iso: string) => new Date(`${iso}T12:00:00Z`)

export type StageWeek = {
  index: number
  fromDay: number
  toDay: number
  month: string
  label: string
}

export const getStageWeeks = (stage: StageConfig): StageWeek[] => {
  const byWeek = new Map<number, string[]>()
  for (const day of stage.days) byWeek.set(day.weekIndex, [...(byWeek.get(day.weekIndex) ?? []), day.date])
  return Array.from(byWeek.entries()).map(([index, dates], position) => {
    const first = asDate(dates[0])
    const last = asDate(dates[dates.length - 1])
    const range =
      dates.length === 1
        ? `le ${DAY_NAMES[first.getUTCDay()]}`
        : `du ${DAY_NAMES[first.getUTCDay()]} au ${DAY_NAMES[last.getUTCDay()]}`
    return {
      index,
      fromDay: first.getUTCDate(),
      toDay: last.getUTCDate(),
      month: MONTHS[last.getUTCMonth()],
      label: `Semaine ${position + 1}, ${range}`,
    }
  })
}

export const formatHours = (range: string) => range.replace(/(\d+)h(\d*)/g, (_, h, m) => `${h} h${m ? ` ${m}` : ''}`).replace('-', ' à ')

export const getStageFormulesSummary = (stage: StageConfig) => {
  const f1 = FORMULES[1]
  const f2 = FORMULES[2]
  const f2Price = stage.formule2Price === null ? '' : `, ${stage.formule2Price} €`
  return `Journée ${formatHours(f1.time)} dès ${f1.minAge} ans, ${f1.pricePerDay} €. Découverte ${formatHours(f2.time)} dès ${f2.minAge} ans${f2Price}.`
}

const NUMBER_WORDS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze']

export const numberWord = (value: number) => NUMBER_WORDS[value] ?? String(value)

const toMinutes = (hour: string) => {
  const [h, m] = hour.split('h')
  return Number(h) * 60 + Number(m || 0)
}

export const getHourBounds = (range: string) => {
  const [start, end] = range.split('-')
  return { start: formatHours(start), end: formatHours(end) }
}

export const formatDuration = (range: string) => {
  const [start, end] = range.split('-')
  const total = toMinutes(end) - toMinutes(start)
  const hours = Math.floor(total / 60)
  const minutes = total % 60
  return minutes ? `${hours} h ${minutes}` : `${hours} h`
}
