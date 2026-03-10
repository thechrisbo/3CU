interface Props {
  percent: number
  className?: string
}

export default function ProgressBar({ percent, className = '' }: Props) {
  return (
    <div className={`w-full bg-slate-700 rounded-full h-2 ${className}`}>
      <div
        className="bg-cyan-400 h-2 rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
      />
    </div>
  )
}
