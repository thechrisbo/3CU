import { useState } from 'react'
import { Link } from 'react-router-dom'

interface Term {
  term: string
  definition: string
  module: string
}

const glossary: Term[] = [
  { term: 'CLAUDE.md', definition: 'Projektbeschreibung fuer Claude Code. Definiert Regeln, Architektur und Konventionen. Liegt im Projektwurzelverzeichnis.', module: 'Modul 1' },
  { term: 'REPL', definition: 'Read-Eval-Print-Loop. Interaktiver Chat-Modus von Claude Code wo du Befehle eingibst und sofort Antworten bekommst.', module: 'Modul 2' },
  { term: 'Session', definition: 'Ein Gespraechsfaden mit Claude Code. Hat eigenen Kontext (Gedaechtnis). Kann benannt, fortgesetzt und geforkt werden.', module: 'Modul 2' },
  { term: 'Plan Mode', definition: 'Nur-Lesen-Modus. Claude analysiert und plant, fuehrt aber nichts aus. Sicher fuer unbekannte Projekte.', module: 'Modul 2' },
  { term: 'Compact', definition: 'Zusammenfassung des bisherigen Kontexts um Platz zu schaffen. Details gehen verloren, Kernpunkte bleiben.', module: 'Modul 2' },
  { term: 'Hook', definition: 'Automatische Aktion die bei einem bestimmten Event ausgeloest wird. Garantiert Ausfuehrung (im Gegensatz zu Prompts).', module: 'Modul 3' },
  { term: 'PreToolUse', definition: 'Hook-Event das VOR einer Tool-Ausfuehrung feuert. Kann die Aktion blockieren (Exit Code 2).', module: 'Modul 3' },
  { term: 'PostToolUse', definition: 'Hook-Event das NACH einer Tool-Ausfuehrung feuert. Gut fuer Tests, Linting, Formatierung.', module: 'Modul 3' },
  { term: 'MCP', definition: 'Model Context Protocol. Universeller Standard der KI-Modelle mit externen Tools verbindet. Wie USB fuer KI.', module: 'Modul 4' },
  { term: 'MCP Server', definition: 'Ein Dienst der MCP spricht und Claude Zugang zu einem externen Tool gibt (z.B. GitHub, Datenbank, Home Assistant).', module: 'Modul 4' },
  { term: 'Transport', definition: 'Wie MCP-Daten uebertragen werden: HTTP (Remote), Stdio (lokal), SSE (veraltet).', module: 'Modul 4' },
  { term: 'Subagent', definition: 'Isolierte Claude-Instanz die eine Teilaufgabe erledigt. Eigener Kontext, verhindert Kontextueberladung.', module: 'Modul 5' },
  { term: 'Agent Team', definition: 'Bis zu 10 Subagents die parallel arbeiten. Opus koordiniert, Agents arbeiten an verschiedenen Dateien.', module: 'Modul 5' },
  { term: 'Skill', definition: 'Gespeichertes Expertenwissen als Markdown-Datei. Hat Trigger (auto/mention/keyword) und Anweisungen.', module: 'Modul 6' },
  { term: 'Haiku', definition: 'Schnellstes und guenstigstes Claude-Modell ($1/$5 pro MTok). Gut fuer einfache Tasks und Subagent-Exploration.', module: 'Modul 7' },
  { term: 'Sonnet', definition: 'Ausgewogenes Claude-Modell ($3/$15 pro MTok). Standard-Arbeitspferd fuer die meisten Aufgaben.', module: 'Modul 7' },
  { term: 'Opus', definition: 'Staerkstes Claude-Modell ($5/$25 pro MTok). Fuer komplexes Reasoning, Architektur, Security.', module: 'Modul 7' },
  { term: 'Prompt Caching', definition: 'Wiederverwendung von bereits verarbeitetem Kontext. Spart bis zu 90% der Input-Kosten.', module: 'Modul 7' },
  { term: 'Three-Layer Architecture', definition: 'Core (Hauptchat) + Delegation (Subagents) + Extension (MCP, Hooks, Skills, Plugins).', module: 'Modul 8' },
  { term: 'YOLO Mode', definition: 'Vollautonomer Modus ohne Permission-Abfragen. Fuer vertrauenswuerdige Umgebungen und Nacht-Sessions.', module: 'Modul 8' },
  { term: 'PWA', definition: 'Progressive Web App. Website die sich wie eine native App anfuehlt (Homescreen-Icon, offline-faehig).', module: 'Allgemein' },
  { term: 'Token', definition: 'Textfragment (~4 Zeichen). KI-Modelle rechnen in Tokens. Mehr Tokens = mehr Kosten.', module: 'Allgemein' },
]

export default function Glossary() {
  const [search, setSearch] = useState('')

  const filtered = glossary.filter(
    (t) =>
      t.term.toLowerCase().includes(search.toLowerCase()) ||
      t.definition.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <Link to="/" className="text-cyan-400 text-sm mb-4 inline-block">&larr; Zurueck</Link>
      <h1 className="text-xl font-bold mb-4">Glossar</h1>

      <input
        type="text"
        placeholder="Begriff suchen..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 mb-4"
      />

      <div className="space-y-3">
        {filtered.map((t) => (
          <div key={t.term} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-sm text-cyan-300">{t.term}</h3>
              <span className="text-[10px] text-slate-500 shrink-0">{t.module}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">{t.definition}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-slate-500 text-center py-8">Kein Treffer fuer "{search}"</p>
        )}
      </div>
    </div>
  )
}
