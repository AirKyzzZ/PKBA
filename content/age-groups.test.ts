import { describe, expect, it } from 'vitest'
import { AGE_GROUPS, getAgeGroupSlots, getAgeGroupTarif, isAgeGroupId } from './age-groups'
import { PREINSCRIPTION_GROUP_VALUES } from './schedule'

describe('age groups', () => {
  it('every group has at least one loisir slot', () => {
    for (const group of AGE_GROUPS) {
      const slots = getAgeGroupSlots(group)
      expect(slots.length, group.id).toBeGreaterThan(0)
      expect(slots.every((slot) => slot.category === 'loisir')).toBe(true)
    }
  })

  it('6-8 ans trains on wednesday and friday', () => {
    expect(getAgeGroupSlots(AGE_GROUPS[1]).map((slot) => slot.day)).toEqual(['Mercredi', 'Vendredi'])
  })

  it('resolves a real tarif for every group', () => {
    expect(AGE_GROUPS.map((group) => getAgeGroupTarif(group).price)).toEqual([265, 300, 350, 350])
  })

  it('maps to existing preinscription values', () => {
    for (const group of AGE_GROUPS) expect(PREINSCRIPTION_GROUP_VALUES).toContain(group.preinscriptionValue)
  })

  it('guards ids', () => {
    expect(isAgeGroupId('6-8')).toBe(true)
    expect(isAgeGroupId('competition')).toBe(false)
  })
})
