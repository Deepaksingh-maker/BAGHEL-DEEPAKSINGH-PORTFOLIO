'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, FastForward } from 'lucide-react'

const bootSteps = [
  'Initializing Neural Core.......... OK',
  'Mounting Spatial Glass UI......... OK',
  'Syncing 11 Project Modules........ OK',
  'Calibrating Telemetry Engine...... OK',
  'SYSTEM STATUS: ONLINE',
]

interface BootSequenceProps {
  onComplete: () => void
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [lines, setLines] = useState<string[]>([])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hasBooted = sessionStorage.getItem('deepak_ai_lab_booted')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (hasBooted || prefersReducedMotion) {
      onComplete()
      return
    }

    setVisible(true)

    const timeouts: NodeJS.Timeout[] = []
    bootSteps.forEach((step, index) => {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, step])
        if (index === bootSteps.length - 1) {
          const finalT = setTimeout(() => {
            sessionStorage.setItem('deepak_ai_lab_booted', 'true')
            setVisible(false)
            setTimeout(onComplete, 450)
          }, 550)
          timeouts.push(finalT)
        }
      }, (index + 1) * 210)
      timeouts.push(t)
    })

    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [onComplete])

  const handleSkip = () => {
    sessionStorage.setItem('deepak_ai_lab_booted', 'true')
    setVisible(false)
    setTimeout(onComplete, 320)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02050f]/95 backdrop-blur-2xl p-6 font-mono text-cyan-400 select-none"
        >
          <div className="tech-grid absolute inset-0 opacity-30" />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl spatial-glass p-6 sm:p-7 border border-cyan-400/30 shadow-[0_0_70px_rgba(0,240,255,0.18)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" />
                <span className="font-bold text-slate-200 tracking-wider">DEEPAK.AI LAB // BOOT</span>
              </div>
              <button
                onClick={handleSkip}
                className="flex items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-950/60 px-3 py-1 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500/20 active:scale-95 transition-all"
              >
                <span>SKIP</span>
                <FastForward className="h-3 w-3" />
              </button>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-base font-bold tracking-widest text-white">DEEPAK.AI LAB</div>
                <div className="text-xs text-cyan-400/80 animate-pulse">INITIALIZING SPATIAL CORE...</div>
              </div>
              <div className="relative flex h-9 w-9 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-cyan-400/40 animate-ping" />
                <span className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#00f0ff]" />
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300 min-h-[140px]">
              {lines.map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18 }}
                  className={
                    line.includes('SYSTEM STATUS')
                      ? 'pt-2 font-bold text-emerald-400 flex items-center gap-2'
                      : ''
                  }
                >
                  {line.includes('SYSTEM STATUS') && (
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                  <span>{line}</span>
                </motion.div>
              ))}

              {!lines.includes('SYSTEM STATUS: ONLINE') && (
                <div className="flex items-center gap-1 pt-1 text-cyan-400">
                  <span>›</span>
                  <span className="inline-block h-3.5 w-2 bg-cyan-400 animate-blink" />
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 shadow-[0_0_12px_#00f0ff]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(lines.length / bootSteps.length) * 100}%` }}
                  transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.25 }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
