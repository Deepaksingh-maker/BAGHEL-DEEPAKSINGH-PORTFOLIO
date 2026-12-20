export const BOOT_EVENT = 'dpk:boot'
const BOOT_KEY = 'dpk:booted-v2'

/** Whether the intro has already played in this tab session. */
export const hasBooted = (): boolean => {
  try {
    return sessionStorage.getItem(BOOT_KEY) === '1'
  } catch {
    return false
  }
}

export const markBooted = (): void => {
  try {
    sessionStorage.setItem(BOOT_KEY, '1')
  } catch {
    /* ignore */
  }
}

/** Fires so the Hero (and others) can begin their intro. */
export function fireBoot(): void {
  window.dispatchEvent(new CustomEvent(BOOT_EVENT))
}

/** Subscribe to boot completion. Returns an unsubscribe fn. */
export function onBoot(cb: () => void): () => void {
  window.addEventListener(BOOT_EVENT, cb)
  return () => window.removeEventListener(BOOT_EVENT, cb)
}