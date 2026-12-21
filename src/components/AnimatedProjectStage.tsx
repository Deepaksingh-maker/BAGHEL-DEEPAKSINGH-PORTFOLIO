'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

interface AnimatedProjectStageProps {
  projectId: string
  image: string
  title: string
  type: string
  hostTag: string
}

const EASE_SMOOTH = [0.45, 0.05, 0.55, 0.95] as const

export function AnimatedProjectStage({
  projectId,
  image,
  title,
  type,
  hostTag,
}: AnimatedProjectStageProps) {
  const reduced = useReducedMotion()

  // Per-project gentle ambient camera/subject transform
  const getImageAnimation = () => {
    if (reduced) return undefined
    switch (projectId) {
      case 'exp-001': // Solar Power: slow warm breeze pan & irradiance scale
        return { scale: [1.06, 1.11, 1.06], x: [-6, 8, -6], y: [3, -4, 3] }
      case 'exp-002': // Flight Price Predictor: keep static (no motion animation)
        return undefined
      case 'exp-003': // Face Mask: subtle surveillance camera focus breathing
        return { scale: [1.05, 1.09, 1.05], y: [2, -3, 2] }
      case 'exp-004': // CrimeX: tactical drone patrol drift
        return { scale: [1.06, 1.11, 1.06], x: [8, -8, 8], y: [-5, 5, -5] }
      case 'exp-005': // Learning Pandas: isometric workbench float
        return { scale: [1.05, 1.08, 1.05], y: [-6, 6, -6] }
      case 'exp-006': // Trip Planner: orbital globe glide
        return { scale: [1.05, 1.1, 1.05], rotate: [-0.7, 0.7, -0.7] }
      case 'exp-007': // Smart Career Assistant: left-to-right pathway flow
        return { scale: [1.06, 1.09, 1.06], x: [-10, 10, -10] }
      case 'exp-008': // MNIST Fashion: CNN pipeline pulse pan
        return { scale: [1.05, 1.09, 1.05], x: [-8, 8, -8] }
      case 'exp-009': // Face Attendance: subtle scanner autofocus lock
        return { scale: [1.05, 1.09, 1.05], y: [4, -4, 4] }
      case 'exp-010': // E-Library: slow forward corridor dolly
        return { scale: [1.04, 1.12, 1.04] }
      case 'exp-011': // Gujarat Weekend Planner: map pan across state
        return { scale: [1.06, 1.1, 1.06], x: [-7, 7, -7], y: [-4, 4, -4] }
      case 'exp-012': // AAMRS CubeSat: orbital satellite zero-g float
        return { scale: [1.05, 1.09, 1.05], y: [-5, 5, -5], rotate: [-0.8, 0.8, -0.8] }
      case 'exp-013': // Blind Spot Detection: slight road-radar perspective pan
        return { scale: [1.05, 1.09, 1.05], x: [-5, 5, -5] }
      default:
        return { scale: [1.05, 1.09, 1.05] }
    }
  }

  const getTransitionDuration = () => {
    switch (projectId) {
      case 'exp-003':
      case 'exp-009':
        return 5.5
      case 'exp-010':
        return 9
      default:
        return 7.5
    }
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
      {/* Continuously Animated Image Layer */}
      <motion.div
        animate={getImageAnimation()}
        transition={{
          duration: getTransitionDuration(),
          repeat: Infinity,
          ease: EASE_SMOOTH,
        }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 620px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </motion.div>

      {/* Project-Specific Living Motion HUD Overlays */}
      {!reduced && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {projectId === 'exp-001' && (
            <>
              {/* Solar irradiance sweep across array + shimmering sunbeam */}
              <motion.div
                animate={{ opacity: [0.15, 0.45, 0.15], scale: [0.92, 1.12, 0.92] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-12 right-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,210,120,0.45)_0%,rgba(255,59,29,0.16)_45%,transparent_72%)]"
              />
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              />
            </>
          )}

          {projectId === 'exp-003' && (
            /* Computer Vision facial tracking reticle + live scan line */
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.97, 1.03, 0.97], x: [-4, 4, -4] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-32 w-28 sm:h-36 sm:w-32 border border-[#ff3b1d]/70"
              >
                <span className="absolute -top-0.5 -left-0.5 h-3 w-3 border-t-2 border-l-2 border-white" />
                <span className="absolute -top-0.5 -right-0.5 h-3 w-3 border-t-2 border-r-2 border-white" />
                <span className="absolute -bottom-0.5 -left-0.5 h-3 w-3 border-b-2 border-l-2 border-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 border-b-2 border-r-2 border-white" />
                <motion.div
                  animate={{ y: [0, 118, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#ff3b1d] to-transparent shadow-[0_0_12px_#ff3b1d]"
                />
              </motion.div>
            </div>
          )}

          {projectId === 'exp-004' && (
            /* CrimeX spatial hotspot radar rings & sweeping beam */
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.4, 1.65], opacity: [0.75, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                className="h-28 w-28 rounded-full border border-[#ff3b1d]"
              />
              <motion.div
                animate={{ scale: [0.4, 1.65], opacity: [0.65, 0] }}
                transition={{ duration: 2.8, delay: 1.4, repeat: Infinity, ease: 'easeOut' }}
                className="absolute h-28 w-28 rounded-full border border-white/60"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute h-44 w-44 rounded-full bg-[conic-gradient(from_0deg,rgba(255,59,29,0.28)_0deg,transparent_65deg)]"
              />
            </div>
          )}

          {projectId === 'exp-005' && (
            /* Learning Pandas DataFrame laser scan beam */
            <motion.div
              animate={{ y: ['-15%', '115%'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-white/20 to-transparent border-b border-[#ff3b1d]/70"
            />
          )}

          {projectId === 'exp-006' && (
            /* Trip Planner orbiting globe waypoints */
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="relative h-36 w-36 sm:h-44 sm:w-44 rounded-full border border-dashed border-white/30"
              >
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#ff3b1d] shadow-[0_0_14px_#ff3b1d]" />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-white" />
              </motion.div>
            </div>
          )}

          {projectId === 'exp-007' && (
            /* Smart Career Assistant flowing matching pulses left -> right */
            <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
              <motion.circle
                r="3.5"
                fill="#ff3b1d"
                animate={{ cx: [70, 200, 330], cy: [125, 86, 118], opacity: [0, 1, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                r="3"
                fill="#ffffff"
                animate={{ cx: [70, 210, 330], cy: [125, 162, 132], opacity: [0, 1, 0] }}
                transition={{ duration: 2.6, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>
          )}

          {projectId === 'exp-008' && (
            /* MNIST Fashion horizontal neural forward-pass sweep */
            <motion.div
              animate={{ x: ['-20%', '120%'] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#ff3b1d]/25 to-transparent border-r border-white/40"
            />
          )}

          {projectId === 'exp-009' && (
            /* Face Attendance vertical biometric scan line */
            <motion.div
              animate={{ y: ['10%', '88%', '10%'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-12 h-0.5 bg-gradient-to-r from-transparent via-[#ff3b1d] to-transparent shadow-[0_0_16px_#ff3b1d]"
            />
          )}

          {projectId === 'exp-010' && (
            /* E-Library catalog aisle pulse rings */
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.75, 1.35], opacity: [0.6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
                className="h-24 w-36 rounded-xl border border-white/50"
              />
            </div>
          )}

          {projectId === 'exp-011' && (
            /* Gujarat Weekend Planner pulsing coastal & heritage destination pins */
            <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
              <motion.circle
                cx="188"
                cy="112"
                r="5"
                stroke="#ff3b1d"
                strokeWidth="2"
                animate={{ r: [4, 16], opacity: [0.9, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="132"
                cy="148"
                r="5"
                stroke="#ffffff"
                strokeWidth="1.5"
                animate={{ r: [4, 14], opacity: [0.85, 0] }}
                transition={{ duration: 2.4, delay: 0.9, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="236"
                cy="144"
                r="5"
                stroke="#ff3b1d"
                strokeWidth="1.5"
                animate={{ r: [4, 14], opacity: [0.85, 0] }}
                transition={{ duration: 2.4, delay: 1.6, repeat: Infinity, ease: 'easeOut' }}
              />
            </svg>
          )}

          {projectId === 'exp-012' && (
            /* AAMRS CubeSat LoRa RF transmission arc & orbital telemetry ring */
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.55, 1.35], opacity: [0.7, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                className="h-28 w-28 rounded-full border border-[#ff3b1d]"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute h-44 w-44 rounded-full border border-dashed border-white/25"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-[#ff3b1d] shadow-[0_0_12px_#ff3b1d]" />
              </motion.div>
            </div>
          )}

          {projectId === 'exp-013' && (
            /* Blind Spot Detection Left/Rear/Right HC-SR04 ultrasonic sonar wave arcs */
            <svg viewBox="0 0 400 250" className="h-full w-full" fill="none">
              <motion.circle
                cx="105"
                cy="125"
                r="8"
                stroke="#ff3b1d"
                strokeWidth="1.8"
                animate={{ r: [8, 38], opacity: [0.85, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="200"
                cy="170"
                r="8"
                stroke="#ffffff"
                strokeWidth="1.8"
                animate={{ r: [8, 42], opacity: [0.8, 0] }}
                transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="295"
                cy="125"
                r="8"
                stroke="#ff3b1d"
                strokeWidth="1.8"
                animate={{ r: [8, 38], opacity: [0.85, 0] }}
                transition={{ duration: 2.2, delay: 1.4, repeat: Infinity, ease: 'easeOut' }}
              />
            </svg>
          )}
        </div>
      )}

      {/* Ambient Bottom Gradient + Type / Host Footer Pills */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-xs pointer-events-none">
        <span
          data-keep-dark="true"
          className="rounded-full bg-black/75 border border-white/15 px-3 py-1 text-zinc-200 backdrop-blur-sm"
        >
          {type}
        </span>
        <span className="rounded-full bg-black/65 px-2.5 py-0.5 text-[#ff3b1d] font-bold backdrop-blur-sm">
          {hostTag}
        </span>
      </div>
    </div>
  )
}
