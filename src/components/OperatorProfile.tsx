'use client'

import { motion } from 'framer-motion'
import { User, Cpu, GraduationCap, Code2, Layers, CheckCircle2 } from 'lucide-react'

export function OperatorProfile() {
  const specs = [
    { label: 'ROLE', value: 'AI / ML Developer', icon: Cpu },
    { label: 'EDUCATION', value: 'BSc Information Technology', icon: GraduationCap },
    {
      label: 'FOCUS',
      value: 'Artificial Intelligence, Machine Learning, Data Science',
      icon: Layers,
    },
    { label: 'PRIMARY LANGUAGE', value: 'Python', icon: Code2 },
  ]

  return (
    <section id="operator" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <User className="h-3.5 w-3.5" />
            <span>OPERATOR CREDENTIALS</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            OPERATOR PROFILE
          </h2>
          <div className="mt-2 h-1 w-16 bg-gradient-to-r from-cyan-400 to-transparent" />
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="spatial-glass rounded-3xl p-7 sm:p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:col-span-7 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-cyan-400 font-semibold tracking-wider">
                DEEPAK SINGH // RESEARCHER DOSSIER
              </span>
              <span className="rounded-full bg-cyan-950/80 border border-cyan-500/30 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                ACTIVE
              </span>
            </div>

            <p className="text-base text-slate-200 leading-relaxed font-sans sm:text-lg">
              I&apos;m <span className="text-white font-semibold">Deepak Singh</span>, a BSc IT student focused on{' '}
              <span className="text-cyan-400">Artificial Intelligence, Machine Learning and Data Science</span>.
            </p>

            <p className="text-sm text-slate-300 leading-relaxed font-sans sm:text-base">
              I work primarily with <span className="text-cyan-300 font-mono">Python</span> and data-driven
              technologies to build predictive models, intelligent applications and practical machine-learning systems.
            </p>

            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              My interests include predictive modeling, computer vision and AI-powered applications.
            </p>

            <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                <span>Predictive Regression Systems</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                <span>Real-Time YOLO Object Detection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                <span>ETL Pipelines & Feature Extraction</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                <span>Reproducible ML Pipelines</span>
              </div>
            </div>
          </motion.div>

          {/* Technical Profile Specs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="spatial-glass rounded-3xl p-7 sm:p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
              <span className="font-mono text-xs text-slate-400 font-semibold tracking-wider">
                TECHNICAL SPECIFICATION
              </span>
              <span className="font-mono text-[10px] text-slate-500">SYS_SPEC: DS-01</span>
            </div>

            <div className="space-y-4">
              {specs.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-800/80 bg-navy-950/60 p-4 transition-colors hover:border-cyan-500/30"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-cyan-400 tracking-wider">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-bold text-slate-100">
                      {item.value}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
