'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, SlidersHorizontal } from 'lucide-react'
import {
  experiments,
  type Experiment,
  type ExperimentCategory,
} from '@/data/projects'
import { AnimatedProjectStage } from '@/components/AnimatedProjectStage'

interface FeaturedEngineeringProps {
  onOpenModal: (exp: Experiment) => void
}

const filterTabs: { id: 'ALL' | ExperimentCategory; label: string }[] = [
  { id: 'ALL', label: `ALL (${experiments.length})` },
  { id: 'AI / ML', label: 'AI / ML' },
  { id: 'COMPUTER VISION', label: 'VISION' },
  { id: 'REGRESSION', label: 'REGRESSION' },
  { id: 'DATA & WEB', label: 'DATA & WEB' },
  { id: 'IOT / HARDWARE', label: 'IOT / HARDWARE' },
]

export function FeaturedEngineering({ onOpenModal }: FeaturedEngineeringProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ExperimentCategory>('ALL')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return experiments
    return experiments.filter((e) => e.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="projects"
      className="relative w-full border-t border-white/10 bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#ff3b1d] uppercase block mb-3">
              DEPLOYED SYSTEMS // 01–{String(experiments.length).padStart(2, '0')}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white">
              FEATURED
              <br />
              ENGINEERING
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-all ${
                    isActive
                      ? 'bg-[#ff3b1d] text-white'
                      : 'border border-white/15 bg-[#09090b] text-zinc-400 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Alternating 2-Column Editorial Rows */}
        <div className="mt-16 space-y-24 sm:space-y-28">
          {filteredProjects.map((exp, idx) => {
            const mediaFirst = idx % 2 === 0
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Framed Device / App Showcase Plate */}
                <div
                  className={`lg:col-span-6 ${
                    mediaFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="group overflow-hidden rounded-2xl border border-white/15 bg-[#09090b] shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-colors hover:border-white/30">
                    {/* Minimal Browser Frame Chrome */}
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#0d0d10] px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff3b1d]" />
                      </div>
                      <span className="font-mono text-xs text-zinc-500 truncate max-w-[230px] sm:max-w-xs">
                        {(exp.demo || exp.postUrl || exp.hostTag).replace('https://', '')}
                      </span>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {exp.slotIndex}
                      </span>
                    </div>

                    {/* Animated Project Preview Stage */}
                    <AnimatedProjectStage
                      projectId={exp.id}
                      image={exp.image}
                      title={exp.title}
                      type={exp.type}
                      hostTag={exp.hostTag}
                    />
                  </div>
                </div>

                {/* Editorial Details & Actions */}
                <div
                  className={`lg:col-span-6 ${
                    mediaFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 tabular-nums">
                    <span className="text-[#ff3b1d] font-bold">{exp.slotIndex}</span>
                    <span>/</span>
                    <span>{exp.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl sm:text-4xl xl:text-5xl font-bold uppercase tracking-[-0.02em] leading-[1.02] text-white">
                    {exp.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-xl">
                    {exp.description}
                  </p>

                  {/* Tech Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-[#0a0a0c] px-3 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {exp.demo && (
                      <a
                        href={exp.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#ff3b1d] hover:bg-[#ff5238] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition-colors"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {!exp.demo && exp.postUrl && (
                      <a
                        href={exp.postUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#ff3b1d] hover:bg-[#ff5238] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition-colors"
                      >
                        <span>LINKEDIN POST</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenModal(exp)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 hover:border-white hover:bg-white hover:text-black px-5 py-2.5 font-mono text-xs font-semibold text-white transition-colors"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>
                        {exp.interactiveType !== 'telemetry' ? 'SIMULATOR & SPEC' : 'SPEC SHEET'}
                      </span>
                    </button>

                    <a
                      href={exp.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 font-mono text-xs text-zinc-300 hover:border-[#ff3b1d] hover:text-white transition-colors"
                    >
                      <span>GITHUB</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
