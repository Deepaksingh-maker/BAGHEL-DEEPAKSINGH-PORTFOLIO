'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cpu, Search } from 'lucide-react'
import { technologies, techCategories, type TechnologyCategory } from '../data/skills'

export function TechnologyMatrix() {
  const [activeCategory, setActiveCategory] = useState<TechnologyCategory>('ALL')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTech = useMemo(() => {
    return technologies.filter((item) => {
      const matchCat = activeCategory === 'ALL' || item.category === activeCategory
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section id="tech-matrix" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <Cpu className="h-3.5 w-3.5" />
            <span>TECHNICAL ARCHITECTURE</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            TECHNOLOGY MATRIX
          </h2>
          <p className="mt-2 text-sm text-slate-400 font-sans">
            Interactive technical map spanning modeling, processing, and systems infrastructure
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-white/10 pb-6">
          <div className="flex flex-wrap gap-2">
            {techCategories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'spatial-pill-active text-white shadow-[0_4px_20px_rgba(37,99,235,0.4)]'
                      : 'spatial-pill-idle text-slate-300 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full rounded-2xl spatial-glass-light py-2 pl-9 pr-4 font-mono text-xs text-white placeholder-slate-400 focus:border-cyan-400/60 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Grid of Interactive Technology Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence>
            {filteredTech.map((tech, idx) => (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: idx * 0.02 }}
                className="spatial-glass group relative flex flex-col justify-between rounded-3xl p-5 border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-2xl hover:border-cyan-400/50 hover:shadow-[0_20px_45px_rgba(0,240,255,0.15)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded-lg bg-white/[0.06] border border-white/10 px-2 py-0.5 font-mono text-[9px] font-bold text-slate-300 uppercase">
                      {tech.tag}
                    </span>
                    <span className="font-mono text-[10px] text-cyan-400 group-hover:text-cyan-300">
                      STATUS: ACTIVE
                    </span>
                  </div>

                  <h3 className="font-mono text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {tech.name}
                  </h3>

                  <p className="mt-1.5 text-xs text-slate-300 font-sans leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-slate-400">
                  <span>MODULE // {tech.category}</span>
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] transition-all" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
