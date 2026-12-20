'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Sun,
  Plane,
  Camera,
  Radar,
  Globe,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react'
import type { Experiment } from '../data/projects'

interface ExperimentCardProps {
  experiment: Experiment
  onOpenModal: (experiment: Experiment) => void
}

export function ExperimentCard({ experiment, onOpenModal }: ExperimentCardProps) {
  // Solar simulator state
  const [irradiance, setIrradiance] = useState(780)
  const [temp, setTemp] = useState(29)
  const [cloudCover, setCloudCover] = useState(15)

  // Flight simulator state
  const [airline, setAirline] = useState('IndiGo')
  const [stops, setStops] = useState('Non-stop')
  const [flightClass, setFlightClass] = useState('Economy')
  const [predictedPrice, setPredictedPrice] = useState<string | null>(null)
  const [isPredicting, setIsPredicting] = useState(false)

  // Face mask simulator state
  const [maskState, setMaskState] = useState<'SAFE' | 'ALERT'>('SAFE')

  const solarOutput = (
    irradiance *
    (1 - (cloudCover / 100) * 0.75) *
    (1 - (temp - 25) * 0.0035) *
    0.0055
  ).toFixed(2)

  const handleFlightPredict = () => {
    setIsPredicting(true)
    setTimeout(() => {
      let base = 3800
      if (airline === 'Vistara') base += 1400
      if (airline === 'Air India') base += 900
      if (stops === '1 Stop') base -= 500
      if (flightClass === 'Business') base *= 2.8
      const min = Math.round(base / 100) * 100
      const max = min + 650
      setPredictedPrice(`₹${min.toLocaleString()} – ₹${max.toLocaleString()}`)
      setIsPredicting(false)
    }, 400)
  }

  const getHostingLabel = (demoUrl?: string) => {
    if (!demoUrl) return 'LOCAL BUILD'
    if (demoUrl.includes('streamlit.app')) return 'STREAMLIT CLOUD'
    if (demoUrl.includes('vercel.app')) return 'VERCEL EDGE'
    return 'LIVE WEB HOST'
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="spatial-glass group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl hover:border-cyan-400/55 hover:shadow-[0_28px_64px_rgba(0,240,255,0.16)] transition-colors duration-300"
    >
      <div className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div>
        {/* Project Image Banner */}
        {experiment.image && (
          <div className="relative mb-5 h-44 w-full overflow-hidden rounded-2xl border border-white/15 group-hover:border-cyan-400/40 transition-colors">
            <Image
              src={experiment.image}
              alt={experiment.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050b18]/90 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3">
              <span className="font-mono text-xs font-black text-white drop-shadow-md">
                {experiment.expNumber}
              </span>
            </div>
          </div>
        )}

        {/* Card Header: Experiment Number, Type, Status */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-extrabold text-cyan-400">
              {experiment.expNumber}
            </span>
            <span className="rounded-lg border border-cyan-500/30 bg-cyan-950/60 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
              {experiment.type}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{experiment.status}</span>
          </div>
        </div>

        {/* Experiment Title */}
        <h3 className="mt-3.5 font-display text-xl font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
          {experiment.title}
        </h3>

        <p className="mt-2 text-sm text-slate-300 leading-relaxed font-sans">
          {experiment.description}
        </p>

        {/* Experiment Specific Live Interactive Monitor */}
        <div className="mt-5 rounded-xl border border-slate-800/90 bg-navy-950/80 p-4 font-mono text-xs">
          {/* EXP 001: Solar Power Yield Slider */}
          {experiment.interactiveType === 'solar' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-cyan-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  SOLAR YIELD MODEL SIMULATOR
                </span>
                <span className="text-amber-400 font-bold">{solarOutput} kW/h</span>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Irradiance: {irradiance} W/m²</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="1000"
                  value={irradiance}
                  onChange={(e) => setIrradiance(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded bg-slate-800 accent-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-400">
                <div>
                  <span>Temp: {temp}°C</span>
                  <input
                    type="range"
                    min="15"
                    max="45"
                    value={temp}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded bg-slate-800 accent-cyan-400"
                  />
                </div>
                <div>
                  <span>Cloud: {cloudCover}%</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={cloudCover}
                    onChange={(e) => setCloudCover(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded bg-slate-800 accent-cyan-400"
                  />
                </div>
              </div>
            </div>
          )}

          {/* EXP 002: Flight Price Predictor UI */}
          {experiment.interactiveType === 'flight' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[11px] text-cyan-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <Plane className="h-3.5 w-3.5 text-blue-400" />
                  DYNAMIC AIRFARE REGRESSION
                </span>
                <span className="text-slate-400 text-[10px]">DEMO UI</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px]">
                <div>
                  <span className="text-slate-500 block mb-0.5">AIRLINE</span>
                  <select
                    value={airline}
                    onChange={(e) => setAirline(e.target.value)}
                    className="w-full rounded border border-slate-800 bg-navy-900 px-1.5 py-1 text-slate-200"
                  >
                    <option>IndiGo</option>
                    <option>Air India</option>
                    <option>Vistara</option>
                  </select>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">STOPS</span>
                  <select
                    value={stops}
                    onChange={(e) => setStops(e.target.value)}
                    className="w-full rounded border border-slate-800 bg-navy-900 px-1.5 py-1 text-slate-200"
                  >
                    <option>Non-stop</option>
                    <option>1 Stop</option>
                  </select>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">CLASS</span>
                  <select
                    value={flightClass}
                    onChange={(e) => setFlightClass(e.target.value)}
                    className="w-full rounded border border-slate-800 bg-navy-900 px-1.5 py-1 text-slate-200"
                  >
                    <option>Economy</option>
                    <option>Business</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 gap-2">
                <button
                  onClick={handleFlightPredict}
                  disabled={isPredicting}
                  className="rounded border border-cyan-500/40 bg-cyan-950/80 px-3 py-1 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500/20 active:scale-95 transition-all"
                >
                  {isPredicting ? 'COMPUTING...' : '[ RUN PREDICTION ]'}
                </button>

                <span className="font-bold text-cyan-400 text-xs">
                  {predictedPrice || '₹4,450 – ₹5,100'}
                </span>
              </div>
            </div>
          )}

          {/* EXP 003: Face Mask Monitor */}
          {experiment.interactiveType === 'mask' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-cyan-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <Camera className="h-3.5 w-3.5 text-emerald-400" />
                  CAMERA FEED
                </span>
                <span className="text-slate-400 text-[10px]">YOLOv8 PERCEPTION</span>
              </div>

              <div className="relative rounded-lg border border-slate-800 bg-navy-900/60 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        maskState === 'SAFE' ? 'bg-emerald-400' : 'bg-rose-500'
                      } animate-pulse`}
                    />
                    <span className="font-bold text-slate-100 text-xs">FACE DETECTED</span>
                  </div>

                  <button
                    onClick={() => setMaskState(maskState === 'SAFE' ? 'ALERT' : 'SAFE')}
                    className="rounded border border-slate-700 bg-navy-950 px-2 py-0.5 text-[10px] text-slate-300 hover:text-cyan-300"
                  >
                    Simulate: {maskState === 'SAFE' ? 'No Mask' : 'Masked'}
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span
                    className={`font-bold ${
                      maskState === 'SAFE' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    STATUS: {maskState === 'SAFE' ? 'SAFE' : 'ALERT (NO MASK)'}
                  </span>
                  <span className="text-slate-400 text-[10px]">
                    {maskState === 'SAFE' ? 'CONF: 98.4%' : 'CONF: 97.1%'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* EXP 004: CrimeX Cluster Radar */}
          {experiment.interactiveType === 'crimex' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-cyan-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <Radar className="h-3.5 w-3.5 animate-spin" />
                  INCIDENT CLUSTERING ENGINE
                </span>
                <span className="text-slate-400 text-[10px]">GEO_GRID: AHM-SEC-4</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                <div className="rounded bg-navy-900/80 border border-cyan-500/30 p-2">
                  <span className="text-slate-400 block">SEVERITY</span>
                  <span className="text-cyan-300 font-bold">MODERATE</span>
                </div>
                <div className="rounded bg-navy-900/80 border border-emerald-500/30 p-2">
                  <span className="text-slate-400 block">DBSCAN</span>
                  <span className="text-emerald-300 font-bold">CONVERGED</span>
                </div>
                <div className="rounded bg-navy-900/80 border border-indigo-500/30 p-2">
                  <span className="text-slate-400 block">ACCURACY</span>
                  <span className="text-indigo-300 font-bold">96.8%</span>
                </div>
              </div>
            </div>
          )}

          {/* Deployment Telemetry Module for Deployed Apps */}
          {experiment.interactiveType === 'telemetry' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-cyan-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-cyan-400" />
                  LIVE DEPLOYMENT TELEMETRY
                </span>
                <span className="text-emerald-400 text-[10px] font-bold">
                  {getHostingLabel(experiment.demo)}
                </span>
              </div>

              <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                {experiment.tagline}
              </p>

              {experiment.inputs && experiment.inputs.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {experiment.inputs.slice(0, 3).map((input) => (
                    <span
                      key={input}
                      className="rounded bg-navy-900/80 border border-cyan-500/20 px-2 py-0.5 text-[10px] text-cyan-200"
                    >
                      {input}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Technologies Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {experiment.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-slate-800 bg-navy-950/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer: [ OPEN EXPERIMENT ], LIVE DEMO, GITHUB */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
        <button
          onClick={() => onOpenModal(experiment)}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>[ OPEN EXPERIMENT ]</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {experiment.demo && (
            <a
              href={experiment.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-bold text-cyan-300 hover:bg-cyan-500/30 hover:text-white transition-colors"
            >
              <span>LIVE DEMO</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}

          <a
            href={experiment.github}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-slate-700/80 bg-navy-950/80 px-3 py-1 font-mono text-xs text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
          >
            GITHUB
          </a>
        </div>
      </div>
    </motion.div>
  )
}
