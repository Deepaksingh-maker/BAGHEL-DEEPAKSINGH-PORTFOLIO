'use client'

import { ArrowUp, Mail, Power } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { scrollToSection } from '@/lib/scroll'

export function PatchbayFooter() {
  return (
    <footer className="w-full surface-aluminum text-[#14171c] py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-7">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#b6bcc6] pb-6">
          <div className="flex items-center gap-2.5">
            <Power className="h-4 w-4 text-[#f85808]" />
            <span className="font-display text-base font-bold tracking-wider">DEEPAK.AI</span>
            <span className="font-mono text-xs text-[#4b5563]">· MODULAR COMPUTE PATCHBAY</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-md machined-button px-3 py-1.5 font-mono text-xs font-semibold text-[#14171c]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-md machined-button px-3 py-1.5 font-mono text-xs font-semibold text-[#14171c]"
            >
              <Mail className="h-3.5 w-3.5 text-[#f85808]" />
              <span>Email</span>
            </a>
            <button
              onClick={() => scrollToSection('#home', 0)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1d2129] px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#11141a] transition-colors"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[#434a56]">
          <span>© {new Date().getFullYear()} {siteConfig.name} · GLS University, Ahmedabad</span>
          <span>11 LIVE DEPLOYMENTS · GITHUB.COM/DEEPAKSINGH-MAKER</span>
        </div>
      </div>
    </footer>
  )
}
