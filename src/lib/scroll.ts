import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

let lenis: Lenis | null = null

/** Creates (once) and returns the shared Lenis instance wired to GSAP. */
export function getLenis(): Lenis | null {
  if (lenis) return lenis
  if (prefersReducedMotion()) return null
  if (typeof window === 'undefined') return null

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)
  return lenis
}

/** Smooth-scroll to a target (selector ref + optional offset for the fixed nav). */
export function scrollToSection(target: string, offset = -80): void {
  const l = getLenis()
  if (l) {
    l.scrollTo(target, { offset, duration: 1.4 })
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/** Pause / resume shared smooth scrolling (used by the loader + modals). */
export function lockScroll(locked: boolean): void {
  const l = getLenis()
  if (!l) return
  if (locked) l.stop()
  else l.start()
}

export function useLenis(): void {
  useEffect(() => {
    getLenis()
    return () => {
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

/** Simple hook to observe a list of section ids and report the active one. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [ids.join(',')]) // eslint-disable-line react-hooks/exhaustive-deps

  return active
}