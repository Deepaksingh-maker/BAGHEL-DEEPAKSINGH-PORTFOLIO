'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { HeroGlassCard } from './HeroGlassCard'
import { SpatialRobotStage } from './SpatialRobotStage'
import { RightWidgets } from './RightWidgets'
import { WeatherClockCapsule } from './WeatherClockCapsule'
import { ExperimentModal } from './ExperimentModal'
import type { Experiment } from '@/data/projects'
import { scrollToSection } from '@/lib/scroll'

interface HeroProps {
  onEnterLab: () => void
  onOpenAssistant: () => void
}

export function Hero({ onEnterLab, onOpenAssistant }: HeroProps) {
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null)

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between pt-20 xl:pt-10 pb-14 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* 1. Nocturnal Color-Graded AI Penthouse Lab Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1.01, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/penthouse_lab.jpg"
            alt="AI Research Lab Penthouse Interior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.42] contrast-[1.18] saturate-[1.12]"
          />
        </motion.div>

        {/* Deep nocturnal cyan/navy atmospheric grading */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020612]/80 via-[#040c20]/45 to-[#030712]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(0,240,255,0.08)_0%,rgba(3,7,18,0.55)_52%,rgba(2,6,18,0.92)_100%)]" />
      </div>

      {/* 2. Top Bar: Weather & Clock Capsule */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex items-center justify-between w-full max-w-7xl mx-auto mb-6"
      >
        <div className="xl:hidden flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-display font-black text-white shadow-[0_0_15px_rgba(0,240,255,0.4)]">
            <span className="text-sm">DS</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-extrabold text-white">
              DEEPAK.AI
            </span>
            <span className="text-[9px] font-mono text-cyan-300">
              AI • ML • DATA • INNOVATION
            </span>
          </div>
        </div>

        <div className="ml-auto">
          <WeatherClockCapsule />
        </div>
      </motion.div>

      {/* 3. Main Spatial Stage Grid */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-items-center">
        <div className="w-full lg:col-span-4 flex justify-center lg:justify-start">
          <HeroGlassCard
            onViewWork={() => scrollToSection('#experiments')}
            onConnect={() => scrollToSection('#contact')}
          />
        </div>

        <div className="w-full lg:col-span-4 flex justify-center py-4 lg:py-0">
          <SpatialRobotStage onOpenAssistant={onOpenAssistant} />
        </div>

        <div className="w-full lg:col-span-4 flex flex-col items-center lg:items-end gap-4">
          <RightWidgets
            onOpenProjectModal={(exp) => setSelectedExperiment(exp)}
          />

          <div className="hidden 2xl:flex items-center gap-2 text-right text-xs text-slate-300 font-display font-bold tracking-widest uppercase opacity-70">
            <span>GOOD IDEAS BUILD GREAT THINGS.</span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Ambient Telemetry Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="relative z-20 mt-8 w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between text-xs text-slate-400 font-mono pt-4 border-t border-white/10"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-slate-200 font-bold">SPATIAL CORE ONLINE</span>
          <span className="text-slate-500">|</span>
          <span>Ahmedabad, Gujarat</span>
        </div>

        <button
          onClick={onEnterLab}
          className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 group"
        >
          <span>[ EXPLORE MISSION CONTROL ]</span>
          <span className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
        </button>
      </motion.div>

      {/* 5. Interactive Experiment Modal */}
      <ExperimentModal
        experiment={selectedExperiment}
        onClose={() => setSelectedExperiment(null)}
      />
    </section>
  )
}
