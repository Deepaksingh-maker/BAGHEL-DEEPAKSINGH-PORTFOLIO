'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import {
  technologies,
  techCategories,
  type TechnologyCategory,
} from '@/data/skills'

export function TechStackRack() {
  const [activeCategory, setActiveCategory] = useState<TechnologyCategory>('ALL')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTech = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return technologies.filter((item) => {
      const matchCat = activeCategory === 'ALL' || item.category === activeCategory
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section
      id="tech-matrix"
      className="relative w-full surface-graphite text-[#f1f4f8] border-b border-[#303744] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-7">
        {/* Header */}
        <div className="border-b border-[#2e3543] pb-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            TECHNICAL STACK MATRIX
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#aeb7c5] font-sans">
            Languages, data processing frameworks, ML libraries, computer vision toolchains, and deployment platforms powering all 11 modules.
          </p>
        </div>

        {/* Filter Bar + Search */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {techCategories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-md px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#f85808] text-[#14171c] font-bold'
                      : 'border border-[#374050] bg-[#141820] text-[#cbd5e1] hover:border-[#687387] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b95a6]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter stack modules..."
              aria-label="Filter stack modules"
              className="w-full rounded-md border border-[#374050] bg-[#12161e] py-2 pl-9 pr-4 font-mono text-xs text-white placeholder-[#7f899b] focus:border-[#f85808] focus:outline-none"
            />
          </div>
        </div>

        {/* Grid of Hardware Stack Modules */}
        {filteredTech.length === 0 ? (
          <div className="mt-8 rounded-xl machined-well p-8 text-center font-mono text-xs text-[#9aa4b4]">
            No stack modules match &ldquo;{searchQuery}&rdquo;. Clear the search filter to view all modules.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredTech.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col justify-between rounded-lg machined-well p-4 hover:border-[#f85808]/70 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="rounded border border-[#3a4252] bg-[#11151d] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#cbd5e1] uppercase">
                      {tech.tag}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#10b981]" title="Active" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {tech.name}
                  </h3>

                  <p className="mt-1.5 text-xs text-[#b7c0ce] font-sans leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#282f3c] pt-2.5 font-mono text-[10px] text-[#8e97a8]">
                  <span>BUS // {tech.category}</span>
                  <span className="text-[#10b981] font-semibold">READY</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
