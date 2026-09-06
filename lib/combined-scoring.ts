import type { Sex } from './types'

type ScoringFormula = {
  a: number
  b: number
  c: number
  kind: 'track' | 'jump' | 'throw'
}

const COMBINED_TABLES: Record<string, Partial<Record<Sex, ScoringFormula>>> = {
  '100m': {
    M: { a: 25.4347, b: 18.0, c: 1.81, kind: 'track' },
    F: { a: 17.8570, b: 21.0, c: 1.81, kind: 'track' },
  },
  '200m': {
    M: { a: 5.8425, b: 38.0, c: 1.81, kind: 'track' },
    F: { a: 4.99087, b: 42.5, c: 1.81, kind: 'track' },
  },
  '400m': {
    M: { a: 1.53775, b: 82.0, c: 1.81, kind: 'track' },
    F: { a: 1.34285, b: 91.7, c: 1.81, kind: 'track' },
  },
  '800m': {
    F: { a: 0.11193, b: 254.0, c: 1.88, kind: 'track' },
  },
  '1500m': {
    M: { a: 0.03768, b: 480.0, c: 1.85, kind: 'track' },
    F: { a: 0.02883, b: 535.0, c: 1.88, kind: 'track' },
  },
  '100mH': {
    F: { a: 9.23076, b: 26.7, c: 1.835, kind: 'track' },
  },
  '110mH': {
    M: { a: 5.74352, b: 28.5, c: 1.92, kind: 'track' },
  },
  '60m': {
    M: { a: 58.0150, b: 11.5, c: 1.81, kind: 'track' },
  },
  '60mH': {
    M: { a: 20.5173, b: 15.5, c: 1.92, kind: 'track' },
    F: { a: 20.0479, b: 17.0, c: 1.835, kind: 'track' },
  },
  'LJ': {
    M: { a: 0.14354, b: 220.0, c: 1.40, kind: 'jump' },
    F: { a: 0.188807, b: 210.0, c: 1.41, kind: 'jump' },
  },
  'HJ': {
    M: { a: 0.8465, b: 75.0, c: 1.42, kind: 'jump' },
    F: { a: 1.84523, b: 75.0, c: 1.348, kind: 'jump' },
  },
  'PV': {
    M: { a: 0.2797, b: 100.0, c: 1.35, kind: 'jump' },
    F: { a: 0.44125, b: 100.0, c: 1.35, kind: 'jump' },
  },
  'SP': {
    M: { a: 51.39, b: 1.5, c: 1.05, kind: 'throw' },
    F: { a: 56.0211, b: 1.5, c: 1.05, kind: 'throw' },
  },
  'DT': {
    M: { a: 12.91, b: 4.0, c: 1.10, kind: 'throw' },
    F: { a: 12.3311, b: 3.0, c: 1.10, kind: 'throw' },
  },
  'JT': {
    M: { a: 10.14, b: 7.0, c: 1.08, kind: 'throw' },
    F: { a: 15.9803, b: 3.8, c: 1.04, kind: 'throw' },
  },
  '1000m': {
    M: { a: 0.08713, b: 305.5, c: 1.85, kind: 'track' },
  },
}

export function computeCombinedPoints(
  eventId: string,
  sex: Sex,
  markValue: number,
  options?: { manualTiming?: boolean },
): number {
  const formula = COMBINED_TABLES[eventId]?.[sex]

  if (!formula || !Number.isFinite(markValue) || markValue <= 0) {
    return 0
  }

  let performance = markValue
  let b = formula.b

  if (options?.manualTiming && formula.kind === 'track') {
    if (eventId !== '1000m' && eventId !== '1500m') {
      performance += eventId === '400m' ? 0.14 : 0.24
    }
  }

  if (formula.kind === 'track') {
    const value = b - performance
    if (value <= 0) return 0
    return Math.floor(formula.a * Math.pow(value, formula.c))
  }

  if (formula.kind === 'jump') {
    const value = markValue * 100 - b
    if (value <= 0) return 0
    return Math.floor(formula.a * Math.pow(value, formula.c))
  }

  const value = markValue - b
  if (value <= 0) return 0
  return Math.floor(formula.a * Math.pow(value, formula.c))
}
