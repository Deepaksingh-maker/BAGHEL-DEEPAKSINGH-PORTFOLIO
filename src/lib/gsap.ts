import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Note: useGSAP is a React hook, NOT a GSAP plugin. Do not register it here.
gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger, useGSAP }

/** Motion helper — respects prefers-reduced-motion. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Easing presets used across the site. */
export const EASE = {
  out: 'power3.out',
  soft: 'power2.out',
  expo: 'expo.out',
  inOut: 'power2.inOut',
} as const

/** Format a percentage as a padded string ("00" → "100"). */
export const pad = (n: number, len = 2): string =>
  String(n).padStart(len, '0')