'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { experiments, Experiment } from '@/data/projects'
import { ArrowRight, Target, Layers } from 'lucide-react'

interface RightWidgetsProps {
  onOpenProjectModal: (exp: Experiment) => void
}

const focusAreas = [
  { name: 'Machine Learning', progress: 90 },
  { name: 'Data Science', progress: 85 },
  { name: 'Computer Vision', progress: 80 },
  { name: 'Building Cool Projects', progress: 95 },
]

export function RightWidgets({ onOpenProjectModal }: RightWidgetsProps) {
  const [selectedExpId, setSelectedExpId] = useState('exp-001')

  const featuredExperiments = experiments.slice(0, 4)
  const currentExp =
    featuredExperiments.find((e) => e.id === selectedExpId) || featuredExperiments[0]

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col gap-6 w-full max-w-md"
    >
      {/* 1. FEATURED PROJECT PANEL */}
      <div className="relative rounded-3xl spatial-glass p-5 sm:p-6 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/45 overflow-hidden">
        <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold tracking-widest text-slate-200 uppercase">
              FEATURED PROJECT
            </span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-500/30">
            {currentExp.expNumber}
          </span>
        </div>

        {/* Project Image & Side Thumbnails */}
        <div className="mt-4 flex gap-3">
          {/* Main preview image with smooth crossfade */}
          <div className="relative flex-1 aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 group bg-navy-950">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentExp.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={currentExp.image}
                  alt={currentExp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <span className="text-xs font-bold text-white tracking-wide drop-shadow">
                    {currentExp.title}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Thumbnail switcher stack */}
          <div className="flex flex-col gap-2 justify-center">
            {featuredExperiments.map((exp) => {
              const isSelected = selectedExpId === exp.id
              return (
                <motion.button
                  key={exp.id}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedExpId(exp.id)}
                  aria-label={`Switch to ${exp.title}`}
                  className={`relative h-9 w-12 rounded-lg overflow-hidden border transition-all duration-200 ${
                    isSelected
                      ? 'border-cyan-400 scale-105 shadow-[0_0_14px_rgba(0,240,255,0.45)]'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Description */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`${currentExp.id}-desc`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="mt-3.5 text-xs text-slate-300 leading-relaxed line-clamp-2 min-h-[2.25rem]"
          >
            {currentExp.description}
          </motion.p>
        </AnimatePresence>

        {/* Tech tags */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {currentExp.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1 text-[10px] font-medium text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Project Button */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-end">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenProjectModal(currentExp)}
            className="group inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 px-4 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
          >
            <span>View Project</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>
      </div>

      {/* 2. CURRENT FOCUS PANEL */}
      <div className="relative rounded-3xl spatial-glass p-5 sm:p-6 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl overflow-hidden">
        <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />

        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Target className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold tracking-widest text-slate-200 uppercase">
            Current Focus
          </span>
        </div>

        {/* Animated Progress Bars */}
        <div className="mt-4 flex flex-col gap-3.5 font-mono text-xs">
          {focusAreas.map((area, idx) => (
            <div key={area.name} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-300 font-sans flex items-center gap-1.5">
                  <span className="text-cyan-400">▸</span>
                  {area.name}
                </span>
                <span className="font-bold text-cyan-300">{area.progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${area.progress}%` }}
                  transition={{
                    duration: 1.0,
                    delay: 0.35 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_12px_#00f0ff]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
