'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowUp, ArrowUpRight, Check, Copy, Loader2, Mail, Send } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { scrollToSection } from '@/lib/scroll'

const WEB3FORMS_PUBLIC_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ''

export function EditorialContact() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const trimmedName = name.trim()
  const trimmedEmail = email.trim()
  const trimmedMessage = message.trim()

  const handleCopy = () => {
    navigator.clipboard.writeText(siteConfig.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!trimmedName || !trimmedEmail || !trimmedMessage || status === 'sending') return

    setStatus('sending')
    setFeedback('')

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000)

    try {
      if (WEB3FORMS_PUBLIC_KEY) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: WEB3FORMS_PUBLIC_KEY,
            subject: `Portfolio Inquiry from ${trimmedName}`,
            from_name: trimmedName,
            replyto: trimmedEmail,
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        })

        const data = (await response.json().catch(() => null)) as {
          success?: boolean
          message?: string
        } | null

        if (response.ok && data?.success) {
          setStatus('sent')
          setFeedback(`Delivered to ${siteConfig.email}. I will reply to ${trimmedEmail} soon.`)
          setName('')
          setEmail('')
          setMessage('')
          return
        }

        setStatus('error')
        setFeedback(data?.message || 'Unable to send message right now. Please try again.')
        return
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        delivered?: boolean
        message?: string
      } | null

      if (response.ok && data?.delivered) {
        setStatus('sent')
        setFeedback(`Delivered to ${siteConfig.email}. I will reply to ${trimmedEmail} soon.`)
        setName('')
        setEmail('')
        setMessage('')
        return
      }

      setStatus('error')
      setFeedback(
        data?.message ||
          `Unable to send automatically right now. Please try again shortly.`,
      )
    } catch {
      setStatus('error')
      setFeedback(`Connection timed out. Please try sending again in a moment.`)
    } finally {
      clearTimeout(timeoutId)
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full border-t border-white/10 bg-transparent pt-24 pb-12 sm:pt-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-20 border-b border-white/10">
          {/* Left Bold Editorial CTA */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#ff3b1d] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#ff3b1d] animate-pulse" />
              <span>AVAILABLE FOR AI / ML &amp; FULL-STACK ROLES</span>
            </div>

            <h2 className="mt-5 font-display text-5xl sm:text-6xl xl:text-7xl font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white">
              LET&apos;S BUILD
              <br />
              INTELLIGENT
              <br />
              SYSTEMS.
            </h2>

            <p className="mt-5 max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed">
              Open for AI/ML engineering internships, data science roles, and production software builds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-xs font-bold tracking-wider text-black hover:bg-[#ff3b1d] hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email Me</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#09090b] px-5 py-3 font-mono text-xs font-semibold text-white hover:border-[#ff3b1d] transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#ff3b1d]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
              </button>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-3 font-mono text-xs text-zinc-300 hover:border-white hover:text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Framed Details & Message Box */}
          <div className="lg:col-span-6 rounded-2xl border border-white/15 bg-[#08080a] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-white/10 pb-5 font-mono text-xs">
              <div>
                <span className="text-zinc-500 block text-xs tracking-widest mb-1">EMAIL</span>
                <span className="text-white font-semibold break-all">{siteConfig.email}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-xs tracking-widest mb-1">LOCATION</span>
                <span className="text-white font-semibold">{siteConfig.location}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-xs tracking-widest mb-1">EDUCATION</span>
                <span className="text-zinc-200">{siteConfig.education.degree} · {siteConfig.education.institution}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-xs tracking-widest mb-1">LINKS</span>
                <div className="flex gap-3">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-300 hover:text-[#ff3b1d] transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-300 hover:text-[#ff3b1d] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>

            {status === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-[#ff3b1d]/40 bg-[#ff3b1d]/10 p-7 text-center font-mono text-xs space-y-4"
              >
                <div className="relative mx-auto flex h-12 w-12 items-center justify-center">
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0.9 }}
                    animate={{ scale: 1.75, opacity: 0 }}
                    transition={{ duration: 1.3, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full border border-[#ff3b1d]"
                  />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 }}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#ff3b1d] text-white shadow-[0_0_24px_rgba(255,59,29,0.6)]"
                  >
                    <Check className="h-5 w-5" />
                  </motion.div>
                </div>
                <div className="font-bold tracking-widest text-sm text-white">MESSAGE SENT</div>
                <p className="text-zinc-300 leading-relaxed">{feedback}</p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle')
                    setFeedback('')
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-zinc-200 hover:border-white hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full rounded-lg border border-white/12 bg-black px-3.5 py-2.5 text-white placeholder-zinc-600 focus:border-[#ff3b1d] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Your email"
                    className="w-full rounded-lg border border-white/12 bg-black px-3.5 py-2.5 text-white placeholder-zinc-600 focus:border-[#ff3b1d] focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  aria-label="Message"
                  className="w-full rounded-lg border border-white/12 bg-black px-3.5 py-2.5 text-white placeholder-zinc-600 focus:border-[#ff3b1d] focus:outline-none"
                />

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-[#ff3b1d]/40 bg-[#ff3b1d]/10 p-3.5 text-zinc-200"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-[#ff3b1d] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{feedback}</p>
                    </div>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff3b1d] hover:bg-[#ff5238] disabled:opacity-60 py-3 font-bold tracking-wider text-white transition-colors"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Editorial Footer */}
        <footer className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} {siteConfig.name} · AI / ML Developer</span>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GITHUB.COM/DEEPAKSINGH-MAKER
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('#home', 0)}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-zinc-300 hover:border-[#ff3b1d] hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  )
}
