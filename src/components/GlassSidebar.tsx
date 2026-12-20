'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Home,
  User,
  FolderGit2,
  Cpu,
  Briefcase,
  FlaskConical,
  Mail,
  Sparkles,
} from 'lucide-react'
import { scrollToSection } from '@/lib/scroll'

const navItems = [
  { id: 'home', label: 'Home', icon: Home, href: '#home' },
  { id: 'about', label: 'About', icon: User, href: '#operator' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, href: '#experiments' },
  { id: 'skills', label: 'Skills', icon: Cpu, href: '#tech-matrix' },
  { id: 'experience', label: 'Experience', icon: Briefcase, href: '#training' },
  { id: 'lab', label: 'Lab', icon: FlaskConical, href: '#mission' },
  { id: 'contact', label: 'Contact', icon: Mail, href: '#contact' },
]

export function GlassSidebar() {
  const [activeTab, setActiveTab] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['home', 'mission', 'experiments', 'tech-matrix', 'training', 'operator', 'contact']
      const scrollY = window.scrollY + 250

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollY) {
          if (sectionIds[i] === 'mission') setActiveTab('lab')
          else if (sectionIds[i] === 'experiments') setActiveTab('projects')
          else if (sectionIds[i] === 'tech-matrix') setActiveTab('skills')
          else if (sectionIds[i] === 'training') setActiveTab('experience')
          else if (sectionIds[i] === 'operator') setActiveTab('about')
          else if (sectionIds[i] === 'contact') setActiveTab('contact')
          else setActiveTab('home')
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavigate = (href: string, id: string) => {
    setActiveTab(id)
    scrollToSection(href, -40)
  }

  return (
    <aside
      aria-label="Spatial Command Dock"
      className="hidden xl:flex fixed left-6 top-8 bottom-8 z-40 w-64 flex-col justify-between rounded-3xl spatial-glass p-5 border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
    >
      {/* Brand Header */}
      <div className="flex items-center gap-3 pb-5 border-b border-white/10">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-display font-black text-white shadow-[0_0_20px_rgba(0,240,255,0.4)]">
          <span className="text-lg tracking-tighter">DS</span>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-display text-base font-extrabold tracking-wider text-white">
              DEEPAK.AI
            </span>
            <Sparkles className="h-3 w-3 text-cyan-400 animate-pulse" />
          </div>
          <span className="text-[9px] font-mono tracking-widest text-cyan-300/80 font-medium">
            AI • ML • DATA • INNOVATION
          </span>
        </div>
      </div>

      {/* Navigation List with Sliding Spring Pill */}
      <nav className="my-auto flex flex-col gap-1.5 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.href, item.id)}
              className={`group relative flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'text-white font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl spatial-pill-active"
                />
              )}

              <Icon
                className={`relative z-10 h-4 w-4 transition-transform duration-300 group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-cyan-400'
                }`}
              />
              <span className="relative z-10 tracking-wide">{item.label}</span>

              {isActive && (
                <span className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#00f0ff]" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer Status Panel */}
      <div className="pt-4 border-t border-white/10 flex flex-col gap-2 font-mono text-[11px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-semibold tracking-wider">SYSTEM ONLINE</span>
          </div>
          <span className="text-[10px] text-slate-400">v1.0</span>
        </div>
        <div className="text-[10px] text-slate-500 tracking-wider">
          DS-AI-001/0
        </div>
      </div>
    </aside>
  )
}
