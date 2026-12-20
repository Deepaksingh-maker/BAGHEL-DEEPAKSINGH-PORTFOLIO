'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { scrollToSection } from '@/lib/scroll'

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

  const handleNav = (href: string) => {
    setMobileOpen(false)
    scrollToSection(href, -64)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.08] bg-black/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <button
          onClick={() => handleNav('#home')}
          className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] text-white uppercase hover:text-[#ff3b1d] transition-colors"
        >
          DEEPAK SINGH
        </button>

        {/* Desktop Minimal Monochrome Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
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

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/95 px-6 py-5 space-y-2">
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
