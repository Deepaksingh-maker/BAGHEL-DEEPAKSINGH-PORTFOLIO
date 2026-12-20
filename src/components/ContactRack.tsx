'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'

export function ContactRack() {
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

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)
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
    <section
      id="contact"
      className="relative w-full surface-graphite text-[#f1f4f8] border-b border-[#303744] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-7">
        <div className="border-b border-[#2e3543] pb-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            DIRECT CONTACT &amp; LINKS
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#aeb7c5] font-sans">
            Reach out for AI/ML internships, developer roles, or project collaboration.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4 font-mono text-xs">
            <div className="rounded-xl machined-well p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#2b313e] pb-2.5">
                <span className="font-bold text-[#cbd5e1] tracking-wider">OPERATOR CHANNELS</span>
                <span className="text-[#10b981] font-semibold">OPEN TO ROLES</span>
              </div>
              <div className="text-xs text-[#aeb7c5] space-y-1">
                <div>LOCATION: <span className="text-white font-semibold">{siteConfig.location}</span></div>
                <div>EDUCATION: <span className="text-white font-semibold">{siteConfig.education.institution}</span></div>
                <div>FOCUS: <span className="text-white font-semibold">AI / ML / Data Science / Web</span></div>
              </div>
            </div>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-lg machined-well p-4 text-white hover:border-[#f85808] transition-colors"
            >
              <div>
                <span className="block font-bold">GITHUB</span>
                <span className="text-[11px] text-[#94a3b8]">github.com/Deepaksingh-maker</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#f85808]" />
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-lg machined-well p-4 text-white hover:border-[#0957f1] transition-colors"
            >
              <div>
                <span className="block font-bold">LINKEDIN</span>
                <span className="text-[11px] text-[#94a3b8]">linkedin.com/in/dipak-singh</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" />
            </a>

            <div className="flex items-center justify-between rounded-lg machined-well p-4 gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 text-[#f85808] shrink-0" />
                <span className="truncate text-white font-semibold">{siteConfig.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded bg-[#f85808] hover:bg-[#ff691f] px-3 py-1.5 font-bold text-[#14171c] shrink-0 transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7 rounded-xl machined-well p-6 sm:p-7 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#2b313e] pb-3 mb-5">
              <span className="font-bold text-white tracking-wider uppercase">SEND MESSAGE</span>
              <span className="text-[#8e97a8] text-[10px]">OPENS MAIL CLIENT</span>
            </div>

            {submitted ? (
              <div className="rounded-lg border border-[#10b981]/50 bg-[#064e3b]/30 p-6 text-center space-y-2">
                <Check className="h-6 w-6 text-[#34d399] mx-auto" />
                <p className="text-sm font-bold text-white">MESSAGE READY TO SEND</p>
                <p className="text-xs text-[#cbd5e1]">
                  Your default email application was opened with the message details.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[#aeb7c5] text-[11px] mb-1.5">
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or team name"
                      className="w-full rounded-md border border-[#374050] bg-[#10141c] px-3.5 py-2.5 text-white placeholder-[#6b7485] focus:border-[#f85808] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[#aeb7c5] text-[11px] mb-1.5">
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-md border border-[#374050] bg-[#10141c] px-3.5 py-2.5 text-white placeholder-[#6b7485] focus:border-[#f85808] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[#aeb7c5] text-[11px] mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role details, project collaboration, or technical questions..."
                    className="w-full rounded-md border border-[#374050] bg-[#10141c] px-3.5 py-2.5 text-white placeholder-[#6b7485] focus:border-[#f85808] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#f85808] hover:bg-[#ff691f] py-3 font-bold tracking-wider text-[#14171c] transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>TRANSMIT MESSAGE</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
