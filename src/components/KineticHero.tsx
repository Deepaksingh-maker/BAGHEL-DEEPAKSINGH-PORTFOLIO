'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowUpRight, RotateCcw } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { experiments } from '@/data/projects'
import { scrollToSection } from '@/lib/scroll'
import { PixelAssemblePortrait } from '@/components/PixelAssemblePortrait'
import { useTheme } from '@/lib/theme'

const START_WORD = 'PORTFOLIO   '
const TARGET_WORD = 'DEEPAK SINGH'
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function KineticHero() {
  const [phase, setPhase] = useState<'dot' | 'morph' | 'assemble' | 'settled'>('dot')
  const [displayChars, setDisplayChars] = useState<string[]>(START_WORD.trimEnd().split(''))
  const [replayKey, setReplayKey] = useState(0)
  const { theme, themeMeta } = useTheme()
  const isLight = theme === 'light'

  const handleAssembleComplete = useCallback(() => {
    setPhase('settled')
  }, [])

  const handleReplay = useCallback(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      setDisplayChars(TARGET_WORD.split(''))
      setPhase('settled')
      return
    }

    setPhase('dot')
    setDisplayChars(START_WORD.trimEnd().split(''))
    setReplayKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const timers: ReturnType<typeof setTimeout>[] = []
    let scrambleInterval: ReturnType<typeof setInterval> | null = null

    if (reduced) {
      timers.push(
        setTimeout(() => {
          setDisplayChars(TARGET_WORD.split(''))
          setPhase('settled')
        }, 0),
      )
      return () => timers.forEach(clearTimeout)
    }

    // Phase 1 -> 2 -> 3: hold "?" backdrop & PORTFOLIO, morph into DEEPAK SINGH, then pixel-assemble portrait
    timers.push(
      setTimeout(() => {
        setPhase('morph')
        setDisplayChars(START_WORD.split(''))

        let step = 0
        const totalSteps = 22
        scrambleInterval = setInterval(() => {
          step += 1
          const lockedCount = Math.floor((step / totalSteps) * TARGET_WORD.length)
          setDisplayChars(
            TARGET_WORD.split('').map((targetChar, idx) => {
              if (idx < lockedCount) return targetChar
              if (step < 5 && idx < START_WORD.trimEnd().length) {
                return START_WORD[idx]
              }
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            }),
          )

          if (step >= totalSteps) {
            if (scrambleInterval) clearInterval(scrambleInterval)
            setDisplayChars(TARGET_WORD.split(''))
            setPhase('assemble')
          }
        }, 72)
      }, 950),
    )

    return () => {
      timers.forEach(clearTimeout)
      if (scrambleInterval) clearInterval(scrambleInterval)
    }
  }, [replayKey])

  const showQuestionMark = phase === 'dot' || phase === 'morph'
  const showPixels = phase === 'assemble'
  const isSettled = phase === 'settled'

  const portraitStageContent = (
    <>
      {/* Mystery "?" Placeholder during Intro Animation -> Pixel-By-Pixel Portrait Assembly */}
      <AnimatePresence>
        {showQuestionMark && (
          <motion.div
            key="intro-question-mark"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
          >
            <div
              className={`relative flex items-center justify-center ${
                isLight ? '' : '-mt-14 sm:-mt-20'
              }`}
            >
              <div
                className={`rounded-full border border-white/[0.08] bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(255,59,29,0.04)_42%,transparent_72%)] flex items-center justify-center ${
                  isLight ? 'h-48 w-48 sm:h-64 sm:w-64' : 'h-[260px] w-[260px] sm:h-[400px] sm:w-[400px]'
                }`}
              >
                <svg
                  viewBox="0 0 200 260"
                  className={`text-white/25 drop-shadow-[0_0_40px_rgba(255,255,255,0.16)] ${
                    isLight ? 'h-28 w-24 sm:h-36 sm:w-28' : 'h-44 w-36 sm:h-64 sm:w-52'
                  }`}
                  fill="none"
                >
                  <path
                    d="M52 78C52 49 74 30 102 30C132 30 152 50 152 78C152 103 136 116 116 128C101 137 97 146 97 166V178"
                    stroke="currentColor"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />
                  <circle cx="97" cy="220" r="15" fill="currentColor" />
                </svg>
              </div>
              <span className="absolute bottom-5 sm:bottom-8 h-2.5 w-2.5 rounded-full bg-[#ff3b1d]/80 shadow-[0_0_16px_#ff3b1d] animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pixel-by-Pixel Portrait Coalescence Canvas (runs after "?" exits, fades cleanly into sharp photo) */}
      <motion.div
        initial={false}
        animate={{ opacity: showPixels ? 1 : 0 }}
        transition={{ duration: showPixels ? 0.35 : 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div className="relative h-full w-full max-w-[1180px]">
          <PixelAssemblePortrait
            src="/images/deepak_hero.jpg"
            assembling={showPixels}
            triggerKey={replayKey}
            sparkRgb={themeMeta.accentRgb}
            onAssembleComplete={handleAssembleComplete}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
        </div>
      </motion.div>

      {/* Monochrome Rim-Lit Portrait Backdrop (solidifies once pixel coalescence reaches completion) */}
      <motion.div
        initial={false}
        animate={{
          opacity: isSettled ? 0.92 : 0,
          scale: isSettled ? 1 : 1.01,
        }}
        transition={{ duration: isSettled ? 0.95 : 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div className="relative h-full w-full max-w-[1180px]">
          <Image
            src="/images/deepak_hero.jpg"
            alt="Deepak Singh black-shade monochrome portrait"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1180px"
            className="object-cover object-[50%_22%] contrast-[1.2] brightness-[0.8] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
        </div>
      </motion.div>
    </>
  )

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black pt-16"
    >
      {/* Subtle Analog Film Grain Overlay */}
      <div className="film-grain pointer-events-none absolute inset-0 z-10 opacity-35" aria-hidden="true" />

      {/* In Dark Themes, render the portrait / "?" / pixel canvas as a full-bleed studio backdrop */}
      {!isLight && portraitStageContent}

      {/* Center Kinetic Stage */}
      <div
        className={`relative z-20 mx-auto flex w-full max-w-[1320px] flex-1 px-5 sm:px-8 py-12 ${
          isLight
            ? 'flex-col lg:grid lg:grid-cols-12 items-center justify-center gap-10'
            : 'flex-col items-center justify-center py-16'
        }`}
      >
        <div className={isLight ? 'lg:col-span-7 flex flex-col items-start' : 'flex flex-col items-center'}>
          {/* Dropping Dot */}
          <AnimatePresence>
            {phase === 'dot' && (
              <motion.div
                key="intro-dot"
                initial={{ y: -120, opacity: 0, scale: 0.6 }}
                animate={{ y: [0, -18, 0], opacity: 1, scale: [1, 1.15, 1] }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`mb-8 h-4 w-4 rounded-full ${
                  isLight
                    ? 'bg-[#09090b] shadow-[0_0_24px_rgba(9,9,11,0.3)]'
                    : 'bg-white shadow-[0_0_24px_rgba(255,255,255,0.9)]'
                }`}
              />
            )}
          </AnimatePresence>

          {/* Oversized Kinetic Display Wordmark: PORTFOLIO -> DEEPAK SINGH */}
          <div className="relative flex flex-col items-start">
            <motion.div
              initial={false}
              animate={{ opacity: isSettled ? 1 : 0.85, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-2 flex items-center gap-2.5 font-mono text-xs tracking-[0.24em] text-zinc-400 uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-[#ff3b1d]" />
              <span>PORTFOLIO // AI &amp; ML ENGINEER</span>
            </motion.div>

            <h1
              aria-label="Deepak Singh — AI / ML Developer Portfolio"
              className={`font-display font-bold uppercase tracking-[-0.03em] text-white leading-[0.9] select-none tabular-nums ${
                isLight ? 'text-[clamp(2.45rem,6.5vw,5.8rem)]' : 'text-[clamp(2.45rem,9.2vw,8rem)]'
              }`}
            >
              {displayChars.map((ch, idx) => (
                <span
                  key={idx}
                  className={
                    phase === 'morph' && ch !== TARGET_WORD[idx]
                      ? 'inline-block text-[#ff3b1d] transition-colors'
                      : 'inline-block text-white'
                  }
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </h1>

            {/* Subtitle & Primary Actions anchored directly beneath display headline */}
            <motion.div
              initial={false}
              animate={{ opacity: isSettled ? 1 : 0.85, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-5 flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="font-mono text-xs sm:text-sm tracking-[0.16em] text-zinc-300 uppercase">
                AI / ML &amp; IoT Developer <span className="text-[#ff3b1d] mx-1.5">·</span> {experiments.length} Featured Builds
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  data-primary-cta="true"
                  onClick={() => scrollToSection('#projects', -64)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-black hover:bg-[#ff3b1d] hover:text-white transition-colors"
                >
                  <span>EXPLORE {experiments.length} PROJECTS</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:border-[#ff3b1d] hover:text-[#ff3b1d] transition-colors"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* In Light Theme, render the black-shade portrait inside a framed obsidian studio card */}
        {isLight && (
          <div className="w-full max-w-[460px] lg:max-w-none lg:col-span-5">
            <div
              data-keep-dark="true"
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-black/15 bg-black shadow-[0_24px_60px_rgba(9,9,11,0.18)]"
            >
              {portraitStageContent}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Micro Bar: Location + Replay Intro */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1320px] items-center justify-between border-t border-white/10 px-5 sm:px-8 py-4 font-mono text-xs text-zinc-500">
        <span>AHMEDABAD, INDIA · GLS UNIVERSITY</span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            <span>REPLAY INTRO</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('#intro', -64)}
            className="hidden sm:inline-flex items-center gap-1 text-zinc-400 hover:text-[#ff3b1d] transition-colors"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>
      </div>
    </section>
  )
}
