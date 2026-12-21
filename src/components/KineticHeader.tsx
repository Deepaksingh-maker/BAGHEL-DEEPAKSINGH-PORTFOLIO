'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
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
  const { theme, setTheme } = useTheme()

  const handleNav = (href: string) => {
    setMobileOpen(false)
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

        {/* Theme Switcher Pill Group + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Theme Switcher"
            className="flex items-center gap-1 rounded-full border border-white/15 bg-[#09090b] px-1.5 py-1"
          >
            {PORTFOLIO_THEMES.map((item) => {
              const active = theme === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  aria-pressed={active}
                  title={`${item.label} theme`}
                  aria-label={`Switch to ${item.label} theme`}
                  className={`flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white/15 text-white border border-white/25'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-white/30 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${item.swatch} 55%, ${item.accentHex} 55%)`,
                    }}
                  />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              )
            })}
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
