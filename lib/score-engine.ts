import type { Sex } from './types'
import { WA_COEFFICIENTS } from './wa-scoring-coefficients'

export type ScoreModality = 'outdoor' | 'short-track'

/** Field events: higher mark is better. Everything else is a time. */
const FIELD_EVENTS = new Set(['HJ', 'PV', 'LJ', 'TJ', 'SP', 'DT', 'HT', 'JT'])

function lookup(eventId: string, sex: Sex, modality: ScoreModality) {
  return (
    WA_COEFFICIENTS[`${eventId}|${sex}|${modality}`] ??
    // Field events and events without a separate indoor table use the outdoor one
    WA_COEFFICIENTS[`${eventId}|${sex}|outdoor`]
  )
}

/** True when the event has an official World Athletics scoring table for this sex. */
export function hasOfficialScoring(eventId: string, sex: Sex): boolean {
  return WA_COEFFICIENTS[`${eventId}|${sex}|outdoor`] !== undefined
}

/**
 * SPIKEZONE Score: official World Athletics Scoring Tables (2025 edition).
 *
 * - Times in seconds, field marks in metres.
 * - Short-track (indoor) uses the indoor tables where World Athletics publishes them.
 * - Returns 0 for events without an official table (e.g. 80m, 150m, youth hurdles)
 *   and for marks below the 1-point level.
 */
export function computeScorePoints(
  eventId: string,
  sex: Sex,
  markValue: number,
  modality: ScoreModality = 'outdoor',
): number {
  const coef = lookup(eventId, sex, modality)
  if (!coef || !Number.isFinite(markValue) || markValue <= 0) return 0
  const [a, b, c, limit] = coef
  const isField = FIELD_EVENTS.has(eventId)

  // Marks are measured to the hundredth: times round up, distances round down.
  // The small epsilon guards against floating point noise (e.g. 10.1 * 100).
  const x = isField
    ? Math.floor(markValue * 100 + 1e-6) / 100
    : Math.ceil(markValue * 100 - 1e-6) / 100

  if (isField ? x < limit : x > limit) return 0

  return Math.max(0, Math.round(a * x * x + b * x + c))
}
