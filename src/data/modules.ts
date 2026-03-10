import type { Module } from '../types'

export const modules: Module[] = [
  {
    id: 1,
    slug: 'config',
    title: 'CLAUDE.md & Konfiguration',
    icon: '⚙️',
    description: 'Wie Claude "denkt" und wie du ihn steuerst',
    theory: `# CLAUDE.md & Konfiguration

## Warum das wichtig ist

CLAUDE.md ist DER wichtigste Hebel fuer gute Ergebnisse mit Claude Code. Ohne CLAUDE.md arbeitet Claude "blind" - er kennt dein Projekt nicht, deine Regeln nicht, deinen Stil nicht.

Stell dir vor du stellst einen neuen Mitarbeiter ein. Ohne Einarbeitung macht er halt irgendwas. Mit einer guten Einarbeitungsmappe weiss er sofort worauf es ankommt. CLAUDE.md ist diese Mappe.

## Was ist CLAUDE.md?

Eine Textdatei im Hauptverzeichnis deines Projekts. Sie beschreibt:
- Was macht das Projekt? Fuer wen?
- Welcher Tech-Stack wird genutzt?
- Welche Regeln gelten (Stil, Sprache, Konventionen)?
- Wie ist der Code aufgebaut?

Laut dem Claude Code Guide: "The single highest-leverage thing you can do for quality."

## Beispiel CLAUDE.md

So koennte ein einfaches CLAUDE.md aussehen:

# Mein Projekt - Eine Lernapp fuer Claude Code
React + TypeScript + Tailwind

## Regeln:
- Deutsche Kommentare
- Tests vor jedem Commit
- Keine console.log in Production
- Funktionen unter 50 Zeilen halten

## Ordnerstruktur:
- src/components/ = UI-Bausteine
- src/pages/ = Seitenansichten
- src/utils/ = Hilfsfunktionen

Dein ClaudeClaw hat bereits ein Profi-CLAUDE.md. Schau es dir an unter /opt/claudeclaw/CLAUDE.md - dort siehst du Persona, Regeln, Tech-Stack und Architektur in Aktion.

## Die 3 Konfigurations-Ebenen

### Ebene 1: CLAUDE.md (Projektbeschreibung)
Was das Projekt ist und wie Claude arbeiten soll. Liegt im Projektordner, wird von Claude beim Start gelesen.

### Ebene 2: settings.json (Einstellungen)
JSON-Dateien die steuern WAS Claude darf und WIE er arbeitet:

Es gibt 6 Stufen, von hoechster zu niedrigster Prioritaet:
1. Enterprise (managed-settings.json) - IT-Admin Vorgaben
2. CLI Flags - Was du beim Starten angibst (--model opus)
3. Lokal (.claude/settings.local.json) - Deine persoenlichen Projekteinstellungen
4. Shared (.claude/settings.json) - Team-Einstellungen (in Git eingecheckt)
5. User (~/.claude/settings.json) - Deine globalen Einstellungen
6. State (~/.claude.json) - Automatischer Laufzeit-Zustand

Die Regel: Hoehere Ebene gewinnt immer. Wenn dein Admin sagt "kein Opus", kannst du das nicht ueberschreiben. Wie Kleidungsschichten - Enterprise ist der Wintermantel, User-Settings das T-Shirt darunter.

### Ebene 3: Environment Variables (Umgebungsvariablen)
Spezielle Einstellungen die VOR dem Start gesetzt werden:
- ANTHROPIC_MODEL: Standardmodell aendern
- MAX_THINKING_TOKENS: Wie tief Claude nachdenken darf
- DISABLE_TELEMETRY: Keine Nutzungsdaten senden
- CLAUDE_CODE_MAX_OUTPUT_TOKENS: Maximale Antwortlaenge

## Wichtige settings.json Optionen

- model: Welches KI-Modell (haiku/sonnet/opus)
- permissions: Was darf Claude automatisch tun? (allow/deny/ask Regeln)
- hooks: Automatische Aktionen bei Events
- outputStyle: Wie ausfuehrlich antwortet Claude? (Explanatory/Concise/Detailed/Tutorial)
- additionalDirectories: Zugriff auf Ordner ausserhalb des Projekts

## Was gehoert NICHT in CLAUDE.md?

- Secrets, API-Keys, Passwoerter (gehoeren in .env)
- Ausfuehrliche Tutorials (kurz und praegnant halten)
- Sich haeufig aendernde Infos (CLAUDE.md soll stabil sein)
- Persoenliche Einstellungen (die gehoeren in settings.local.json)`,
    flashcards: [
      {
        id: 'c1-1',
        front: 'Was ist CLAUDE.md?',
        back: 'Eine Projektbeschreibung/Anleitung fuer Claude Code. Steht im Projektwurzelverzeichnis und beschreibt Regeln, Architektur und Konventionen. "The single highest-leverage thing you can do for quality."',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-2',
        front: 'Wie viele Konfigurationsebenen hat Claude Code? Nenne sie in Prioritaetsreihenfolge.',
        back: '6 Ebenen: 1. Enterprise (hoechste), 2. CLI Flags, 3. Local (.claude/settings.local.json), 4. Shared (.claude/settings.json), 5. User (~/.claude/settings.json), 6. State (~/.claude.json, niedrigste)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-3',
        front: 'Wo liegt die Team-Konfiguration die in Git eingecheckt wird?',
        back: '.claude/settings.json (Shared Project Settings). Nie .local.json einchecken - die ist persoenlich.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-4',
        front: 'Was passiert wenn auf zwei Ebenen verschiedene Werte stehen?',
        back: 'Die hoehere Ebene gewinnt immer. Enterprise > CLI > Local > Shared > User > State. Wie Kleidungsschichten - der Wintermantel (Enterprise) ueberschreibt das T-Shirt (User).',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-5',
        front: 'Was gehoert NICHT in CLAUDE.md?',
        back: 'Secrets, API-Keys, Passwoerter (in .env). Ausfuehrliche Tutorials. Sich haeufig aendernde Infos. Persoenliche Einstellungen (in settings.local.json).',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-6',
        front: 'Was sind die 4 wichtigsten settings.json Optionen?',
        back: 'model (welches KI-Modell), permissions (allow/deny/ask Regeln), hooks (automatische Event-Aktionen), outputStyle (Explanatory/Concise/Detailed/Tutorial)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-7',
        front: 'Wofuer nutzt man Environment Variables statt settings.json?',
        back: 'Fuer Einstellungen die VOR dem Start feststehen muessen: Modellwahl (ANTHROPIC_MODEL), API-Endpunkt, Proxy-Konfiguration, Telemetrie-Steuerung.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c1-8',
        front: 'Was sind die 4 Output Styles in Claude Code?',
        back: 'Explanatory (Standard, ausfuehrlich), Concise (kurz und knapp), Detailed (mit vollem Kontext), Tutorial (Schritt-fuer-Schritt zum Lernen)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch1-1',
        title: 'ClaudeClaw CLAUDE.md analysieren',
        description: 'Oeffne /opt/claudeclaw/CLAUDE.md und identifiziere die 5 Hauptbereiche. Was faellt dir auf? Was wuerdest du anders machen?',
        hint: 'cat /opt/claudeclaw/CLAUDE.md | Achte auf: Persona, Regeln, Tech-Stack, Architektur, Sicherheit',
        completed: false,
      },
      {
        id: 'ch1-2',
        title: 'Eigenes CLAUDE.md schreiben',
        description: 'Erstelle ein CLAUDE.md fuer das 3CU-Projekt mit: 1) Projektname + Zweck, 2) Tech-Stack, 3) 3-5 Regeln, 4) Ordnerstruktur.',
        hint: 'Nutze das ClaudeClaw CLAUDE.md als Vorlage. Starte mit: "# 3CU - Claude Code Upskilling"',
        completed: false,
      },
      {
        id: 'ch1-3',
        title: 'Konfiguration erkunden',
        description: 'Finde heraus welche settings.json Dateien auf dem System existieren und was drinsteht. Wo ist was konfiguriert?',
        hint: 'Pruefe: ~/.claude/settings.json, .claude/settings.json, .claude/settings.local.json',
        completed: false,
      },
    ],
  },
  {
    id: 2,
    slug: 'sessions',
    title: 'Interaktion & Sessions',
    icon: '💬',
    description: 'REPL, Plan Mode, Sessions verwalten',
    theory: `# Interaktion & Sessions

## Die drei Modi

### 1. Interaktiver REPL
Das ist der Standardmodus wenn du \`claude\` tippst. Wie ein Chat - du schreibst, Claude antwortet, der Kontext bleibt erhalten.

### 2. Print Mode (-p)
Einmaliger Befehl, einmalige Antwort. Perfekt fuer Skripte:
\`\`\`
claude -p "Was macht diese Funktion?" < datei.ts
\`\`\`

### 3. Plan Mode
Nur Lesen, kein Ausfuehren. Claude schaut sich alles an, macht einen Plan, und wartet auf dein OK bevor er etwas aendert. Sicher fuer unbekannte Projekte.

## Sessions

Sessions sind wie Gespraechsfaeden. Jede Session hat einen Kontext (was bisher besprochen wurde).

- \`claude -c\` = Letzte Session fortsetzen
- \`/resume\` = Bestimmte Session laden
- \`/rename\` = Session benennen
- \`/compact\` = Kontext aufraeumen (bei langen Sessions)

**Wichtig:** Wenn der Kontext zu gross wird (>200k Tokens), komprimiert Claude automatisch. Das ist wie eine Zusammenfassung - Details gehen verloren, Kernpunkte bleiben.`,
    flashcards: [
      {
        id: 'c2-1',
        front: 'Was sind die drei Interaktionsmodi von Claude Code?',
        back: '1. Interaktiver REPL (Chat), 2. Print Mode (-p, einmaliger Befehl), 3. Plan Mode (nur lesen, kein ausfuehren)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c2-2',
        front: 'Wie setzt du eine vorherige Session fort?',
        back: 'claude -c (letzte Session) oder /resume (bestimmte Session auswaehlen)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c2-3',
        front: 'Was passiert bei /compact?',
        back: 'Claude fasst den bisherigen Kontext zusammen um Platz zu schaffen. Details gehen verloren, Kernpunkte bleiben.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c2-4',
        front: 'Wofuer ist der Plan Mode gut?',
        back: 'Sichere Erkundung: Claude liest und analysiert, fuehrt aber nichts aus. Gut fuer unbekannte Projekte oder wenn man erst einen Plan sehen will.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch2-1',
        title: 'Print Mode nutzen',
        description: 'Fuehre einen claude -p Befehl aus der eine Datei analysiert und das Ergebnis in eine Textdatei schreibt.',
        hint: 'claude -p "Erklaere diese Datei" < src/App.tsx > analyse.txt',
        completed: false,
      },
    ],
  },
  {
    id: 3,
    slug: 'hooks',
    title: 'Hooks',
    icon: '🪝',
    description: 'Automatische Aktionen bei Events',
    theory: `# Hooks

## Was sind Hooks?

Hooks sind **automatische Reaktionen auf Events**. Wie ein Tuerklingel-System: Wenn jemand klingelt (Event), geht automatisch die Kamera an (Hook).

## Events (wann passiert etwas?)

- **PreToolUse** - Bevor Claude ein Tool nutzt (kann blockieren!)
- **PostToolUse** - Nachdem ein Tool gelaufen ist
- **Stop** - Wenn Claude fertig ist mit Antworten
- **Notification** - Bei Benachrichtigungen

## Hook-Typen

1. **Command Hooks** - Fuehren ein Shell-Skript aus
2. **Prompt Hooks** - Fragen ein LLM (einmalig)
3. **Agent Hooks** - Starten einen Sub-Agent (mehrstufig)
4. **HTTP Hooks** - Rufen eine URL auf (Webhook)

## Warum Hooks statt Prompts?

> "Hooks garantieren Ausfuehrung, Prompts nicht."

Wenn du willst dass IMMER nach einem Edit formatiert wird - nimm einen Hook. Wenn du willst dass Claude MEISTENS guten Stil schreibt - reicht ein Prompt.

## Beispiel: Auto-Format nach Edit

\`\`\`json
{
  "hooks": {
    "PostToolUse": [{
      "matcher": "Edit|Write",
      "command": "npx prettier --write $FILE"
    }]
  }
}
\`\`\``,
    flashcards: [
      {
        id: 'c3-1',
        front: 'Was ist der Unterschied zwischen Hook und Prompt?',
        back: 'Hooks garantieren Ausfuehrung (deterministisch). Prompts sind Vorschlaege die Claude befolgen KANN aber nicht muss.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c3-2',
        front: 'Welches Event nutzt du um gefaehrliche Befehle zu blockieren?',
        back: 'PreToolUse - wird VOR der Ausfuehrung geprueft und kann mit Exit Code 2 blockieren.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c3-3',
        front: 'Nenne die 4 Hook-Typen.',
        back: '1. Command (Shell-Skript), 2. Prompt (LLM einmalig), 3. Agent (Sub-Agent mehrstufig), 4. HTTP (Webhook)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch3-1',
        title: 'Safety Hook analysieren',
        description: 'Schau dir die ClaudeClaw hooks.json an und erklaere was jeder Hook tut.',
        hint: 'cat /opt/claudeclaw/.claude/hooks.json',
        completed: false,
      },
    ],
  },
  {
    id: 4,
    slug: 'mcp',
    title: 'MCP (Model Context Protocol)',
    icon: '🔌',
    description: 'Claude mit der Welt verbinden',
    theory: `# MCP - Model Context Protocol

## Was ist MCP?

MCP ist eine **universelle Steckdose** fuer KI. So wie USB ein Standard ist um Geraete an Computer anzuschliessen, ist MCP ein Standard um KI-Modelle an externe Tools anzuschliessen.

Es gibt ueber 3.000 MCP-Server fuer alles: GitHub, Datenbanken, Smart Home, E-Mail, Kalender...

## Wie funktioniert es?

\`\`\`
Claude Code <--MCP--> Server <--API--> Externer Dienst
\`\`\`

Claude "spricht" MCP, der Server uebersetzt das in die jeweilige API.

## Transport-Typen

- **HTTP** (empfohlen fuer Remote): Server laeuft irgendwo im Netz
- **Stdio** (fuer lokal): Server laeuft auf deinem Rechner als Prozess
- **SSE** (veraltet): Aeltere Version, funktioniert noch

## Scopes (Geltungsbereiche)

- **Lokal**: Nur fuer dieses Projekt (API Keys in ~/.claude.json)
- **Projekt**: Fuers ganze Team (.mcp.json in Git)
- **User**: Fuer alle deine Projekte

## Praxis-Beispiel: Home Assistant

Du hast bereits einen MCP-Server im Einsatz! Der HA MCP-Server verbindet Claude Code mit deinem Smart Home.`,
    flashcards: [
      {
        id: 'c4-1',
        front: 'Was ist MCP in einem Satz?',
        back: 'Ein universeller Standard (Protokoll) der KI-Modelle mit externen Tools und Diensten verbindet - wie USB fuer KI.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c4-2',
        front: 'Welche drei Transport-Typen gibt es bei MCP?',
        back: 'HTTP (Remote, empfohlen), Stdio (lokal als Prozess), SSE (veraltet)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c4-3',
        front: 'Wo konfigurierst du MCP-Server die das ganze Team nutzen soll?',
        back: 'In .mcp.json im Projektverzeichnis (Projekt-Scope, wird in Git eingecheckt)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c4-4',
        front: 'Wie viele MCP-Server gibt es ungefaehr?',
        back: 'Ueber 3.000 Server mit 100 Millionen monatlichen Downloads (Stand Januar 2026)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch4-1',
        title: 'MCP-Server auflisten',
        description: 'Liste alle konfigurierten MCP-Server in ClaudeClaw auf und erklaere was jeder tut.',
        hint: 'cat /opt/claudeclaw/.mcp.json oder claude mcp list',
        completed: false,
      },
    ],
  },
  {
    id: 5,
    slug: 'subagents',
    title: 'Subagents & Teams',
    icon: '🤖',
    description: 'Aufgaben an Mini-Claudes delegieren',
    theory: `# Subagents & Teams

## Was sind Subagents?

Subagents sind **kleine, spezialisierte Claude-Instanzen** die eine bestimmte Aufgabe erledigen. Wie Mitarbeiter die du losschickst.

Der Haupt-Claude bleibt sauber und uebersichtlich, waehrend die Subagents im Hintergrund arbeiten.

## Eingebaute Typen

- **Explore** (Haiku): Schnell, nur lesen. Zum Suchen und Erkunden.
- **General-purpose**: Kann alles, erbt das Hauptmodell.
- **Plan**: Nur lesen, fuer Analyse und Planung.

## Warum Subagents?

Das Hauptproblem bei langen Sessions: Der Kontext wird voll. Subagents haben ihren **eigenen, isolierten Kontext**. Sie machen ihre Arbeit und liefern nur das Ergebnis zurueck.

**Analogie:** Statt selbst in 10 Ordner zu schauen (und alles im Kopf zu behalten), schickst du 10 Praktikanten los die dir jeweils eine Zusammenfassung bringen.

## Agent Teams (neu seit Feb 2026)

Bis zu 10 Subagents gleichzeitig! Opus koordiniert, die Agents arbeiten parallel an verschiedenen Dateien.

## Eigene Agents definieren

In \`.claude/agents/\` kannst du eigene Agents erstellen als Markdown-Dateien mit speziellen Faehigkeiten.`,
    flashcards: [
      {
        id: 'c5-1',
        front: 'Warum nutzt man Subagents statt alles im Hauptchat zu machen?',
        back: 'Subagents haben isolierte Kontexte - sie verhindern dass der Hauptkontext ueberlaeuft. Ausserdem koennen bis zu 10 parallel arbeiten.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c5-2',
        front: 'Welche drei eingebauten Subagent-Typen gibt es?',
        back: 'Explore (Haiku, nur lesen, schnell), General-purpose (alles, erbt Modell), Plan (nur lesen, Analyse)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c5-3',
        front: 'Wo definierst du eigene Custom Agents?',
        back: 'In .claude/agents/ als Markdown-Dateien mit Frontmatter (Name, Beschreibung, Tools, Modell etc.)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch5-1',
        title: 'Explore Agent nutzen',
        description: 'Bitte Claude einen Explore-Agent zu starten der die Projektstruktur von 3CU analysiert.',
        hint: 'Sag: "Nutze einen Explore Agent um die Dateistruktur von /opt/claudeclaw/workspace/3cu/ zu analysieren"',
        completed: false,
      },
    ],
  },
  {
    id: 6,
    slug: 'skills',
    title: 'Skills & Workflows',
    icon: '🛠️',
    description: 'Wiederverwendbare Expertise-Patterns',
    theory: `# Skills & Workflows

## Was sind Skills?

Skills sind **gespeichertes Expertenwissen** als Markdown-Dateien. Statt Claude jedes Mal neu zu erklaeren wie etwas geht, schreibst du es einmal als Skill auf.

## Wo liegen Skills?

- \`.claude/skills/\` - Projektspezifisch
- \`~/.claude/skills/\` - Global fuer alle Projekte

## Trigger-Typen

- **auto**: Immer aktiv (wird bei jeder Nachricht geladen)
- **@mention**: Nur wenn du \`@skill-name\` schreibst
- **keyword**: Wenn bestimmte Woerter in der Nachricht vorkommen

## Skill-Aufbau

\`\`\`markdown
---
name: security-review
description: Prueft Code auf Sicherheitsprobleme
trigger: keyword
model: opus
---

Du bist ein Security-Experte. Pruefe den Code auf:
1. SQL Injection
2. XSS
3. ...
\`\`\`

## Workflows

Workflows kombinieren mehrere Skills und Tools zu einem Ablauf:

1. **Quick Bug Fix**: Fehler finden → editieren → testen
2. **Feature Implementation**: Plan Mode → Agent exploriert → Plan schreiben → ausfuehren
3. **Code Review**: Security-Skill → Test-Skill → Ergebnis`,
    flashcards: [
      {
        id: 'c6-1',
        front: 'Was ist ein Skill in Claude Code?',
        back: 'Eine Markdown-Datei mit gespeichertem Expertenwissen. Hat Frontmatter (Name, Trigger, Modell) und Inhalt (Anweisungen).',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c6-2',
        front: 'Nenne die drei Trigger-Typen fuer Skills.',
        back: 'auto (immer aktiv), @mention (explizit aufrufen), keyword (bei bestimmten Woertern)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c6-3',
        front: 'Wo speicherst du einen Skill der nur fuer ein Projekt gilt vs. fuer alle Projekte?',
        back: 'Projekt: .claude/skills/ | Global: ~/.claude/skills/',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch6-1',
        title: 'Skill erstellen',
        description: 'Erstelle einen einfachen Skill der Code-Kommentare auf Deutsch uebersetzt.',
        hint: 'Erstelle eine .md Datei in .claude/skills/ mit Frontmatter und Anweisungen.',
        completed: false,
      },
    ],
  },
  {
    id: 7,
    slug: 'kosten',
    title: 'Kosten & Modelle',
    icon: '💰',
    description: 'Model-Tiering und Kostenoptimierung',
    theory: `# Kosten & Modelle

## Die drei Modelle

| Modell | Preis (Input/Output pro MTok) | Staerke |
|--------|-------------------------------|---------|
| **Haiku 4.5** | $1 / $5 | Schnell, guenstig, einfache Tasks |
| **Sonnet 4.6** | $3 / $15 | Ausgewogen, Standard-Arbeitspferd |
| **Opus 4.6** | $5 / $25 | Tiefes Reasoning, komplexe Aufgaben |

## Kostenbeispiele (real)

- Schnelle Dateisuche (Haiku): ~$0.03
- Bug Fix mit Tests (Sonnet): ~$0.75
- Architektur-Review (Opus): ~$2.00
- Ganzer Arbeitstag gemischt: ~$2.00

## Die goldene Regel

> "Start mit Sonnet, nimm Haiku fuer Subagents, eskaliere zu Opus nur wenn Sonnet's Antwort flach wirkt."

## Versteckte Kosten

- Web Search: $10 pro 1.000 Suchen
- Bash-Aufruf: +245 Input Tokens Overhead
- Text Editor: ~700 Input Tokens Overhead
- Langer Kontext (>200k): 2x Input-Kosten

## Spar-Strategien

1. Subagent-Exploration auf Haiku routen
2. Prompt Caching nutzen (Standard, spart 90%)
3. Output Tokens begrenzen
4. Plan Mode fuer Erkundung (nur Lesen = kein Risiko)
5. Batch API fuer nicht-dringende Aufgaben (50% Rabatt)`,
    flashcards: [
      {
        id: 'c7-1',
        front: 'Was kostet ein typischer Bug Fix mit Tests in Sonnet?',
        back: 'Ca. $0.75',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c7-2',
        front: 'Welches Modell nutzt du fuer Subagent-Exploration und warum?',
        back: 'Haiku - weil es am guenstigsten ist ($1/$5 pro MTok) und fuer Suchen/Lesen voellig ausreicht.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c7-3',
        front: 'Was spart Prompt Caching?',
        back: 'Bis zu 90% der Input-Kosten. Wird standardmaessig genutzt bei wiederholtem Kontext.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch7-1',
        title: 'Kosten analysieren',
        description: 'Nutze /cost in einer Claude Code Session und analysiere wo die Tokens hingehen.',
        hint: 'Starte claude, mache ein paar Aufgaben, dann /cost',
        completed: false,
      },
    ],
  },
  {
    id: 8,
    slug: 'integration',
    title: 'Integration & Praxis',
    icon: '🎯',
    description: 'Alles zusammen: End-to-End Workflows',
    theory: `# Integration & Praxis

## Die drei Schichten

Claude Code hat eine **Drei-Schichten-Architektur**:

1. **Core Layer** - Der Hauptchat, dein Gespraech mit Claude
2. **Delegation Layer** - Subagents die Teilaufgaben uebernehmen
3. **Extension Layer** - MCP, Hooks, Skills, Plugins

## Alles zusammen: Overnight Session

So richtest du eine autonome Nacht-Session ein:

1. **Permissions**: YOLO Mode oder vordefinierte Regeln
2. **Hooks**: PostToolUse prueft Tests nach jeder Aenderung
3. **Stop Hook**: Prueft ob Akzeptanzkriterien erfuellt
4. **Notification Hook**: Benachrichtigt bei Fertigstellung oder Fehler

## Best Practices Checkliste

- [ ] CLAUDE.md geschrieben und aktuell
- [ ] Hooks fuer kritische Checks (Format, Lint, Tests)
- [ ] Subagents fuer Exploration nutzen
- [ ] Model-Tiering: Haiku/Sonnet/Opus je nach Aufgabe
- [ ] Sessions benennen und fortsetzen
- [ ] Skills fuer wiederkehrende Expertise
- [ ] MCP-Server fuer externe Tools

## Dein ClaudeClaw als Beispiel

ClaudeClaw nutzt bereits viele dieser Konzepte:
- CLAUDE.md mit Persona und Regeln
- Hooks fuer Safety (blockiert rm -rf etc.)
- MCP fuer Home Assistant
- Session Resumption fuer persistenten Kontext
- 3-Layer Model Routing (Haiku/Sonnet/Opus)`,
    flashcards: [
      {
        id: 'c8-1',
        front: 'Nenne die drei Architektur-Schichten von Claude Code.',
        back: '1. Core Layer (Hauptchat), 2. Delegation Layer (Subagents), 3. Extension Layer (MCP, Hooks, Skills, Plugins)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c8-2',
        front: 'Welche 4 Dinge brauchst du fuer eine autonome Overnight Session?',
        back: '1. YOLO/vordefinierte Permissions, 2. PostToolUse Hooks (Tests), 3. Stop Hook (Akzeptanzkriterien), 4. Notification Hook (Benachrichtigung)',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
      {
        id: 'c8-3',
        front: 'Was ist die goldene Regel beim Model-Tiering?',
        back: 'Start mit Sonnet, Haiku fuer Subagents, Opus nur wenn Sonnet nicht ausreicht. Spart 40-50% Kosten.',
        easiness: 2.5, interval: 0, repetitions: 0, nextReview: new Date().toISOString().split('T')[0],
      },
    ],
    challenges: [
      {
        id: 'ch8-1',
        title: 'End-to-End Feature bauen',
        description: 'Baue ein neues Feature fuer die 3CU App: Einen Statistik-Screen der zeigt wie viele Karten du gelernt hast.',
        hint: 'Nutze Plan Mode, dann Subagents fuer Recherche, dann implementiere.',
        completed: false,
      },
    ],
  },
]
