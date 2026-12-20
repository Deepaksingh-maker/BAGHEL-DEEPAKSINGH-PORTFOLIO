'use client'

import { useState, useEffect, useRef } from 'react'
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react'
import { experiments } from '@/data/projects'

const initialLog = [
  'Initializing Python...',
  'Loading data modules...',
  'Loading ML models...',
  'Loading project registry...',
  'Initializing AI assistant...',
  'SYSTEM READY.',
]

export function Terminal() {
  const [log, setLog] = useState<string[]>(initialLog)
  const [commandInput, setCommandInput] = useState('')
  const terminalEndRef = useRef<HTMLDivElement>(null)

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = commandInput.trim().toLowerCase()
    if (!trimmed) return

    let response = ''
    if (trimmed === 'help') {
      response = 'Available commands: projects, skills, about, contact, clear, help'
    } else if (trimmed === 'projects') {
      response = `Experiments (${experiments.length}): ${experiments
        .map((e, i) => `${String(i + 1).padStart(2, '0')} ${e.title}`)
        .join(' | ')}`
    } else if (trimmed === 'skills') {
      response = 'Core Stack: Python, Pandas, NumPy, Scikit-learn, OpenCV, YOLO, SQL, FastAPI, Streamlit'
    } else if (trimmed === 'about') {
      response = 'Operator: Deepak Singh | BSc Information Technology | AI & ML Developer'
    } else if (trimmed === 'contact') {
      response = 'Email: bagheldeepak5400@gmail.com | Location: Ahmedabad, India | Status: Open to Opportunities'
    } else if (trimmed === 'clear') {
      setLog([])
      setCommandInput('')
      return
    } else {
      response = `Command not found: '${trimmed}'. Type 'help' for available commands.`
    }

    setLog((prev) => [...prev, `DEEPAK@AI-LAB:~$ ${commandInput}`, response])
    setCommandInput('')
  }

  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="lab-panel mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-800/90 bg-navy-950/95 font-mono text-xs">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 bg-navy-900/60 px-4 py-2.5">
            <div className="flex items-center gap-2 text-slate-300">
              <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
              <span>DEEPAK@AI-LAB:~$</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
            </div>
          </div>

          {/* Terminal History */}
          <div className="p-4 space-y-1.5 min-h-[160px] max-h-[260px] overflow-y-auto">
            {log.map((line, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-cyan-500 select-none">›</span>
                <span
                  className={
                    line.includes('SYSTEM READY')
                      ? 'text-cyan-300 font-bold'
                      : line.startsWith('DEEPAK@AI-LAB')
                      ? 'text-slate-100 font-semibold'
                      : 'text-slate-400'
                  }
                >
                  {line}
                </span>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Interactive Input */}
          <form
            onSubmit={handleCommand}
            className="flex items-center gap-2 border-t border-slate-800/80 bg-navy-900/80 px-4 py-2"
          >
            <span className="text-cyan-400 font-bold select-none">DEEPAK@AI-LAB:~$</span>
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="type 'help', 'projects', 'skills'..."
              className="flex-1 bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none text-xs"
            />
            <button
              type="submit"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <CornerDownLeft className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
