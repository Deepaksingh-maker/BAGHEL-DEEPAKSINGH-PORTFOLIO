'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Power, ArrowUpRight, Mail } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { scrollToSection } from '@/lib/scroll'

const navLinks = [
  { id: 'home', label: 'Patchbay', href: '#home' },
  { id: 'projects-index', label: 'All 11 Apps', href: '#projects-index' },
  { id: 'tech-matrix', label: 'Stack', href: '#tech-matrix' },
  { id: 'training', label: 'GLS University', href: '#training' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export function PatchbayHeader() {
  const [activeId, setActiveId] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id)
        if (el && el.offsetTop <= y) {
          setActiveId(navLinks[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string, id: string) => {
    setActiveId(id)
    setMobileOpen(false)
    scrollToSection(href, -76)
  }

  return (
    <header className="relative z-40 w-full surface-aluminum border-b border-[#b0b7c2] shadow-[0_2px_10px_rgba(17,24,39,0.08)]">
      {/* Millimeter ruler tick strip along top edge */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-[10px] ruler-ticks opacity-80" aria-hidden="true" />

      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-7">
        {/* Brand Wordmark */}
        <button
          onClick={() => handleNav('#home', 'home')}
          className="flex items-center gap-2.5 text-left group"
          aria-label="DEEPAK.AI Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c6cbd4] bg-[#eef1f4] shadow-inner">
            <Power className="h-4 w-4 text-[#f85808] transition-transform duration-200 group-hover:scale-110" />
          </span>
          <span className="font-display text-[24px] sm:text-[26px] font-bold tracking-[0.04em] text-[#14171c] leading-none">
            DEEPAK.AI
          </span>
        </button>

        {/* Desktop Inline Navigation with Indicator Dots */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.href, link.id)}
                className={`inline-flex items-center gap-2 font-sans text-[13px] font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#14171c] font-semibold' : 'text-[#434a56] hover:text-[#14171c]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full border transition-colors ${
                    isActive
                      ? 'bg-[#0957f1] border-[#063bb0] shadow-[0_0_6px_rgba(9,87,241,0.55)]'
                      : 'bg-[#b3bac5] border-[#8b93a1]'
                  }`}
                />
                <span>{link.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Right Utility Buttons */}
        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex relative items-center gap-1.5 rounded-md px-3.5 py-2 machined-button font-mono text-[12px] font-semibold text-[#14171c]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#4b5563]" />
          </a>

          <button
            onClick={() => handleNav('#contact', 'contact')}
            className="hidden sm:inline-flex relative items-center gap-1.5 rounded-md px-3.5 py-2 machined-button font-mono text-[12px] font-semibold text-[#14171c]"
          >
            <Mail className="h-3.5 w-3.5 text-[#f85808]" />
            <span>Contact</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-md machined-button text-[#14171c]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#b6bcc6] bg-[#e5e8eb] px-5 py-4 space-y-2">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.href, link.id)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 font-mono text-xs font-semibold ${
                  isActive
                    ? 'bg-[#1d2129] text-[#f1f4f8]'
                    : 'text-[#14171c] hover:bg-[#d7dbe2]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? 'bg-[#f85808]' : 'bg-[#9aa2b0]'
                  }`}
                />
              </button>
            )
          })}
          <div className="pt-2 flex gap-2">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center rounded-md machined-button py-2 font-mono text-xs font-semibold text-[#14171c]"
            >
              GitHub ↗
            </a>
            <button
              onClick={() => handleNav('#contact', 'contact')}
              className="flex-1 rounded-md bg-[#f85808] py-2 font-mono text-xs font-bold text-[#14171c]"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
