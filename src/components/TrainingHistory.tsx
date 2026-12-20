'use client'

import { motion } from 'framer-motion'
import { GraduationCap, MapPin, CheckCircle2 } from 'lucide-react'
import { trainingHistory } from '../data/education'

export function TrainingHistory() {
  return (
    <section id="training" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>ACADEMIC CURRICULUM // VERIFIED</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            TRAINING HISTORY
          </h2>
          <p className="mt-2 text-sm text-slate-400 font-sans">
            Formal undergraduate computing, statistical foundations and intelligent systems engineering
          </p>
        </div>

        {/* Timeline Node */}
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-500 via-blue-500/50 to-transparent" />

          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative pl-14 sm:pl-16"
          >
            {/* Timeline Marker */}
            <div className="absolute left-3.5 top-5 -translate-x-1/2 flex items-center justify-center">
              <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-navy-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>
            </div>

            <div className="spatial-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {trainingHistory.degree}
                  </h3>
                  <div className="mt-1 font-mono text-sm font-semibold text-cyan-400">
                    {trainingHistory.institution}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end">
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{trainingHistory.location}</span>
                  </span>
                  <span className="mt-1 rounded bg-cyan-950/80 border border-cyan-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                    {trainingHistory.status}
                  </span>
                </div>
              </div>

              {/* Areas of Study */}
              <div className="mt-5">
                <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  Areas of Study
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {trainingHistory.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2 rounded-lg border border-slate-800/80 bg-navy-900/50 p-2.5 font-mono text-xs text-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
