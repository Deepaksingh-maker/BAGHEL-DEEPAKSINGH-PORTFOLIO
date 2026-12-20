'use client'

import { useState } from 'react'
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Radio,
  MessageSquare,
} from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

export function CommunicationTerminal() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) return

    // Validated transmission: open mailto fallback client-side so it truly sends
    const subject = encodeURIComponent(`AI Lab Inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`

    setSubmitted(true)
    setTimeout(() => {
      setName('')
      setEmail('')
      setMessage('')
      setSubmitted(false)
    }, 5000)
  }

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <Radio className="h-3.5 w-3.5" />
            <span>COMMUNICATION LINK // ENCRYPTED</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            COMMUNICATION TERMINAL
          </h2>
          <p className="mt-2 text-sm text-slate-400 font-sans">
            Direct telemetry transmission to Deepak Singh
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Telemetry Specs & Buttons */}
          <div className="space-y-6 lg:col-span-5 font-mono">
            <div className="spatial-glass rounded-3xl p-6 sm:p-7 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-cyan-400 tracking-wider">
                  TELEMETRY STATUS
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                <span className="text-slate-400 text-[10px] block">STATUS:</span>
                <span className="font-bold text-emerald-400">OPEN TO OPPORTUNITIES</span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                <span className="text-slate-400 text-[10px] block mb-1">FOCUS:</span>
                <div className="space-y-0.5 text-cyan-300 font-bold">
                  <div>• AI</div>
                  <div>• MACHINE LEARNING</div>
                  <div>• DATA SCIENCE</div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                <span className="text-slate-400 text-[10px] block">LOCATION:</span>
                <span className="font-bold text-slate-200">AHMEDABAD, INDIA</span>
              </div>
            </div>

            {/* Direct Buttons: GITHUB, LINKEDIN, EMAIL */}
            <div className="space-y-3 text-xs">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="spatial-glass flex items-center justify-between rounded-2xl p-4 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 transition-all"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="h-4 w-4 text-cyan-400" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="spatial-glass flex items-center justify-between rounded-2xl p-4 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 transition-all"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-4 w-4 text-cyan-400" />
              </a>

              <div className="spatial-glass flex items-center justify-between rounded-2xl p-4">
                <div className="flex items-center gap-2 text-slate-200 truncate pr-2">
                  <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span className="truncate">{siteConfig.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1 rounded-xl spatial-pill-active px-3 py-1.5 text-[11px] font-bold text-white transition-all hover:scale-105 active:scale-95"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Terminal Contact Form */}
          <div className="spatial-glass rounded-3xl p-7 sm:p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:col-span-7 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-cyan-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  TRANSMISSION CONSOLE
                </h3>
              </div>
              <span className="text-[10px] text-slate-400">MAILTO PROTOCOL</span>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-6 text-center text-emerald-300 space-y-2">
                <div className="h-8 w-8 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/40">
                  <Check className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="font-bold text-sm">MESSAGE TRANSMITTED</p>
                <p className="text-slate-400 text-[11px]">
                  Mail client opened with your message. Thank you for connecting!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 uppercase tracking-wider">
                    NAME:
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Operator name"
                    className="w-full rounded-lg border border-slate-800 bg-navy-950/80 px-3.5 py-2.5 text-slate-200 placeholder-slate-600 focus:border-cyan-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 uppercase tracking-wider">
                    EMAIL:
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operator@domain.com"
                    className="w-full rounded-lg border border-slate-800 bg-navy-950/80 px-3.5 py-2.5 text-slate-200 placeholder-slate-600 focus:border-cyan-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 uppercase tracking-wider">
                    MESSAGE:
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Project specs, role inquiries, or research collaboration..."
                    className="w-full rounded-lg border border-slate-800 bg-navy-950/80 px-3.5 py-2.5 text-slate-200 placeholder-slate-600 focus:border-cyan-500/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-cyan-500 py-3 font-bold tracking-wider text-navy-950 hover:bg-cyan-400 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>[ TRANSMIT MESSAGE ]</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
