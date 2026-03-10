import { useParams, Link } from 'react-router-dom'
import { modules } from '../data/modules'
import { loadProgress, saveProgress } from '../utils/storage'

export default function ModulePage() {
  const { id } = useParams<{ id: string }>()
  const module = modules.find((m) => m.id === Number(id))

  if (!module) {
    return (
      <div className="px-4 pt-6 max-w-lg mx-auto">
        <p className="text-slate-400">Modul nicht gefunden.</p>
        <Link to="/" className="text-cyan-400 text-sm mt-2 inline-block">Zurueck</Link>
      </div>
    )
  }

  const markTheoryRead = () => {
    const progress = loadProgress()
    if (!progress.moduleProgress[module.id]) {
      progress.moduleProgress[module.id] = { theoryRead: false, flashcardsReviewed: 0, challengesCompleted: 0 }
    }
    progress.moduleProgress[module.id].theoryRead = true
    saveProgress(progress)
  }

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <Link to="/" className="text-cyan-400 text-sm mb-4 inline-block">&larr; Zurueck</Link>

      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{module.icon}</span>
        <div>
          <h1 className="text-xl font-bold">{module.title}</h1>
          <p className="text-sm text-slate-400">{module.description}</p>
        </div>
      </div>

      {/* Theorie */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3 text-cyan-400">Theorie</h2>
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 prose prose-invert prose-sm max-w-none">
          {module.theory.split('\n').map((line, i) => {
            if (line.startsWith('# ')) return <h2 key={i} className="text-lg font-bold text-white mt-4 mb-2">{line.replace('# ', '')}</h2>
            if (line.startsWith('## ')) return <h3 key={i} className="text-base font-semibold text-cyan-300 mt-3 mb-1">{line.replace('## ', '')}</h3>
            if (line.startsWith('### ')) return <h4 key={i} className="text-sm font-semibold text-cyan-200 mt-2 mb-1">{line.replace('### ', '')}</h4>
            if (line.startsWith('- ')) return <li key={i} className="text-slate-300 text-sm ml-4">{line.replace('- ', '')}</li>
            if (line.startsWith('> ')) return <blockquote key={i} className="border-l-2 border-cyan-500 pl-3 text-slate-300 italic text-sm my-2">{line.replace('> ', '')}</blockquote>
            if (line.startsWith('```')) return null
            if (line.trim() === '') return <br key={i} />
            return <p key={i} className="text-slate-300 text-sm leading-relaxed">{line}</p>
          })}
        </div>
        <button
          onClick={markTheoryRead}
          className="mt-3 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Theorie gelesen ✓
        </button>
      </section>

      {/* Lernkarten */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3 text-cyan-400">Lernkarten</h2>
        <Link
          to={`/lernkarten/${module.id}`}
          className="block bg-slate-800 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 transition-all text-center"
        >
          <span className="text-2xl">🃏</span>
          <p className="text-sm mt-2">{module.flashcards.length} Karten verfuegbar</p>
          <p className="text-xs text-slate-400 mt-1">Tippe zum Starten</p>
        </Link>
      </section>

      {/* Challenges */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3 text-cyan-400">Praxis-Challenges</h2>
        <div className="space-y-3">
          {module.challenges.map((ch) => (
            <div key={ch.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <h3 className="font-medium text-sm">{ch.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{ch.description}</p>
              <details className="mt-2">
                <summary className="text-xs text-cyan-400 cursor-pointer">Hinweis anzeigen</summary>
                <p className="text-xs text-slate-500 mt-1 pl-2">{ch.hint}</p>
              </details>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
