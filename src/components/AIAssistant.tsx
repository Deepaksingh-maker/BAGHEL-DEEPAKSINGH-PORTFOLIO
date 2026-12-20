'use client'

import { useState, useRef, useEffect } from 'react'
import {
  Bot,
  Terminal,
  Trash2,
  CornerDownLeft,
  ChevronRight,
} from 'lucide-react'
import {
  assistantCommands,
  initialAssistantGreeting,
} from '../data/assistant'

interface Message {
  id: string
  sender: 'user' | 'assistant'
  lines: string[]
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'assistant',
      lines: initialAssistantGreeting,
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim()
    if (!trimmed) return

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      lines: [`> ${trimmed}`],
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const lower = trimmed.toLowerCase()
      let resLines: string[] = []

      if (lower === '/clear') {
        setMessages([
          {
            id: `init-${Date.now()}`,
            sender: 'assistant',
            lines: [
              'Assistant console reset.',
              'Click a suggested command or enter an inquiry.',
            ],
          },
        ])
        setIsTyping(false)
        return
      }

      if (assistantCommands[lower]) {
        resLines = assistantCommands[lower].response
      } else if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack')) {
        resLines = assistantCommands['/skills'].response
      } else if (lower.includes('project') || lower.includes('exp') || lower.includes('work')) {
        resLines = assistantCommands['/projects'].response
      } else if (lower.includes('about') || lower.includes('who') || lower.includes('deepak')) {
        resLines = assistantCommands['/about'].response
      } else if (lower.includes('edu') || lower.includes('college') || lower.includes('degree')) {
        resLines = assistantCommands['/education'].response
      } else if (lower.includes('contact') || lower.includes('email') || lower.includes('reach')) {
        resLines = assistantCommands['/contact'].response
      } else {
        resLines = [
          `Command unrecognized: "${trimmed}".`,
          'Available commands: /skills, /projects, /about, /education, /contact, /clear',
        ]
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          lines: resLines,
        },
      ])
      setIsTyping(false)
    }, 400)
  }

  const promptChips = ['/skills', '/projects', '/about', '/education', '/contact']

  return (
    <section id="assistant" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <Bot className="h-3.5 w-3.5" />
            <span>AI AGENT // REAL-TIME INTERACTION</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            DEEPAK AI ASSISTANT
          </h2>
          <p className="mt-2 text-sm text-slate-400 font-sans">
            Direct interface to query project specifications, technical focus, and credentials
          </p>
        </div>

        {/* Terminal Container */}
        <div className="spatial-glass mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
              </div>

              <div className="h-4 w-px bg-white/15" />

              <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span className="font-semibold tracking-wider">DEEPAK_AI // ASSISTANT</span>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-300 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00f0ff]" />
              <span>ONLINE</span>
            </div>
          </div>

          {/* Quick Predefined Commands Chips */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-white/[0.02] px-6 py-3">
            <span className="font-mono text-[11px] font-semibold text-slate-400">COMMANDS:</span>
            {promptChips.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="rounded-xl spatial-pill-idle px-3 py-1 font-mono text-xs font-semibold text-cyan-300 hover:text-white transition-all active:scale-95"
              >
                {cmd}
              </button>
            ))}
            <button
              onClick={() => handleCommand('/clear')}
              className="ml-auto inline-flex items-center gap-1 rounded-xl spatial-pill-idle px-2.5 py-1 font-mono text-xs text-slate-400 hover:text-rose-400 transition-colors"
            >
              <Trash2 className="h-3 w-3" />
              <span>CLEAR</span>
            </button>
          </div>

          {/* Chat History */}
          <div className="h-[340px] overflow-y-auto p-6 font-mono text-xs sm:text-sm space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 transition-all ${
                    msg.sender === 'user'
                      ? 'spatial-pill-active text-white shadow-[0_4px_20px_rgba(37,99,235,0.4)]'
                      : 'spatial-glass-light border-white/15 text-slate-100 shadow-md'
                  }`}
                >
                  {msg.lines.map((line, idx) => (
                    <p key={idx} className="leading-relaxed whitespace-pre-wrap">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs py-2">
                <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-bounce" />
                <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                <span className="text-slate-400 text-[11px] ml-1">Processing inquiry...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Field */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleCommand(input)
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-center pl-3 text-cyan-400">
              <ChevronRight className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Deepak's Assistant (e.g. /skills, /projects, /about)..."
              className="flex-1 bg-transparent py-2 px-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none font-mono"
            />
            <button
              type="submit"
              aria-label="Send Query"
              className="rounded-xl spatial-pill-active p-2 text-white hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]"
            >
              <CornerDownLeft className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
