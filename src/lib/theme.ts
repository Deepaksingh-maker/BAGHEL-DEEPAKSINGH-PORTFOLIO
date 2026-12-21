'use client'

import { createContext, useContext } from 'react'

export type PortfolioTheme = 'obsidian' | 'light' | 'emerald' | 'cobalt'

export interface ThemeMeta {
  id: PortfolioTheme
  label: string
  swatch: string
  ground: string
  dotColor: string
  accentHex: string
  accentRgb: string
}

export const PORTFOLIO_THEMES: ThemeMeta[] = [
  {
    id: 'obsidian',
    label: 'Obsidian',
    swatch: '#000000',
    ground: '#000000',
    dotColor: '#ffffff',
    accentHex: '#ff3b1d',
    accentRgb: '255, 59, 29',
  },
  {
    id: 'light',
    label: 'Light',
    swatch: '#f4f4f1',
    ground: '#f4f4f1',
    dotColor: '#111115',
    accentHex: '#e02e12',
    accentRgb: '224, 46, 18',
  },
  {
    id: 'emerald',
    label: 'Phosphor',
    swatch: '#061a11',
    ground: '#030906',
    dotColor: '#ecfdf5',
    accentHex: '#10b981',
    accentRgb: '16, 185, 129',
  },
  {
    id: 'cobalt',
    label: 'Cobalt',
    swatch: '#07142b',
    ground: '#030712',
    dotColor: '#f8fafc',
    accentHex: '#3b82f6',
    accentRgb: '59, 130, 246',
  },
]

export interface ThemeContextValue {
  theme: PortfolioTheme
  themeMeta: ThemeMeta
  setTheme: (next: PortfolioTheme) => void
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'obsidian',
  themeMeta: PORTFOLIO_THEMES[0],
  setTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}
