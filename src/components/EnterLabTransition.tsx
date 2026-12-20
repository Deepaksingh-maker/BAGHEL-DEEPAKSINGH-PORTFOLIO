'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Cpu } from 'lucide-react'

interface EnterLabTransitionProps {
  isOpen: boolean
  onComplete: () => void
}

export function EnterLabTransition({ isOpen, onComplete }: EnterLabTransitionProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050f]/90 p-6 backdrop-blur-2xl font-mono"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-3xl spatial-glass border border-cyan-400/40 p-7 text-center shadow-[0_0_70px_rgba(0,240,255,0.28)]"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/50 bg-cyan-950/60 text-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.25)]">
              <Cpu className="h-7 w-7 animate-pulse" />
            </div>

            <div className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
              AI CORE ACCESS GRANTED
            </div>

            <div className="mt-2 text-sm text-slate-300">Loading Mission Control...</div>

            <div className="mt-5 space-y-2">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 shadow-[0_0_12px_#00f0ff]"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationComplete={() => {
                    setTimeout(onComplete, 250)
                  }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>INITIALIZING MODULES</span>
                <span className="text-cyan-400 font-bold">100%</span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 text-xs font-bold tracking-widest text-emerald-400">
              WELCOME, OPERATOR.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
