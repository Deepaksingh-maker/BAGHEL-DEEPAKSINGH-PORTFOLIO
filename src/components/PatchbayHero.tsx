'use client'

import { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, FileCode2, SlidersHorizontal } from 'lucide-react'
import {
  experiments,
  type Experiment,
  type ExperimentCategory,
} from '@/data/projects'

interface PatchbayHeroProps {
  activeExpId: string
  onSelectExp: (id: string) => void
  onOpenModal: (exp: Experiment) => void
  activeFilter: 'ALL' | ExperimentCategory
  onChangeFilter: (cat: 'ALL' | ExperimentCategory) => void
}

const filterOptions: { id: 'ALL' | ExperimentCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL (11)' },
  { id: 'AI / ML', label: 'AI / ML' },
  { id: 'COMPUTER VISION', label: 'VISION' },
  { id: 'REGRESSION', label: 'REGRESSION' },
  { id: 'DATA & WEB', label: 'DATA & WEB' },
]

function CornerRivets({ dark = false }: { dark?: boolean }) {
  const cls = dark
    ? 'bg-[#3b4252] border-[#11151c]'
    : 'bg-[#b5bcc7] border-[#8b93a1]'
  return (
    <>
      <span className={`pointer-events-none absolute left-2 top-2 h-1.5 w-1.5 rounded-full border ${cls}`} aria-hidden="true" />
      <span className={`pointer-events-none absolute right-2 top-2 h-1.5 w-1.5 rounded-full border ${cls}`} aria-hidden="true" />
      <span className={`pointer-events-none absolute left-2 bottom-2 h-1.5 w-1.5 rounded-full border ${cls}`} aria-hidden="true" />
      <span className={`pointer-events-none absolute right-2 bottom-2 h-1.5 w-1.5 rounded-full border ${cls}`} aria-hidden="true" />
    </>
  )
}

export function PatchbayHero({
  activeExpId,
  onSelectExp,
  onOpenModal,
  activeFilter,
  onChangeFilter,
}: PatchbayHeroProps) {
  // Interactive simulator state for patched modules
  const [irradiance, setIrradiance] = useState(840)
  const [temperature, setTemperature] = useState(28.4)
  const [cloudCover, setCloudCover] = useState(12)

  const [airline, setAirline] = useState('IndiGo')
  const [stops, setStops] = useState('Non-stop')
  const [cabinClass, setCabinClass] = useState('Economy')

  const [maskThreshold, setMaskThreshold] = useState(85)
  const [maskAlert, setMaskAlert] = useState(false)

  const [clusterRadius, setClusterRadius] = useState(42)
  const [sector, setSector] = useState('AHM-NORTH')

  const containerRef = useRef<HTMLDivElement>(null)
  const outPortRef = useRef<HTMLSpanElement>(null)
  const slotJackRefs = useRef<Record<string, HTMLSpanElement | null>>({})
  const [cordCoords, setCordCoords] = useState({ x1: 44.8, y1: 38.5, x2: 53.2, y2: 14.8 })

  const filteredSlots = useMemo(() => {
    if (activeFilter === 'ALL') return experiments
    return experiments.filter((e) => e.category === activeFilter)
  }, [activeFilter])

  const activeExp = useMemo(
    () => experiments.find((e) => e.id === activeExpId) || experiments[0],
    [activeExpId],
  )

  const updateCordCoords = useCallback(() => {
    const container = containerRef.current
    const outEl = outPortRef.current
    const slotEl = slotJackRefs.current[activeExp.id]
    if (!container || !outEl || !slotEl) return

    const cRect = container.getBoundingClientRect()
    const oRect = outEl.getBoundingClientRect()
    const sRect = slotEl.getBoundingClientRect()
    if (!cRect.width || !cRect.height) return

    setCordCoords({
      x1: ((oRect.left + oRect.width / 2 - cRect.left) / cRect.width) * 100,
      y1: ((oRect.top + oRect.height / 2 - cRect.top) / cRect.height) * 100,
      x2: ((sRect.left + sRect.width / 2 - cRect.left) / cRect.width) * 100,
      y2: ((sRect.top + sRect.height / 2 - cRect.top) / cRect.height) * 100,
    })
  }, [activeExp.id])

  useEffect(() => {
    updateCordCoords()
    window.addEventListener('resize', updateCordCoords)
    return () => window.removeEventListener('resize', updateCordCoords)
  }, [updateCordCoords, activeFilter])

  // Computed telemetry readout & SVG waveform path based on active module
  const telemetry = useMemo(() => {
    if (activeExp.interactiveType === 'solar') {
      const kw = (
        irradiance *
        (1 - (cloudCover / 100) * 0.72) *
        (1 - Math.max(0, temperature - 25) * 0.004) *
        0.56
      ).toFixed(1)
      const peak = Math.min(82, Math.max(18, Math.round((Number(kw) / 560) * 70)))
      return {
        value: kw,
        unit: 'kW/h',
        caption: 'EST. GENERATION',
        modelSummary: 'RF / GBDT',
        waveY: peak,
      }
    }
    if (activeExp.interactiveType === 'flight') {
      let fare = 3900
      if (airline === 'Vistara') fare += 1400
      if (airline === 'Air India') fare += 850
      if (stops === '1 Stop') fare -= 550
      if (cabinClass === 'Business') fare *= 2.7
      const rounded = Math.round(fare / 50) * 50
      return {
        value: `₹${rounded.toLocaleString()}`,
        unit: 'INR',
        caption: 'EST. AIRFARE',
        modelSummary: 'ENSEMBLE REG',
        waveY: cabinClass === 'Business' ? 68 : 42,
      }
    }
    if (activeExp.interactiveType === 'mask') {
      const conf = maskAlert ? (maskThreshold - 2.4).toFixed(1) : Math.min(99.4, maskThreshold + 13.4).toFixed(1)
      return {
        value: `${conf}%`,
        unit: maskAlert ? 'ALERT' : 'SAFE',
        caption: 'YOLO CONFIDENCE',
        modelSummary: 'YOLO + OPENCV',
        waveY: maskAlert ? 28 : 64,
      }
    }
    if (activeExp.interactiveType === 'crimex') {
      const clusters = Math.max(2, Math.round(14 - clusterRadius / 9))
      return {
        value: `${clusters}`,
        unit: 'CLUSTERS',
        caption: `SECTOR ${sector}`,
        modelSummary: 'DBSCAN + NLP',
        waveY: Math.min(70, clusters * 6 + 15),
      }
    }
    return {
      value: activeExp.slotIndex,
      unit: 'LIVE',
      caption: `${activeExp.hostTag} DEPLOYMENT`,
      modelSummary: activeExp.technologies.slice(0, 2).join(' · ').toUpperCase(),
      waveY: 52 + (Number(activeExp.slotIndex) % 4) * 6,
    }
  }, [activeExp, irradiance, temperature, cloudCover, airline, stops, cabinClass, maskThreshold, maskAlert, clusterRadius, sector])

  // Dynamic SVG waveform path inside the mini readout screen
  const wavePath = useMemo(() => {
    const mid = 78 - telemetry.waveY
    const dip = Math.min(72, mid + 24)
    return `M 4 58 C 28 58, 38 ${dip}, 64 ${dip - 6} C 88 ${dip - 10}, 102 ${mid + 12}, 136 ${mid}`
  }, [telemetry.waveY])

  const handleFilterChange = (cat: 'ALL' | ExperimentCategory) => {
    onChangeFilter(cat)
    const nextList = cat === 'ALL' ? experiments : experiments.filter((e) => e.category === cat)
    if (nextList.length > 0 && !nextList.some((e) => e.id === activeExpId)) {
      onSelectExp(nextList[0].id)
    }
  }

  return (
    <section
      id="home"
      className="relative w-full border-b border-[#b0b7c2]"
    >
      <div
        ref={containerRef}
        className="relative mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 lg:min-h-[680px] xl:min-h-[734px]"
      >
        {/* LEFT 50%: MATTE SLATE-GRAPHITE ACTIVE WORKBENCH */}
        <div className="lg:col-span-6 relative surface-graphite text-[#f1f4f8] p-3.5 sm:p-6 lg:px-7 lg:py-6 border-b lg:border-b-0 lg:border-r border-[#303744] flex flex-col justify-between">
          <CornerRivets dark />

          <div>
            {/* Identity Nameplate */}
            <div className="relative inline-flex items-center gap-2 rounded-md surface-aluminum px-3 py-1.5 border border-[#aeb5c0] shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
              <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#0957f1] shadow-[0_0_8px_rgba(9,87,241,0.85)] shrink-0" />
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#14171c] uppercase tabular-nums">
                DEEPAK SINGH — AI / ML DEVELOPER · 11 DEPLOYED SYSTEMS
              </span>
            </div>

            {/* Active Module Title (Measured: Hanken Grotesk 700, 36px uppercase) */}
            <div className="mt-2.5 sm:mt-4">
              <h1 className="font-display text-[22px] sm:text-[32px] xl:text-[36px] font-bold uppercase tracking-[0.04em] leading-[1.08] text-[#f1f4f8] tabular-nums">
                <span className="text-[#7c8596] mr-2">{activeExp.slotIndex}</span>
                <span>{activeExp.title}</span>
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0957f1] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-bold tracking-wider text-white shadow-[0_2px_10px_rgba(9,87,241,0.4)] tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  ACTIVE PATCH // BUS {activeExp.slotIndex}
                </span>

                <button
                  onClick={() => onOpenModal(activeExp)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#3a4252] bg-[#222732] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-[#cbd5e1] hover:border-[#f85808] hover:text-white transition-colors"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-[#f85808]" />
                  <span>INSPECT SPEC SHEET</span>
                </button>
              </div>
            </div>

            {/* Recessed LIVE TELEMETRY CONSOLE */}
            <div className="relative mt-3 sm:mt-4 rounded-xl machined-well p-3 sm:p-4">
            <CornerRivets dark />

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Interactive Controls Area */}
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-center justify-between border-b border-[#2b313d] pb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#cbd5e1] uppercase">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#f85808]" />
                    LIVE TELEMETRY CONSOLE
                  </span>
                  <span className="font-mono text-[10px] text-[#94a3b8] uppercase">
                    {activeExp.type}
                  </span>
                </div>

                {/* Module 01: Solar Sliders */}
                {activeExp.interactiveType === 'solar' && (
                  <div className="space-y-2.5 font-mono text-[11px]">
                    <div>
                      <div className="flex justify-between text-[#cbd5e1] mb-1">
                        <span>IRRADIANCE</span>
                        <span className="tabular-nums font-semibold text-white">{irradiance} W/m²</span>
                      </div>
                      <input
                        type="range"
                        min={250}
                        max={1000}
                        value={irradiance}
                        onChange={(e) => setIrradiance(Number(e.target.value))}
                        aria-label="Solar Irradiance"
                        className="w-full hardware-slider"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[#cbd5e1] mb-1">
                        <span>TEMPERATURE</span>
                        <span className="tabular-nums font-semibold text-white">{temperature.toFixed(1)} °C</span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={45}
                        step={0.2}
                        value={temperature}
                        onChange={(e) => setTemperature(Number(e.target.value))}
                        aria-label="Ambient Temperature"
                        className="w-full hardware-slider"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[#cbd5e1] mb-1">
                        <span>CLOUD COVER</span>
                        <span className="tabular-nums font-semibold text-white">{cloudCover}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={95}
                        value={cloudCover}
                        onChange={(e) => setCloudCover(Number(e.target.value))}
                        aria-label="Cloud Cover"
                        className="w-full hardware-slider"
                      />
                    </div>
                  </div>
                )}

                {/* Module 02: Flight Controls */}
                {activeExp.interactiveType === 'flight' && (
                  <div className="space-y-2.5 font-mono text-[11px]">
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block">
                        <span className="text-[10px] text-[#94a3b8] block mb-1">CARRIER</span>
                        <select
                          value={airline}
                          onChange={(e) => setAirline(e.target.value)}
                          className="w-full rounded border border-[#353d4b] bg-[#11151d] px-2 py-1.5 text-white text-xs"
                        >
                          <option>IndiGo</option>
                          <option>Air India</option>
                          <option>Vistara</option>
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-[10px] text-[#94a3b8] block mb-1">STOPS</span>
                        <select
                          value={stops}
                          onChange={(e) => setStops(e.target.value)}
                          className="w-full rounded border border-[#353d4b] bg-[#11151d] px-2 py-1.5 text-white text-xs"
                        >
                          <option>Non-stop</option>
                          <option>1 Stop</option>
                        </select>
                      </label>
                    </div>
                    <label className="block">
                      <span className="text-[10px] text-[#94a3b8] block mb-1">CABIN CLASS</span>
                      <select
                        value={cabinClass}
                        onChange={(e) => setCabinClass(e.target.value)}
                        className="w-full rounded border border-[#353d4b] bg-[#11151d] px-2 py-1.5 text-white text-xs"
                      >
                        <option>Economy</option>
                        <option>Business</option>
                      </select>
                    </label>
                  </div>
                )}

                {/* Module 03: Face Mask Controls */}
                {activeExp.interactiveType === 'mask' && (
                  <div className="space-y-3 font-mono text-[11px]">
                    <div>
                      <div className="flex justify-between text-[#cbd5e1] mb-1">
                        <span>CONFIDENCE GATE</span>
                        <span className="tabular-nums font-semibold text-white">{maskThreshold}%</span>
                      </div>
                      <input
                        type="range"
                        min={65}
                        max={98}
                        value={maskThreshold}
                        onChange={(e) => setMaskThreshold(Number(e.target.value))}
                        aria-label="Confidence Gate"
                        className="w-full hardware-slider"
                      />
                    </div>
                    <div className="flex items-center justify-between rounded border border-[#2f3644] bg-[#11151d] px-3 py-2">
                      <span className="text-[#cbd5e1]">
                        STATE: <strong className={maskAlert ? 'text-[#f85808]' : 'text-[#10b981]'}>{maskAlert ? 'NO MASK' : 'MASKED'}</strong>
                      </span>
                      <button
                        onClick={() => setMaskAlert(!maskAlert)}
                        className="rounded border border-[#434c5e] bg-[#222834] px-2.5 py-1 text-[10px] text-white hover:border-[#f85808]"
                      >
                        TOGGLE FRAME
                      </button>
                    </div>
                  </div>
                )}

                {/* Module 04: CrimeX Controls */}
                {activeExp.interactiveType === 'crimex' && (
                  <div className="space-y-3 font-mono text-[11px]">
                    <div>
                      <div className="flex justify-between text-[#cbd5e1] mb-1">
                        <span>DBSCAN RADIUS</span>
                        <span className="tabular-nums font-semibold text-white">{clusterRadius}0m</span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={90}
                        value={clusterRadius}
                        onChange={(e) => setClusterRadius(Number(e.target.value))}
                        aria-label="Cluster Radius"
                        className="w-full hardware-slider"
                      />
                    </div>
                    <label className="block">
                      <span className="text-[10px] text-[#94a3b8] block mb-1">GRID SECTOR</span>
                      <select
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full rounded border border-[#353d4b] bg-[#11151d] px-2 py-1.5 text-white text-xs"
                      >
                        <option>AHM-NORTH</option>
                        <option>AHM-WEST</option>
                        <option>AHM-CENTRAL</option>
                      </select>
                    </label>
                  </div>
                )}

                {/* Modules 05-11: Deployed App Signals & Objective */}
                {activeExp.interactiveType === 'telemetry' && (
                  <div className="space-y-2.5">
                    <p className="font-sans text-xs leading-relaxed text-[#d4dce7]">
                      {activeExp.description}
                    </p>
                    {activeExp.inputs && activeExp.inputs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeExp.inputs.slice(0, 3).map((sig) => (
                          <span
                            key={sig}
                            className="rounded border border-[#353d4b] bg-[#11151d] px-2 py-0.5 font-mono text-[10px] text-[#cbd5e1]"
                          >
                            {sig}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Mini Readout Screen + OUT Port */}
              <div className="sm:col-span-5 flex items-center gap-3">
                <div className="flex-1 rounded-lg border border-[#323a48] bg-[#0e1219] p-3 text-center shadow-inner">
                  <div className="font-display text-[28px] font-bold leading-none text-white tabular-nums">
                    {telemetry.value}{' '}
                    <span className="text-xs font-mono font-medium text-[#94a3b8]">{telemetry.unit}</span>
                  </div>

                  {/* Live Curve Graphic */}
                  <div className="mt-1.5 hidden sm:block h-[68px] w-full rounded border border-[#1f2530] bg-[#111621] p-1">
                    <svg viewBox="0 0 140 76" className="h-full w-full" aria-hidden="true">
                      <defs>
                        <linearGradient id="patchwave" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0957f1" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#0957f1" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={`${wavePath} L 136 74 L 4 74 Z`} fill="url(#patchwave)" />
                      <path
                        d={wavePath}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="mt-1.5 font-mono text-[10px] tracking-wider text-[#94a3b8] uppercase">
                    {telemetry.caption}
                  </div>
                </div>

                {/* OUT Patch Port */}
                <div className="hidden lg:flex flex-col items-center gap-1 shrink-0">
                  <span className="font-mono text-[9px] font-bold tracking-wider text-[#94a3b8]">
                    OUT {activeExp.slotIndex}
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#7b8494] bg-[#141820] shadow-inner">
                    <span
                      ref={outPortRef}
                      className="h-3 w-3 rounded-full bg-[#f85808] shadow-[0_0_8px_rgba(248,88,8,0.8)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recessed STRUCTURED ARCHITECTURE Panel */}
          <div className="mt-2.5 sm:mt-3.5 rounded-xl machined-well p-3 sm:p-3.5">
            <div className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider text-[#cbd5e1] uppercase">
              STRUCTURED ARCHITECTURE
            </div>
            <div className="mt-1.5 sm:mt-2 flex flex-wrap gap-1.5 sm:gap-2">
              {activeExp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#3a4252] bg-[#12161e] px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[10px] sm:text-[11px] font-medium text-[#e2e8f0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Compact Tabular Spec Row */}
          <div className="mt-2.5 hidden sm:grid grid-cols-4 gap-3 border-t border-[#2c323f] pt-3 font-mono text-[11px] tabular-nums">
            <div>
              <span className="text-[#8e97a8] block text-[10px]">ENGINE</span>
              <span className="text-white font-semibold truncate block">{telemetry.modelSummary}</span>
            </div>
            <div>
              <span className="text-[#8e97a8] block text-[10px]">HOST</span>
              <span className="text-white font-semibold">{activeExp.hostTag}</span>
            </div>
            <div>
              <span className="text-[#8e97a8] block text-[10px]">STATUS</span>
              <span className="text-[#10b981] font-semibold">{activeExp.status}</span>
            </div>
            <div>
              <span className="text-[#8e97a8] block text-[10px]">CHANNEL</span>
              <span className="text-white font-semibold">LIVE BUS {activeExp.slotIndex}</span>
            </div>
          </div>
          </div>

          {/* Full-Width Signal-Orange Primary Action */}
          <div className="mt-3.5">
            {activeExp.demo ? (
              <a
                data-primary-cta="true"
                href={activeExp.demo}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#f85808] hover:bg-[#ff691f] active:translate-y-[1px] py-3 px-5 font-mono text-xs sm:text-sm font-bold tracking-wider text-[#14171c] shadow-[0_6px_18px_rgba(248,88,8,0.32)] transition-all"
              >
                <span>LAUNCH LIVE {activeExp.hostTag} APP</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <button
                onClick={() => onOpenModal(activeExp)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#f85808] hover:bg-[#ff691f] py-3 px-5 font-mono text-xs sm:text-sm font-bold tracking-wider text-[#14171c] transition-all"
              >
                <span>OPEN EXPERIMENT SPEC</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT 50%: BRUSHED ANODIZED ALUMINUM 11-SLOT PATCHBAY LEDGER */}
        <div className="lg:col-span-6 relative surface-aluminum p-5 sm:p-6 lg:px-7 lg:py-6 flex flex-col justify-between">
          <CornerRivets />

          <div>
            {/* Hardware Category Filter Switches */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="grid grid-cols-2 sm:grid-cols-5 gap-2"
            >
              {filterOptions.map((opt) => {
                const isActive = activeFilter === opt.id
                return (
                  <button
                    key={opt.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(opt.id)}
                    className={`rounded-md px-2.5 py-2 font-mono text-[11px] font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-[#1d2129] text-white border border-[#14171c] shadow-inner'
                        : 'machined-button text-[#14171c]'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            {/* 11-Slot Patchbay Ledger Rows */}
            <div className="mt-4 space-y-1.5" role="listbox" aria-label="Deployed projects patchbay">
              {filteredSlots.map((exp) => {
                const isPatched = exp.id === activeExp.id
                return (
                  <div
                    key={exp.id}
                    className={`group relative flex items-center justify-between rounded-md px-3 py-2 border transition-all ${
                      isPatched
                        ? 'bg-[#d4d9e2] border-[#0957f1] shadow-[inset_0_1px_2px_rgba(9,87,241,0.18)]'
                        : 'bg-[#ebeef2]/90 border-[#c1c7d1] hover:border-[#7f8897] hover:bg-[#f2f4f7]'
                    }`}
                  >
                    {/* Left Select Trigger: Jack + LED + Slot Index + Title */}
                    <button
                      type="button"
                      onClick={() => onSelectExp(exp.id)}
                      className="flex flex-1 items-center gap-2.5 text-left min-w-0 pr-2"
                    >
                      {/* Patch Jack Socket */}
                      <span
                        ref={(el) => {
                          slotJackRefs.current[exp.id] = el
                        }}
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isPatched
                            ? 'border-[#b93e04] bg-[#f85808] shadow-[0_0_8px_rgba(248,88,8,0.65)]'
                            : 'border-[#8e96a3] bg-[#d0d5dd]'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isPatched ? 'bg-[#14171c]' : 'bg-[#374151]'
                          }`}
                        />
                      </span>

                      {/* Status LED */}
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          isPatched
                            ? 'bg-[#0957f1] shadow-[0_0_7px_rgba(9,87,241,0.85)]'
                            : 'bg-[#6b7280]'
                        }`}
                      />

                      {/* Tabular Index Numeral */}
                      <span className="font-mono text-xs font-semibold text-[#5a6270] tabular-nums w-5 shrink-0">
                        {exp.slotIndex}
                      </span>

                      {/* Project Name */}
                      <span className="font-sans text-[13px] sm:text-sm font-medium text-[#14171c] truncate">
                        {exp.shortLabel}
                      </span>
                    </button>

                    {/* Right-Aligned Metadata Rule + Direct Orange Launch Jack */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="hidden sm:inline-block rounded-full border border-[#b4bcc7] bg-[#dde1e8] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2d333d] tracking-wide">
                        {exp.hostTag}
                      </span>

                      {exp.demo && (
                        <a
                          href={exp.demo}
                          target="_blank"
                          rel="noreferrer"
                          title={`Launch ${exp.shortLabel} live app`}
                          aria-label={`Launch ${exp.shortLabel} live app`}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#c04306] bg-[#f85808] text-[#14171c] hover:bg-[#ff6d24] transition-transform hover:scale-105"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* DYNAMIC SVG PATCH CORD OVERLAY ON DESKTOP */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 z-20 h-full w-full"
        >
          <motion.path
            initial={false}
            animate={{
              d: `M ${cordCoords.x1} ${cordCoords.y1} C ${cordCoords.x1 + 4.5} ${cordCoords.y1}, ${cordCoords.x2 - 4.5} ${cordCoords.y2}, ${cordCoords.x2} ${cordCoords.y2}`,
            }}
            transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            fill="none"
            stroke="rgba(17, 24, 39, 0.35)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <motion.path
            initial={false}
            animate={{
              d: `M ${cordCoords.x1} ${cordCoords.y1} C ${cordCoords.x1 + 4.5} ${cordCoords.y1}, ${cordCoords.x2 - 4.5} ${cordCoords.y2}, ${cordCoords.x2} ${cordCoords.y2}`,
            }}
            transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            fill="none"
            stroke="#f85808"
            strokeWidth="0.65"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  )
}
