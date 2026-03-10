import { Link } from 'react-router-dom'
import type { Module } from '../types'
import ProgressBar from './ProgressBar'

interface Props {
  module: Module
  completion: number
}

export default function ModuleCard({ module, completion }: Props) {
  return (
    <Link
      to={`/modul/${module.id}`}
      className="block bg-slate-800 rounded-xl p-4 border border-slate-700 hover:border-cyan-500/50 transition-all active:scale-[0.98]"
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl mt-0.5">{module.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-sm truncate">{module.title}</h3>
            <span className="text-xs text-slate-400 shrink-0">{completion}%</span>
          </div>
          <p className="text-xs text-slate-400 mt-1 line-clamp-1">{module.description}</p>
          <ProgressBar percent={completion} className="mt-2" />
        </div>
      </div>
    </Link>
  )
}
