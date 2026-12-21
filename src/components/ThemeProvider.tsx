'use client'

import { useEffect, useState, useCallback, type ReactNode } from 'react'
import { PORTFOLIO_THEMES, ThemeContext, type PortfolioTheme } from '@/lib/theme'

const STORAGE_KEY = 'deepak-portfolio-theme'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<PortfolioTheme>('obsidian')

  const applyTheme = useCallback((next: PortfolioTheme) => {
    document.documentElement.dataset.theme = next
    document.documentElement.style.colorScheme = next === 'light' ? 'light' : 'dark'
    if (next === 'light') {
      document.documentElement.classList.remove('dark')
    } else {
      document.documentElement.classList.add('dark')
    }
  }, [])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as PortfolioTheme | null
      if (saved && PORTFOLIO_THEMES.some((t) => t.id === saved)) {
        applyTheme(saved)
        setTimeout(() => setThemeState(saved), 0)
      } else {
        applyTheme('obsidian')
      }
    } catch {
      applyTheme('obsidian')
    }
  }, [applyTheme])

  const setTheme = useCallback(
    (next: PortfolioTheme) => {
      setThemeState(next)
      applyTheme(next)
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage errors in private browsing
      }
    },
    [applyTheme],
  )

  const themeMeta =
    PORTFOLIO_THEMES.find((t) => t.id === theme) || PORTFOLIO_THEMES[0]

  return (
    <ThemeContext.Provider value={{ theme, themeMeta, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
