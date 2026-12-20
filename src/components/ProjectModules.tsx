'use client'

import { useMemo } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ExternalLink, FileCode2, Sliders } from 'lucide-react'
import {
  experiments,
  type Experiment,
  type ExperimentCategory,
} from '@/data/projects'
import { scrollToSection } from '@/lib/scroll'

interface ProjectModulesProps {
  activeExpId: string
  activeFilter: 'ALL' | ExperimentCategory
  onChangeFilter: (cat: 'ALL' | ExperimentCategory) => void
  onPatchToWorkbench: (id: string) => void
  onOpenModal: (exp: Experiment) => void
}

const categories: { id: 'ALL' | ExperimentCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL (11)' },
  { id: 'AI / ML', label: 'AI / ML' },
  { id: 'COMPUTER VISION', label: 'COMPUTER VISION' },
  { id: 'REGRESSION', label: 'REGRESSION' },
  { id: 'DATA & WEB', label: 'DATA & WEB' },
]

export function ProjectModules({
  activeExpId,
  activeFilter,
  onChangeFilter,
  onPatchToWorkbench,
  onOpenModal,
}: ProjectModulesProps) {
  const filtered = useMemo(() => {
    if (activeFilter === 'ALL') return experiments
    return experiments.filter((e) => e.category === activeFilter)
  }, [activeFilter])

  const handlePatch = (id: string) => {
    onPatchToWorkbench(id)
    scrollToSection('#home', -76)
  }

  return (
    <section
      id="projects-index"
      className="relative w-full surface-aluminum border-b border-[#b0b7c2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-7">
        {/* Section Header — clean, no eyebrow/kicker */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-[#b8bfca] pb-6">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14171c]">
              DEPLOYED PROJECT MODULES
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3f4754] font-sans">
              All {experiments.length} production applications across Machine Learning, Computer Vision, Data Science, and full-stack web engineering — click any module to launch live or inspect its specification.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeFilter === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => onChangeFilter(cat.id)}
                  className={`rounded-md px-3.5 py-2 font-mono text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-[#1d2129] text-white border border-[#14171c]'
                      : 'machined-button text-[#14171c]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Module Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((exp) => {
            const isPatched = exp.id === activeExpId
            return (
              <article
                key={exp.id}
                className={`group flex flex-col justify-between rounded-xl border p-5 transition-all ${
                  isPatched
                    ? 'bg-[#1d2129] text-[#f1f4f8] border-[#0957f1] shadow-[0_12px_30px_rgba(9,87,241,0.18)]'
                    : 'bg-[#f2f4f7] text-[#14171c] border-[#b8bfca] shadow-[0_6px_18px_rgba(17,24,39,0.06)] hover:border-[#6e7787]'
                }`}
              >
                <div>
                  {/* Top Metadata Strip */}
                  <div
                    className={`flex items-center justify-between border-b pb-3 font-mono text-[11px] tabular-nums ${
                      isPatched ? 'border-[#2f3644]' : 'border-[#d3d8e0]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-bold ${
                          isPatched ? 'text-[#f85808]' : 'text-[#0957f1]'
                        }`}
                      >
                        BUS {exp.slotIndex}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-semibold border ${
                          isPatched
                            ? 'border-[#3a4252] bg-[#141820] text-[#cbd5e1]'
                            : 'border-[#c3c9d4] bg-[#e5e8eb] text-[#333b48]'
                        }`}
                      >
                        {exp.type}
                      </span>
                    </div>

                    <span
                      className={`font-semibold ${
                        isPatched ? 'text-[#34d399]' : 'text-[#047857]'
                      }`}
                    >
                      {exp.hostTag}
                    </span>
                  </div>

                  {/* Preview Image Plate */}
                  <div
                    className={`relative mt-4 h-44 w-full overflow-hidden rounded-lg border ${
                      isPatched ? 'border-[#333a48]' : 'border-[#c4cad4]'
                    }`}
                  >
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                    {exp.title}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-relaxed font-sans ${
                      isPatched ? 'text-[#cbd5e1]' : 'text-[#3f4754]'
                    }`}
                  >
                    {exp.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                          isPatched
                            ? 'border-[#353d4b] bg-[#141820] text-[#cbd5e1]'
                            : 'border-[#c8ced8] bg-[#e5e8eb] text-[#28303c]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div
                  className={`mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4 ${
                    isPatched ? 'border-[#2f3644]' : 'border-[#d3d8e0]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenModal(exp)}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 font-mono text-[11px] font-semibold border transition-colors ${
                        isPatched
                          ? 'border-[#3a4252] bg-[#141820] text-[#e2e8f0] hover:border-[#f85808]'
                          : 'border-[#b9c0cc] bg-white text-[#14171c] hover:border-[#14171c]'
                      }`}
                    >
                      <FileCode2 className="h-3.5 w-3.5 text-[#f85808]" />
                      <span>SPEC</span>
                    </button>

                    <button
                      onClick={() => handlePatch(exp.id)}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 font-mono text-[11px] font-semibold border transition-colors ${
                        isPatched
                          ? 'border-[#0957f1] bg-[#0957f1] text-white'
                          : 'border-[#b9c0cc] bg-[#e5e8eb] text-[#14171c] hover:border-[#0957f1]'
                      }`}
                    >
                      <Sliders className="h-3 w-3" />
                      <span>{isPatched ? 'PATCHED' : 'PATCH'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {exp.demo && (
                      <a
                        href={exp.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#f85808] hover:bg-[#ff691f] px-3 py-1.5 font-mono text-[11px] font-bold text-[#14171c] transition-colors"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}

                    <a
                      href={exp.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${exp.title} GitHub`}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 font-mono text-[11px] font-semibold border transition-colors ${
                        isPatched
                          ? 'border-[#3a4252] bg-[#141820] text-[#cbd5e1] hover:text-white'
                          : 'border-[#b9c0cc] bg-white text-[#14171c] hover:border-[#14171c]'
                      }`}
                    >
                      <span>CODE</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
