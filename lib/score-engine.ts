import type { Sex } from './types'
import { computeCombinedPoints } from './combined-scoring'

export type ScoreModality = 'outdoor' | 'short-track'

/**
 * SPIKEZONE Score:
 * 1. Combined Events scoring table when an official table exists.
 * 2. World Athletics Result Score as fallback.
 */
export function computeScorePoints(
  eventId: string,
  sex: Sex,
  markValue: number,
  modality: ScoreModality = 'outdoor',
): number {
  const combined = computeCombinedPoints(eventId, sex, markValue)

  if (combined > 0) {
    return combined
  }

  // WA fallback will be connected here.
  void modality
  return 0
}
