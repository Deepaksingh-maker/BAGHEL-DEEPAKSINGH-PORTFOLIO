'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Menu, Moon, Sun, X } from 'lucide-react'
import { scrollToSection } from '@/lib/scroll'
import { PORTFOLIO_THEMES, useTheme } from '@/lib/theme'

const navItems = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#intro' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'PLAY', href: '#play' },
  { label: 'CONTACT', href: '#contact', accent: true },
]

export function KineticHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    if (!themeOpen) return

    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeOpen(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeOpen(false)
    }

    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleEsc)
    }
  }, [themeOpen])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    setThemeOpen(false)
    scrollToSection(href, -64)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.08] bg-black/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 gap-4">
        <button
          onClick={() => handleNav('#home')}
          className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] text-white uppercase hover:text-[#ff3b1d] transition-colors shrink-0"
        >
          DEEPAK SINGH
        </button>

        {/* Desktop Minimal Monochrome Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.href)}
              className={`font-mono text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                item.accent
                  ? 'text-[#ff3b1d] hover:text-[#ff644c]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Single Moon Theme Icon + Dropdown Menu + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={themeOpen}
              aria-label="Choose theme"
              title="Change Theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#ff3b1d] hover:text-[#ff3b1d] transition-colors"
            >
              {theme === 'light' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {themeOpen && (
              <div
                role="menu"
                aria-label="Theme Options"
                className="absolute right-0 mt-2 w-44 rounded-xl border border-white/15 bg-[#09090b] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
              >
                <div className="px-2.5 py-1.5 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                  Select Theme
                </div>
                {PORTFOLIO_THEMES.map((item) => {
                  const active = theme === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => {
                        setTheme(item.id)
                        setThemeOpen(false)
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 font-mono text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-white/15 text-white'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/30 shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${item.swatch} 55%, ${item.accentHex} 55%)`,
                          }}
                        />
                        <span>{item.label}</span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 text-[#ff3b1d]" />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-black/95 px-6 py-5 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.href)}
              className={`block w-full text-left py-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
                item.accent ? 'text-[#ff3b1d]' : 'text-zinc-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
