import { WEEKLY_SCHEDULE, type ScheduleSlot } from './schedule'
import { SEASON_TARIFS } from './tarifs'

export type AgeGroupId = '3-5' | '6-8' | '8-12' | '12+'

export type AgeGroup = {
  id: AgeGroupId
  tab: string
  title: string
  description: string
  image: string
  tarifGroup: string
  slotGroups: string[]
  preinscriptionValue: string
}

export const AGE_GROUPS: AgeGroup[] = [
  {
    id: '3-5',
    tab: '3-5 ans',
    title: 'Petits traceurs 3-5 ans',
    description: "Éveil, équilibre et premières roulades, en jouant. Un groupe de petits, le mercredi matin.",
    image: '/images/club/img_4917.webp',
    tarifGroup: 'Loisirs 3-5 ans',
    slotGroups: ['Loisir 3/5 ans'],
    preinscriptionValue: 'Loisir 3-5 ans',
  },
  {
    id: '6-8',
    tab: '6-8 ans',
    title: 'Loisirs 6-8 ans',
    description: 'Sauts, roulades et passements, en groupe de même âge. Choisissez le jour qui vous arrange.',
    image: '/images/club/img_4912.webp',
    tarifGroup: 'Loisirs 6-8 ans',
    slotGroups: ['Loisir 6/8 ans'],
    preinscriptionValue: 'Loisir 6-8 ans',
  },
  {
    id: '8-12',
    tab: '8-12 ans',
    title: 'Loisirs 8-12 ans',
    description: 'Barres, murs et blocs, pour progresser à son rythme, du débutant au confirmé.',
    image: '/images/club/img_5065.webp',
    tarifGroup: 'Loisirs +8 ans',
    slotGroups: ['Loisir 8/12 ans', 'Loisir 9/12 ans'],
    preinscriptionValue: 'Loisir 8-12 ans',
  },
  {
    id: '12+',
    tab: '+12 ans',
    title: 'Loisirs ados et adultes',
    description: 'Pour les plus de 12 ans, débutants ou déjà traceurs. Technique, enchaînements et créativité.',
    image: '/images/club/img_5048.webp',
    tarifGroup: 'Loisirs +8 ans',
    slotGroups: ['Loisir +12 ans'],
    preinscriptionValue: 'Loisir +12 ans',
  },
]

export type AgeGroupSlot = ScheduleSlot & { day: string }

export const getAgeGroupSlots = (group: AgeGroup): AgeGroupSlot[] =>
  WEEKLY_SCHEDULE.flatMap((day) =>
    day.slots.filter((slot) => group.slotGroups.includes(slot.group)).map((slot) => ({ ...slot, day: day.day })),
  )

export const getAgeGroupTarif = (group: AgeGroup) => {
  const tarif = SEASON_TARIFS.find((row) => row.group === group.tarifGroup)
  if (!tarif) throw new Error(`No tarif for ${group.tarifGroup}`)
  return tarif
}

export const isAgeGroupId = (value: string | null | undefined): value is AgeGroupId =>
  AGE_GROUPS.some((group) => group.id === value)
