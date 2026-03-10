import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { modules } from '../data/modules'
import { sm2, isDueForReview, getInitialCardState } from '../utils/sm2'
import { loadProgress, saveProgress } from '../utils/storage'
import type { Rating } from '../types'

const ratingLabels: { value: Rating; label: string; color: string }[] = [
  { value: 0, label: 'Keine Ahnung', color: 'bg-red-600' },
  { value: 1, label: 'Falsch', color: 'bg-red-500' },
  { value: 2, label: 'Klingelt', color: 'bg-orange-500' },
  { value: 3, label: 'Unsicher', color: 'bg-yellow-500' },
  { value: 4, label: 'Gewusst', color: 'bg-green-500' },
  { value: 5, label: 'Sofort!', color: 'bg-emerald-500' },
]

export default function Flashcards() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const [flipped, setFlipped] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sessionDone, setSessionDone] = useState(false)
  const [reviewed, setReviewed] = useState(0)

  const allCards = useMemo(() => {
    if (moduleId) {
      const mod = modules.find((m) => m.id === Number(moduleId))
      return mod?.flashcards ?? []
    }
    return modules.flatMap((m) => m.flashcards)
  }, [moduleId])

  const dueCards = useMemo(() => {
    const progress = loadProgress()
    return allCards.filter((card) => {
      const state = progress.flashcardState[card.id]
      if (!state) return true
      return isDueForReview(state.nextReview)
    })
  }, [allCards])

  const currentCard = dueCards[currentIndex]

  const handleRating = (quality: Rating) => {
    if (!currentCard) return

    const progress = loadProgress()
    const prev = progress.flashcardState[currentCard.id] ?? getInitialCardState()
    const result = sm2(quality, prev.easiness, prev.interval, prev.repetitions)

    progress.flashcardState[currentCard.id] = result

    // Update module progress
    const mod = modules.find((m) => m.flashcards.some((f) => f.id === currentCard.id))
    if (mod) {
      if (!progress.moduleProgress[mod.id]) {
        progress.moduleProgress[mod.id] = { theoryRead: false, flashcardsReviewed: 0, challengesCompleted: 0 }
      }
      const reviewedIds = new Set(
        mod.flashcards
          .filter((f) => progress.flashcardState[f.id]?.repetitions > 0)
          .map((f) => f.id)
      )
      if (quality >= 3) reviewedIds.add(currentCard.id)
      progress.moduleProgress[mod.id].flashcardsReviewed = reviewedIds.size
    }

    saveProgress(progress)
    setFlipped(false)
    setReviewed((r) => r + 1)

    if (currentIndex + 1 >= dueCards.length) {
      setSessionDone(true)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  const moduleName = moduleId
    ? modules.find((m) => m.id === Number(moduleId))?.title ?? 'Modul'
    : 'Alle Module'

  if (dueCards.length === 0 || sessionDone) {
    return (
      <div className="px-4 pt-6 max-w-lg mx-auto text-center">
        <Link to="/" className="text-cyan-400 text-sm mb-4 inline-block">&larr; Zurueck</Link>
        <div className="mt-12">
          <span className="text-5xl">🎉</span>
          <h2 className="text-xl font-bold mt-4">
            {sessionDone ? `${reviewed} Karten gelernt!` : 'Keine Karten faellig'}
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            {sessionDone ? 'Gut gemacht! Komm spaeter wieder.' : 'Alle Karten sind auf dem neuesten Stand.'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link to="/" className="text-cyan-400 text-sm">&larr; Zurueck</Link>
        <span className="text-xs text-slate-400">{currentIndex + 1} / {dueCards.length}</span>
      </div>

      <p className="text-xs text-slate-500 mb-2">{moduleName}</p>

      {/* Card */}
      <div
        onClick={() => !flipped && setFlipped(true)}
        className={`bg-slate-800 rounded-2xl p-6 border min-h-[200px] flex items-center justify-center cursor-pointer transition-all ${
          flipped ? 'border-cyan-500/50' : 'border-slate-700 hover:border-slate-600'
        }`}
      >
        <div className="text-center">
          {!flipped ? (
            <>
              <p className="text-base leading-relaxed">{currentCard.front}</p>
              <p className="text-xs text-slate-500 mt-4">Tippe zum Aufdecken</p>
            </>
          ) : (
            <>
              <p className="text-xs text-slate-500 mb-2">Antwort:</p>
              <p className="text-base leading-relaxed text-cyan-100">{currentCard.back}</p>
            </>
          )}
        </div>
      </div>

      {/* Rating Buttons */}
      {flipped && (
        <div className="mt-4">
          <p className="text-xs text-slate-400 text-center mb-3">Wie gut wusstest du es?</p>
          <div className="grid grid-cols-3 gap-2">
            {ratingLabels.map(({ value, label, color }) => (
              <button
                key={value}
                onClick={() => handleRating(value)}
                className={`${color} text-white text-xs font-medium py-2 px-2 rounded-lg transition-all active:scale-95`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
