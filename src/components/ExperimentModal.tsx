'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, ExternalLink, CheckCircle2, SlidersHorizontal } from 'lucide-react'
import type { Experiment } from '@/data/projects'
import { lockScroll } from '@/lib/scroll'

interface ExperimentModalProps {
  experiment: Experiment | null
  onClose: () => void
}

export function ExperimentModal({ experiment, onClose }: ExperimentModalProps) {
  const [irradiance, setIrradiance] = useState(840)
  const [cloudCover, setCloudCover] = useState(12)
  const [airline, setAirline] = useState('IndiGo')
  const [cabinClass, setCabinClass] = useState('Economy')
  const [maskAlert, setMaskAlert] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => {
    lockScroll(Boolean(experiment))
    return () => lockScroll(false)
  }, [experiment])

  const solarKw = (irradiance * (1 - (cloudCover / 100) * 0.72) * 0.56).toFixed(1)
  const flightFare = Math.round(
    ((airline === 'Vistara' ? 5300 : airline === 'Air India' ? 4750 : 3900) *
      (cabinClass === 'Business' ? 2.6 : 1)) /
      50,
  ) * 50

  return (
    <AnimatePresence>
      {experiment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#08080a] p-6 sm:p-8 text-white shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            role="dialog"
            aria-modal="true"
            aria-label={experiment.title}
          >
            {experiment.image && (
              <div className="relative mb-5 h-52 w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={experiment.image}
                  alt={experiment.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent" />
              </div>
            )}

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3 font-mono">
                <span className="text-sm font-bold text-[#ff3b1d] tabular-nums">
                  {experiment.slotIndex}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-xs font-semibold text-white">
                  {experiment.type}
                </span>
                <span className="text-xs text-zinc-400">{experiment.hostTag}</span>
              </div>

              <button
                onClick={onClose}
                className="rounded-full border border-white/15 bg-white/5 p-2 text-zinc-300 hover:border-[#ff3b1d] hover:text-white transition-colors"
                aria-label="Close specification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                {experiment.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-zinc-400">{experiment.tagline}</p>
            </div>

            {/* Interactive In-Browser Simulator where available */}
            {experiment.interactiveType !== 'telemetry' && (
              <div className="mt-5 rounded-xl border border-[#ff3b1d]/30 bg-black p-4 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[#ff3b1d]">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    INTERACTIVE MODEL SIMULATOR
                  </span>
                  <span className="text-xs text-zinc-500">ILLUSTRATIVE</span>
                </div>

                {experiment.interactiveType === 'solar' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                    <label className="block">
                      <span className="text-zinc-400 block mb-1">Irradiance: {irradiance} W/m²</span>
                      <input
                        type="range"
                        min={250}
                        max={1000}
                        value={irradiance}
                        onChange={(e) => setIrradiance(Number(e.target.value))}
                        className="w-full accent-[#ff3b1d]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-zinc-400 block mb-1">Cloud Cover: {cloudCover}%</span>
                      <input
                        type="range"
                        min={0}
                        max={95}
                        value={cloudCover}
                        onChange={(e) => setCloudCover(Number(e.target.value))}
                        className="w-full accent-[#ff3b1d]"
                      />
                    </label>
                    <div className="text-right">
                      <span className="text-xs text-zinc-500 block">EST. OUTPUT</span>
                      <span className="text-xl font-bold text-white tabular-nums">{solarKw} kW/h</span>
                    </div>
                  </div>
                )}

                {experiment.interactiveType === 'flight' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                    <select
                      value={airline}
                      onChange={(e) => setAirline(e.target.value)}
                      aria-label="Airline"
                      className="rounded border border-white/15 bg-[#09090b] px-3 py-2 text-white"
                    >
                      <option>IndiGo</option>
                      <option>Air India</option>
                      <option>Vistara</option>
                    </select>
                    <select
                      value={cabinClass}
                      onChange={(e) => setCabinClass(e.target.value)}
                      aria-label="Cabin class"
                      className="rounded border border-white/15 bg-[#09090b] px-3 py-2 text-white"
                    >
                      <option>Economy</option>
                      <option>Business</option>
                    </select>
                    <div className="text-right">
                      <span className="text-xs text-zinc-500 block">EST. FARE</span>
                      <span className="text-xl font-bold text-white tabular-nums">
                        ₹{flightFare.toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}

                {experiment.interactiveType === 'mask' && (
                  <div className="flex items-center justify-between">
                    <span>
                      DETECTION:{' '}
                      <strong className={maskAlert ? 'text-[#ff3b1d]' : 'text-emerald-400'}>
                        {maskAlert ? 'ALERT (NO MASK)' : 'SAFE (MASK VERIFIED)'}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setMaskAlert(!maskAlert)}
                      className="rounded-full border border-white/20 px-3 py-1 text-white hover:border-[#ff3b1d]"
                    >
                      Toggle Frame
                    </button>
                  </div>
                )}

                {experiment.interactiveType === 'crimex' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-zinc-300">
                    <span>CLUSTERING: <strong className="text-white">DBSCAN + K-Means</strong></span>
                    <span>SECTOR: <strong className="text-[#ff3b1d]">ACTIVE SPATIAL GRID</strong></span>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 space-y-4 text-xs">
              <div className="rounded-xl border border-white/10 bg-black/70 p-4">
                <span className="font-mono text-[#ff3b1d] font-bold uppercase tracking-wider block mb-1">
                  OBJECTIVE
                </span>
                <p className="text-zinc-300 text-sm leading-relaxed">{experiment.objective}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/70 p-4">
                <span className="font-mono text-[#ff3b1d] font-bold uppercase tracking-wider block mb-1">
                  DATA SPECIFICATION
                </span>
                <p className="text-zinc-300 text-sm leading-relaxed">{experiment.dataSummary}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/70 p-4">
                <span className="font-mono text-[#ff3b1d] font-bold uppercase tracking-wider block mb-2">
                  SYSTEM FEATURES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {experiment.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2 rounded-lg border border-white/10 bg-[#09090b] p-2.5 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ff3b1d] mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/70 p-4">
                <span className="font-mono text-[#ff3b1d] font-bold uppercase tracking-wider block mb-1">
                  ARCHITECTURE &amp; IMPLEMENTATION
                </span>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {experiment.modelArchitecture}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/70 p-4">
                <span className="font-mono text-[#ff3b1d] font-bold uppercase tracking-wider block mb-1">
                  OUTCOME &amp; RESULTS
                </span>
                <p className="text-zinc-200 text-sm leading-relaxed">{experiment.resultsSummary}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {experiment.demo && (
                  <a
                    href={experiment.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ff3b1d] hover:bg-[#ff5238] px-5 py-2.5 font-mono text-xs font-bold text-white transition-colors"
                  >
                    <span>LAUNCH LIVE DEMO</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {!experiment.demo && experiment.postUrl && (
                  <a
                    href={experiment.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ff3b1d] hover:bg-[#ff5238] px-5 py-2.5 font-mono text-xs font-bold text-white transition-colors"
                  >
                    <span>VIEW LINKEDIN POST</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={experiment.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:border-[#ff3b1d] transition-colors"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                onClick={onClose}
                className="rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-zinc-400 hover:text-white transition-colors"
              >
                CLOSE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
