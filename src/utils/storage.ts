import type { UserProgress } from '../types'

const STORAGE_KEY = '3cu-progress'

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // corrupt data, reset
  }
  return getDefaultProgress()
}

export function saveProgress(progress: UserProgress): void {
  progress.lastActive = new Date().toISOString()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

function getDefaultProgress(): UserProgress {
  return {
    moduleProgress: {},
    flashcardState: {},
    lastActive: new Date().toISOString(),
  }
}

export function getModuleCompletion(progress: UserProgress, moduleId: number, totalCards: number, totalChallenges: number): number {
  const mp = progress.moduleProgress[moduleId]
  if (!mp) return 0

  let score = 0
  const weights = { theory: 30, flashcards: 50, challenges: 20 }

  if (mp.theoryRead) score += weights.theory
  if (totalCards > 0) score += (mp.flashcardsReviewed / totalCards) * weights.flashcards
  if (totalChallenges > 0) score += (mp.challengesCompleted / totalChallenges) * weights.challenges

  return Math.min(100, Math.round(score))
}
