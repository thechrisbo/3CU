export interface Flashcard {
  id: string
  front: string
  back: string
  // SM-2 fields
  easiness: number      // EF >= 1.3
  interval: number      // days until next review
  repetitions: number   // consecutive correct
  nextReview: string    // ISO date string
}

export interface Challenge {
  id: string
  title: string
  description: string
  hint: string
  completed: boolean
}

export interface Module {
  id: number
  slug: string
  title: string
  icon: string
  description: string
  theory: string
  flashcards: Flashcard[]
  challenges: Challenge[]
}

export interface UserProgress {
  moduleProgress: Record<number, {
    theoryRead: boolean
    flashcardsReviewed: number
    challengesCompleted: number
  }>
  flashcardState: Record<string, {
    easiness: number
    interval: number
    repetitions: number
    nextReview: string
  }>
  lastActive: string
}

export type Rating = 0 | 1 | 2 | 3 | 4 | 5
