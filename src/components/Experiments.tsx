'use client'

import { useState, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FolderGit2 } from 'lucide-react'
import {
  experiments,
  type Experiment,
  type ExperimentCategory,
} from '../data/projects'
import { ExperimentCard } from './ExperimentCard'
import { ExperimentModal } from './ExperimentModal'

type FilterOption = 'ALL' | ExperimentCategory

const filterCategories: { id: FilterOption; label: string }[] = [
  { id: 'ALL', label: 'ALL PROJECTS' },
  { id: 'AI / ML', label: 'AI / ML' },
  { id: 'COMPUTER VISION', label: 'COMPUTER VISION' },
  { id: 'REGRESSION', label: 'REGRESSION' },
  { id: 'DATA & WEB', label: 'DATA & WEB' },
]

export function Experiments() {
  const [activeModalExp, setActiveModalExp] = useState<Experiment | null>(null)
  const [activeCategory, setActiveCategory] = useState<FilterOption>('ALL')

  const filteredExperiments = useMemo(() => {
    if (activeCategory === 'ALL') return experiments
    return experiments.filter((exp) => exp.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="experiments" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>AI LAB RESEARCH // REGISTRY ({experiments.length} DEPLOYED)</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ACTIVE EXPERIMENTS
            </h2>
            <p className="mt-2 text-sm text-slate-400 font-sans">
              Deployed machine learning, computer vision, data science and full-stack web applications
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterCategories.map((cat) => {
              const isActive = activeCategory === cat.id
              const count =
                cat.id === 'ALL'
                  ? experiments.length
                  : experiments.filter((e) => e.category === cat.id).length
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'spatial-pill-active text-white shadow-[0_4px_20px_rgba(37,99,235,0.4)]'
                      : 'spatial-pill-idle text-slate-300 hover:text-white'
                  }`}
                >
                  {cat.label} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {/* Grid of Research Experiments */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredExperiments.map((exp) => (
              <ExperimentCard
                key={exp.id}
                experiment={exp}
                onOpenModal={(item) => setActiveModalExp(item)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Full-Screen Research Modal */}
      <ExperimentModal
        experiment={activeModalExp}
        onClose={() => setActiveModalExp(null)}
      />
    </section>
  )
}
