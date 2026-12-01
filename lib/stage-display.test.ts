import { describe, expect, it } from 'vitest'
import { STAGES } from '@/content/stages'
import { formatDuration, formatHours, getHourBounds, getStageFormulesSummary, getStageWeeks, numberWord } from './stage-display'

describe('stage display', () => {
  it('splits the Noël stage into two weeks', () => {
    expect(getStageWeeks(STAGES['noel-2026'])).toEqual([
      { index: 0, fromDay: 21, toDay: 23, month: 'déc.', label: 'Semaine 1, du lundi au mercredi' },
      { index: 1, fromDay: 28, toDay: 30, month: 'déc.', label: 'Semaine 2, du lundi au mercredi' },
    ])
  })

  it('formats hour ranges', () => {
    expect(formatHours('10h-16h')).toBe('10 h à 16 h')
    expect(formatHours('16h-17h30')).toBe('16 h à 17 h 30')
  })

  it('summarises formules without inventing a price', () => {
    expect(getStageFormulesSummary(STAGES['noel-2026'])).toBe(
      'Journée 10 h à 16 h dès 8 ans, 25 €. Découverte 16 h à 17 h 30 dès 6 ans.',
    )
  })

  it('derives durations and bounds from hour ranges', () => {
    expect(formatDuration('16h-17h30')).toBe('1 h 30')
    expect(formatDuration('10h-16h')).toBe('6 h')
    expect(getHourBounds('10h-16h')).toEqual({ start: '10 h', end: '16 h' })
  })

  it('spells small numbers in french', () => {
    expect(numberWord(6)).toBe('six')
    expect(numberWord(42)).toBe('42')
  })
})
