'use client'

import { Cpu, ArrowUp, Mail } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { scrollToSection } from '@/lib/scroll'

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
    </svg>
  )
}

export function Footer() {
  const scrollToTop = () => {
    scrollToSection('#home', 0)
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#050b18]/90 py-12 text-slate-400">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 font-display text-sm font-black text-white tracking-widest">
              <Cpu className="h-4 w-4 text-cyan-400" />
              <span>DEEPAK.AI LAB</span>
            </div>
            <div className="mt-1 font-mono text-[11px] text-cyan-400 tracking-wider">
              INTELLIGENCE • DATA • MACHINE LEARNING
            </div>
            <p className="mt-2 text-xs text-slate-400 font-sans max-w-sm">
              Spatial Glass AI Research Laboratory & Mission Control Interface
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl spatial-pill-idle p-2.5 text-slate-300 hover:text-white transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="h-4 w-4" />
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl spatial-pill-idle p-2.5 text-slate-300 hover:text-white transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-xl spatial-pill-idle p-2.5 text-slate-300 hover:text-white transition-all"
              aria-label="Send Email"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
            </a>

            <button
              onClick={scrollToTop}
              className="ml-2 flex items-center gap-1.5 rounded-xl spatial-pill-active px-3 py-2 text-xs font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-[11px] text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            © {new Date().getFullYear()} Deepak Singh. All systems operational.
          </div>
          <div className="text-slate-400">
            SYSTEM_ID: <span className="text-cyan-400">DS-AI-001/0</span> | STATUS: <span className="text-emerald-400">ONLINE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}