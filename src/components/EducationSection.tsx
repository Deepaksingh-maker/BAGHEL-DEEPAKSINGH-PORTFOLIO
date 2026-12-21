'use client'

import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { trainingHistory } from '@/data/education'

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative w-full border-t border-white/10 bg-transparent py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Academic Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="font-mono text-xs tracking-[0.22em] text-[#ff3b1d] uppercase block mb-3">
            ACADEMIC FOUNDATION
          </span>
          <h2 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.94] text-white">
            EDUCATION
          </h2>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090b] px-4 py-2 font-mono text-xs text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-[#ff3b1d] animate-pulse" />
            <span>{trainingHistory.status}</span>
          </div>

          <div className="mt-5 flex items-center gap-2 font-mono text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-[#ff3b1d] shrink-0" />
            <span>{trainingHistory.location}</span>
          </div>
        </motion.div>

        {/* Right Framed Degree & Curriculum Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 rounded-2xl border border-white/15 bg-[#09090b] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#ff3b1d] uppercase">
                {trainingHistory.institution}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-white">
                {trainingHistory.degree}
              </h3>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black text-white">
              <GraduationCap className="h-5 w-5 text-[#ff3b1d]" />
            </div>
          </div>

          <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-300">
            {trainingHistory.details}
          </p>

          <div className="mt-7 pt-6 border-t border-white/10">
            <span className="font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase block mb-4">
              CORE COURSEWORK &amp; FOCUS AREAS
            </span>
            <ul className="divide-y divide-white/10 border-t border-b border-white/10">
              {trainingHistory.focusAreas.map((area, idx) => (
                <li
                  key={area}
                  className="group flex items-baseline gap-4 py-3.5 transition-colors hover:border-white/25"
                >
                  <span className="font-mono text-xs font-bold text-[#ff3b1d] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-zinc-200 group-hover:text-white transition-colors">
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
