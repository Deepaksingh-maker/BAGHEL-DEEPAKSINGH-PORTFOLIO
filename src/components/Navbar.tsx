'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Terminal } from 'lucide-react'
import { scrollToSection } from '@/lib/scroll'

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'LAB', href: '#mission' },
  { label: 'PROJECTS', href: '#experiments' },
  { label: 'SKILLS', href: '#tech-matrix' },
  { label: 'ABOUT', href: '#operator' },
  { label: 'CONTACT', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = ['home', 'mission', 'experiments', 'tech-matrix', 'operator', 'contact']
      const scrollPosition = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    scrollToSection(href, -72)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 xl:hidden ${
        scrolled
          ? 'bg-[#030712]/85 backdrop-blur-2xl border-b border-white/10 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <button
          onClick={() => handleNavClick('#home')}
          className="group flex items-center gap-2.5 font-mono text-sm tracking-widest text-slate-200"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-display font-black shadow-[0_0_12px_rgba(0,240,255,0.3)]">
            <span>DS</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-white tracking-wide">DEEPAK.AI</span>
            <span className="text-[9px] text-cyan-400 font-mono tracking-tighter">AI LAB</span>
          </div>
        </button>

        {/* Medium Screen Nav with sliding indicator */}
        <nav className="hidden md:flex items-center gap-1 rounded-full spatial-glass px-3 py-1.5 border border-white/15">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1)
            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-3.5 py-1 text-xs font-semibold tracking-wider rounded-full transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full spatial-pill-active"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-full spatial-glass px-3 py-1 font-mono text-[10px] text-emerald-400 border border-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>ONLINE</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl spatial-glass border border-white/20 text-slate-200 md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-cyan-400" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/15 bg-[#030712]/95 px-6 py-5 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-3 font-sans text-sm">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1)
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`flex items-center justify-between py-2 text-left tracking-wider transition-colors ${
                      isActive ? 'text-cyan-400 font-bold' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <Terminal className="h-4 w-4 text-cyan-400" />}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
