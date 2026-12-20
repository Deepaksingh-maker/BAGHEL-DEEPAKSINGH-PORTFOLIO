import { useEffect, useState } from 'react'

/** True once the media query matches; SSR-safe. */
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])

  return matches
}

/** Coarse = touch devices (phones / tablets). Custom cursor is disabled here. */
export const useIsCoarse = (): boolean => useMediaQuery('(pointer: coarse)')

export const useIsMobile = (): boolean => useMediaQuery('(max-width: 767px)')

export const useIsTablet = (): boolean => useMediaQuery('(max-width: 1023px)')

export const usePrefersReducedMotion = (): boolean =>
  useMediaQuery('(prefers-reduced-motion: reduce)')

/** Returns true only after JS hydrates on the client. */
export const useMounted = (): boolean => {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}