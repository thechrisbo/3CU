import { modules } from '../data/modules'
import { loadProgress, getModuleCompletion } from '../utils/storage'
import ModuleCard from './ModuleCard'

export default function Dashboard() {
  const progress = loadProgress()

  const totalCompletion = modules.reduce((sum, m) => {
    return sum + getModuleCompletion(progress, m.id, m.flashcards.length, m.challenges.length)
  }, 0) / modules.length

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400">Gesamtfortschritt</span>
          <span className="text-sm font-semibold text-cyan-400">{Math.round(totalCompletion)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${totalCompletion}%` }}
          />
        </div>
      </div>

      <div className="grid gap-3">
        {modules.map((m) => (
          <ModuleCard
            key={m.id}
            module={m}
            completion={getModuleCompletion(progress, m.id, m.flashcards.length, m.challenges.length)}
          />
        ))}
      </div>
    </div>
  )
}
