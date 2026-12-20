'use client'

import { motion } from 'framer-motion'
import { BrainCircuit, Cpu, Terminal, Binary } from 'lucide-react'
import { experiments } from '@/data/projects'

const metrics = [
  {
    id: 'projects',
    value: String(experiments.length).padStart(2, '0'),
    label: 'DEPLOYED PROJECTS',
    sublabel: 'AI, ML & Web Systems',
    icon: BrainCircuit,
    color: 'text-cyan-400',
    border: 'hover:border-cyan-500/50',
  },
  {
    id: 'technologies',
    value: '11+',
    label: 'TECHNOLOGIES',
    sublabel: 'Active Toolkit Modules',
    icon: Cpu,
    color: 'text-blue-400',
    border: 'hover:border-blue-500/50',
  },
  {
    id: 'language',
    value: 'PYTHON',
    label: 'PRIMARY LANGUAGE',
    sublabel: 'Data Science & ML Core',
    icon: Terminal,
    color: 'text-emerald-400',
    border: 'hover:border-emerald-500/50',
  },
  {
    id: 'focus',
    value: 'AI / ML',
    label: 'CORE FOCUS',
    sublabel: 'Predictive Models & CV',
    icon: Binary,
    color: 'text-indigo-400',
    border: 'hover:border-indigo-500/50',
  },
]

export function AIMetrics() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((card, idx) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="spatial-glass group relative overflow-hidden rounded-3xl p-6 border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-2xl hover:border-cyan-400/50 hover:shadow-[0_20px_45px_rgba(0,240,255,0.15)] transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-2xl bg-white/[0.06] border border-white/10 ${card.color} transition-transform duration-300 group-hover:scale-110`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-500/30">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#00f0ff]" />
                <span>ACTIVE</span>
              </div>
            </div>

            <div className="font-mono text-3xl font-black tracking-tight text-white sm:text-4xl">
              {card.value}
            </div>

            <div className="mt-2 font-mono text-xs font-bold tracking-wider text-slate-200">
              {card.label}
            </div>

            <div className="mt-1 text-xs text-slate-400 font-sans">
              {card.sublabel}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
