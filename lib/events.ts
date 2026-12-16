import type { EventDef, Sex } from './types'
import { computeScorePoints, type ScoreModality } from './score-engine'

export const EVENTS: EventDef[] = [
  { id: '100m', name: '100m', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '200m', name: '200m', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '400m', name: '400m', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '800m', name: '800m', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '1500m', name: '1500m', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '100mH', name: '100m Hurdles', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '110mH', name: '110m Hurdles', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: '400mH', name: '400m Hurdles', kind: 'track', unit: 's', lowerIsBetter: true },
  { id: 'LJ', name: 'Long Jump', kind: 'field', unit: 'm', lowerIsBetter: false },
  { id: 'HJ', name: 'High Jump', kind: 'field', unit: 'm', lowerIsBetter: false },
  { id: 'TJ', name: 'Triple Jump', kind: 'field', unit: 'm', lowerIsBetter: false },
  { id: 'SP', name: 'Shot Put', kind: 'field', unit: 'm', lowerIsBetter: false },
  { id: 'JT', name: 'Javelin', kind: 'field', unit: 'm', lowerIsBetter: false },
  { id: "60m", name: "60m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "80m", name: "80m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "150m", name: "150m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "300m", name: "300m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "500m", name: "500m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "600m", name: "600m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "1000m", name: "1000m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "2000m", name: "2000m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "3000m", name: "3000m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "5000m", name: "5000m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "10000m", name: "10000m", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "60mH", name: "60m Hurdles", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "80mH", name: "80m Hurdles", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "300mH", name: "300m Hurdles", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "1500mSC", name: "1500m Steeplechase", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "2000mSC", name: "2000m Steeplechase", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "3000mSC", name: "3000m Steeplechase", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "1000mRW", name: "1000m Race Walk", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "2000mRW", name: "2000m Race Walk", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "3000mRW", name: "3000m Race Walk", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "5000mRW", name: "5000m Race Walk", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "10000mRW", name: "10000m Race Walk", kind: "track", unit: "s", lowerIsBetter: true },
  { id: "PV", name: "Pole Vault", kind: "field", unit: "m", lowerIsBetter: false },
  { id: "DT", name: "Discus Throw", kind: "field", unit: "m", lowerIsBetter: false },
  { id: "HT", name: "Hammer Throw", kind: "field", unit: "m", lowerIsBetter: false },
]

export function getEvent(eventId: string): EventDef | undefined {
  return EVENTS.find((e) => e.id === eventId)
}

/**
 * Official World Athletics points for a mark. Thin wrapper kept for existing callers;
 * the real implementation lives in lib/score-engine.ts.
 */
export function computeWaPoints(
  eventId: string,
  sex: Sex,
  markValue: number,
  modality: ScoreModality = 'outdoor',
): number {
  return computeScorePoints(eventId, sex, markValue, modality)
}

/**
 * Parse a user-entered mark string into a comparable numeric value.
 * Track times may be entered as "11.45" or "1:46.30" (min:sec).
 * Field marks are plain metres, e.g. "6.42".
 * Returns null when the format is not valid.
 */
export function parseMark(eventId: string, raw: string): { value: number; label: string } | null {
  const event = getEvent(eventId)
  if (!event) return null
  const trimmed = raw.trim()
  if (!trimmed) return null

  if (event.kind === 'field') {
    if (!/^\d{1,2}(\.\d{1,2})?$/.test(trimmed)) return null
    const value = Number.parseFloat(trimmed)
    if (Number.isNaN(value) || value <= 0) return null
    return { value, label: value.toFixed(2) }
  }

  // Track: either seconds "ss.xx" or "m:ss.xx"
  if (/^\d{1,2}\.\d{1,2}$/.test(trimmed)) {
    const value = Number.parseFloat(trimmed)
    if (Number.isNaN(value) || value <= 0) return null
    return { value, label: value.toFixed(2) }
  }
  const m = trimmed.match(/^(\d{1,2}):(\d{2})(\.\d{1,2})?$/)
  if (m) {
    const minutes = Number.parseInt(m[1], 10)
    const seconds = Number.parseInt(m[2], 10)
    const frac = m[3] ? Number.parseFloat(m[3]) : 0
    if (seconds >= 60) return null
    const value = minutes * 60 + seconds + frac
    return { value, label: trimmed }
  }
  return null
}

/** Format a numeric mark value back into a display label for a given event. */
export function formatMark(eventId: string, value: number): string {
  const event = getEvent(eventId)
  if (!event) return value.toFixed(2)
  if (event.kind === 'field') return `${value.toFixed(2)} m`
  if (value >= 60) {
    const minutes = Math.floor(value / 60)
    const seconds = value - minutes * 60
    return `${minutes}:${seconds.toFixed(2).padStart(5, '0')}`
  }
  return `${value.toFixed(2)}s`
}
