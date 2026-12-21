'use client'

import { motion } from 'framer-motion'
import { trainingHistory } from '@/data/education'
import { experiments } from '@/data/projects'

export function IntroSection() {
  return (
    <section id="intro" className="relative w-full border-t border-white/10 bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Oversized Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="font-mono text-xs tracking-[0.22em] text-zinc-500 uppercase block mb-3">
            ABOUT ME
          </span>
          <h2 className="font-display text-6xl sm:text-7xl xl:text-8xl font-bold tracking-[-0.03em] text-white leading-none">
            Intro
          </h2>
        </motion.div>

        {/* Right Editorial Monospace / Sans Bio Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 rounded-2xl border border-white/15 bg-[#070709] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          <p className="font-mono text-sm sm:text-base leading-relaxed text-zinc-200">
            I engineer practical <span className="text-white font-semibold">AI &amp; Machine Learning systems</span>, computer vision detectors, embedded <span className="text-white font-semibold">IoT hardware prototypes</span>, and production web applications. Currently pursuing <span className="text-white font-semibold">{trainingHistory.degree}</span> at <span className="text-[#ff3b1d] font-semibold">{trainingHistory.institution}</span>, Ahmedabad.
          </p>

          <p className="mt-5 font-mono text-xs sm:text-sm leading-relaxed text-zinc-400">
            Rather than keeping models inside notebooks, every build ships as a live hosted application or wired embedded hardware system—spanning <span className="text-zinc-200">{experiments.length} featured projects</span> across Streamlit Cloud, Vercel, PHP/MySQL, ESP32, and Arduino.
          </p>

          <div className="mt-7 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs tabular-nums">
            <div>
              <span className="text-zinc-500 block text-xs tracking-widest">PORTFOLIO</span>
              <span className="text-white font-bold text-lg sm:text-xl">{experiments.length} PROJECTS</span>
            </div>
            <div>
              <span className="text-zinc-500 block text-xs tracking-widest">CORE</span>
              <span className="text-white font-bold text-lg sm:text-xl">PYTHON · ML</span>
            </div>
            <div>
              <span className="text-zinc-500 block text-xs tracking-widest">BASE</span>
              <span className="text-white font-bold text-lg sm:text-xl">AHMEDABAD</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
