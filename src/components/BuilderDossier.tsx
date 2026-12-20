'use client'

import { useState } from 'react'
import { CheckCircle2, CornerDownLeft, MapPin, Terminal as TerminalIcon } from 'lucide-react'
import { trainingHistory } from '@/data/education'
import { assistantCommands, initialAssistantGreeting } from '@/data/assistant'
import { experiments } from '@/data/projects'

export function BuilderDossier() {
  const [log, setLog] = useState<string[]>(initialAssistantGreeting)
  const [commandInput, setCommandInput] = useState('')

  const runPrompt = (cmd: string) => {
    const normalized = cmd.trim().toLowerCase()
    if (!normalized) return

    if (normalized === 'clear') {
      setLog([])
      setCommandInput('')
      return
    }

    const mapped =
      assistantCommands[normalized] ||
      assistantCommands[`/${normalized}`]

    let outputLines: string[]
    if (mapped) {
      outputLines = mapped.response
    } else if (normalized === 'projects') {
      outputLines = [
        `DEPLOYED PROJECTS (${experiments.length}):`,
        ...experiments.map((e) => `${e.slotIndex} · ${e.title} (${e.hostTag})`),
      ]
    } else if (normalized === 'help') {
      outputLines = [
        'AVAILABLE COMMANDS:',
        '/projects  · List all 11 deployed applications',
        '/skills    · Core technical stack',
        '/about     · Developer background',
        '/education · GLS University BSc IT details',
        '/contact   · Direct contact channels',
        'clear      · Clear console output',
      ]
    } else {
      outputLines = [`Unknown command: "${cmd}". Try /projects, /skills, /about, /education, or /contact.`]
    }

    setLog((prev) => [...prev, `> ${cmd}`, ...outputLines])
    setCommandInput('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    runPrompt(commandInput)
  }

  return (
    <section
      id="training"
      className="relative w-full surface-aluminum border-b border-[#b0b7c2] py-16 sm:py-20"
    >
      <div id="operator" className="mx-auto max-w-[1440px] px-4 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Education & Builder Dossier (Brushed Panel) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#b4bcc8] bg-[#f2f4f7] p-6 sm:p-8 shadow-[0_6px_20px_rgba(17,24,39,0.06)]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d3d8e0] pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#14171c]">
                  DEEPAK SINGH · EDUCATION &amp; PROFILE
                </h2>
                <span className="rounded bg-[#1d2129] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                  {trainingHistory.status}
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm sm:text-base text-[#2d3440] font-sans leading-relaxed">
                <p>
                  I&apos;m <strong className="text-[#14171c]">Deepak Singh</strong>, an AI / ML Developer and Data Science practitioner pursuing <strong className="text-[#14171c]">{trainingHistory.degree}</strong> at <strong className="text-[#0957f1]">{trainingHistory.institution}</strong>.
                </p>
                <p className="text-sm text-[#434c59]">
                  {trainingHistory.details}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 font-mono text-xs text-[#434c59]">
                <MapPin className="h-4 w-4 text-[#f85808]" />
                <span>{trainingHistory.location}</span>
              </div>

              <div className="mt-6">
                <div className="font-mono text-xs font-bold tracking-wider text-[#14171c] uppercase mb-3">
                  Core Academic &amp; Engineering Focus
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {trainingHistory.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-start gap-2 rounded-md border border-[#cfd5df] bg-[#e7eaef] px-3 py-2.5 font-mono text-xs text-[#14171c]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0957f1] mt-0.5" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#d3d8e0] pt-4 font-mono text-xs tabular-nums">
              <div>
                <span className="text-[#5a6270] block text-[10px]">LIVE APPS</span>
                <span className="text-[#14171c] font-bold text-base">{experiments.length}</span>
              </div>
              <div>
                <span className="text-[#5a6270] block text-[10px]">PRIMARY CORE</span>
                <span className="text-[#14171c] font-bold text-base">PYTHON</span>
              </div>
              <div>
                <span className="text-[#5a6270] block text-[10px]">DOMAINS</span>
                <span className="text-[#14171c] font-bold text-base">ML · CV · WEB</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Diagnostic Assistant / CLI Console */}
          <div
            id="assistant"
            className="lg:col-span-5 flex flex-col justify-between rounded-xl surface-graphite border border-[#303744] p-5 sm:p-6 text-[#f1f4f8] shadow-[0_12px_30px_rgba(17,24,39,0.18)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#2c3340] pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-white">
                  <TerminalIcon className="h-4 w-4 text-[#f85808]" />
                  <span>PORTFOLIO QUERY CONSOLE</span>
                </div>
                <span className="font-mono text-[10px] text-[#10b981] font-semibold">READY</span>
              </div>

              {/* Quick Command Buttons */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {Object.keys(assistantCommands).map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runPrompt(cmd)}
                    className="rounded border border-[#3a4252] bg-[#141820] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#cbd5e1] hover:border-[#f85808] hover:text-white transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {/* Output Log */}
              <div className="mt-4 h-[260px] overflow-y-auto rounded-lg machined-well p-3.5 font-mono text-xs space-y-1">
                {log.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.startsWith('>')
                        ? 'text-[#f85808] font-bold pt-1'
                        : line === ''
                        ? 'h-2'
                        : 'text-[#d4dce7] leading-relaxed'
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-4 flex items-center gap-2 rounded-lg border border-[#353d4b] bg-[#11151d] px-3 py-2 font-mono text-xs"
            >
              <span className="text-[#f85808] font-bold select-none">&gt;</span>
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder="Type /projects, /skills, /about, help..."
                aria-label="Portfolio command input"
                className="flex-1 bg-transparent text-white placeholder-[#768092] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="rounded bg-[#f85808] p-1.5 text-[#14171c] hover:bg-[#ff691f] transition-colors"
              >
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
