import type { Rating } from '../types'

/**
 * SM-2 Spaced Repetition Algorithm
 *
 * Bewertet eine Lernkarte basierend auf der Antwortqualitaet (0-5):
 * 0 = Keine Ahnung
 * 1 = Falsch, aber nach Aufdecken erkannt
 * 2 = Falsch, aber es klingelt
 * 3 = Richtig, aber unsicher
 * 4 = Richtig, leichte Ueberlegung
 * 5 = Sofort gewusst
 */
export function sm2(
  quality: Rating,
  prevEasiness: number,
  prevInterval: number,
  prevRepetitions: number
): { easiness: number; interval: number; repetitions: number; nextReview: string } {
  // Easiness Factor berechnen
  let easiness = prevEasiness + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  if (easiness < 1.3) easiness = 1.3

  let interval: number
  let repetitions: number

  if (quality < 3) {
    // Falsch -> zurueck auf Anfang
    repetitions = 0
    interval = 1
  } else {
    repetitions = prevRepetitions + 1
    if (repetitions === 1) {
      interval = 1
    } else if (repetitions === 2) {
      interval = 6
    } else {
      interval = Math.round(prevInterval * easiness)
    }
  }

  const nextReview = new Date()
  nextReview.setDate(nextReview.getDate() + interval)

  return {
    easiness: Math.round(easiness * 100) / 100,
    interval,
    repetitions,
    nextReview: nextReview.toISOString().split('T')[0],
  }
}

export function isDueForReview(nextReview: string): boolean {
  const today = new Date().toISOString().split('T')[0]
  return nextReview <= today
}

export function getInitialCardState() {
  return {
    easiness: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: new Date().toISOString().split('T')[0],
  }
}
