import Dashboard from '../components/Dashboard'

export default function Home() {
  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          <span className="text-cyan-400">3CU</span> Lernpfad
        </h1>
        <p className="text-sm text-slate-400 mt-1">Claude Code Upskilling</p>
      </div>
      <Dashboard />
    </div>
  )
}
