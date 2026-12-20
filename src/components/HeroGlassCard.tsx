'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Link2, Code2 } from 'lucide-react'
import { experiments } from '@/data/projects'

interface HeroGlassCardProps {
  onViewWork: () => void
  onConnect: () => void
}

const FULL_NAME = 'DEEPAK SINGH'

export function HeroGlassCard({ onViewWork, onConnect }: HeroGlassCardProps) {
  const [typedLength, setTypedLength] = useState(FULL_NAME.length)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    setTypedLength(0)
    let current = 0
    const typeTimer = setInterval(() => {
      current += 1
      setTypedLength(current)
      if (current >= FULL_NAME.length) {
        clearInterval(typeTimer)
      }
    }, 65)

    return () => clearInterval(typeTimer)
  }, [])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col gap-5 max-w-xl"
    >
      {/* Main Frosted Spatial Glass Card */}
      <div className="relative rounded-3xl spatial-glass p-7 sm:p-8 border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/45 overflow-hidden">
        {/* Specular top edge highlight */}
        <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex items-center gap-2 text-sm font-medium text-slate-300"
        >
          <span>Hello, I&apos;m</span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] animate-pulse" />
        </motion.div>

        {/* Name with smooth typewriter reveal */}
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-black tracking-tight text-white flex items-center min-h-[3.25rem]">
          <span>{FULL_NAME.slice(0, typedLength)}</span>
          <span
            className={`ml-1 inline-block w-[3px] h-9 sm:h-11 bg-cyan-400 rounded-full shadow-[0_0_10px_#00f0ff] transition-opacity duration-150 ${
              showCursor ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </h1>

        {/* Subtitle / Role */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-2 font-mono text-xl sm:text-2xl font-black tracking-wide"
        >
          <span className="cyan-text-gradient">AI / ML DEVELOPER</span>
        </motion.div>

        {/* Supporting statement */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed font-sans font-normal"
        >
          Building intelligent systems for a smarter future.
        </motion.p>

        {/* Quote pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34 }}
          className="mt-4 inline-flex items-center rounded-2xl bg-white/[0.05] px-4 py-2 border border-white/10 text-xs sm:text-sm text-cyan-200/90 italic shadow-inner"
        >
          &ldquo; Turning data into meaningful solutions &rdquo;
        </motion.div>

        {/* Tactile Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-7 flex flex-wrap items-center gap-3.5"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onViewWork}
            className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_6px_28px_rgba(0,240,255,0.4)] transition-shadow duration-300 hover:shadow-[0_10px_36px_rgba(0,240,255,0.6)]"
          >
            <span>View My Work</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onConnect}
            className="group inline-flex items-center gap-2 rounded-full spatial-pill-idle px-5 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white"
          >
            <Link2 className="h-4 w-4 text-cyan-400 transition-transform duration-300 group-hover:rotate-45" />
            <span>Let&apos;s Connect</span>
          </motion.button>
        </motion.div>

        {/* Embedded Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.48 }}
          className="mt-7 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          <div className="flex flex-col">
            <span className="font-mono text-xl sm:text-2xl font-black text-white">
              {String(experiments.length).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Projects
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-mono text-xl sm:text-2xl font-black text-cyan-400">11+</span>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Technologies
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-mono text-xl sm:text-2xl font-black text-blue-400">∞</span>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Learning
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-mono text-xl sm:text-2xl font-black text-emerald-400">100%</span>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Passion
            </span>
          </div>
        </motion.div>
      </div>

      {/* Floating speech badge below */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="self-start inline-flex items-center gap-2 rounded-full spatial-glass px-4 py-1.5 border border-white/15 text-xs text-slate-300 shadow-md"
      >
        <Code2 className="h-3.5 w-3.5 text-cyan-400" />
        <span className="font-medium">Good developers never stop learning</span>
      </motion.div>
    </motion.div>
  )
}
