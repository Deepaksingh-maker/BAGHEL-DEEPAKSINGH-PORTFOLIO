'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { technologies } from '@/data/skills'

const capabilities = [
  {
    num: '01',
    title: 'PREDICTIVE ML & REGRESSION SYSTEMS',
    detail: 'Weather-driven solar power yield forecasting, dynamic airfare estimation, and multi-feature Scikit-learn pipelines deployed live on Streamlit.',
  },
  {
    num: '02',
    title: 'COMPUTER VISION & REAL-TIME DETECTION',
    detail: 'YOLO + OpenCV spatial detection, real-time safety mask classification, and automated facial recognition attendance systems.',
  },
  {
    num: '03',
    title: 'DATA SCIENCE & ANALYTICAL PIPELINES',
    detail: 'High-speed Pandas DataFrames, NumPy vectorization, spatial DBSCAN clustering (CrimeX), and interactive data manipulation workbenches.',
  },
  {
    num: '04',
    title: 'FULL-STACK WEB & EMBEDDED IOT SYSTEMS',
    detail: 'End-to-end shipped builds spanning Deep Learning apparel classifiers, PHP/MySQL portals, ESP32 LoRa telemetry cubes, and Arduino ultrasonic safety arrays.',
  },
]

export function CapabilitiesMarquee() {
  const [activeRow, setActiveRow] = useState(0)

  const midpoint = Math.ceil(technologies.length / 2)
  const rowOne = technologies.slice(0, midpoint)
  const rowTwo = technologies.slice(midpoint)

  return (
    <section id="services" className="relative w-full border-t border-white/10 bg-transparent py-20 sm:py-28 overflow-hidden">
      {/* 1. Dual-Row Opposing Tech Stack Marquee */}
      <div className="marquee-wrap space-y-3.5 pb-20 border-b border-white/10">
        <div className="overflow-hidden">
          <div className="animate-marquee-left gap-3">
            {[...rowOne, ...rowOne, ...rowOne].map((tech, idx) => (
              <span
                key={`r1-${tech.name}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090b] px-5 py-2.5 font-mono text-xs font-medium text-zinc-200 whitespace-nowrap hover:border-[#ff3b1d] hover:text-white transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right gap-3">
            {[...rowTwo, ...rowTwo, ...rowTwo].map((tech, idx) => (
              <span
                key={`r2-${tech.name}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090b] px-5 py-2.5 font-mono text-xs font-medium text-zinc-300 whitespace-nowrap hover:border-[#ff3b1d] hover:text-white transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b1d]" />
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. WHAT WE CAN DO — Numbered Capabilities Index */}
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <span className="font-mono text-xs tracking-[0.22em] text-[#ff3b1d] uppercase block mb-3">
            CAPABILITIES
          </span>
          <h2 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.94] text-white">
            WHAT I
            <br />
            CAN DO
          </h2>
        </motion.div>

        <div className="lg:col-span-7 divide-y divide-white/12 border-t border-b border-white/12">
          {capabilities.map((item, idx) => {
            const isActive = activeRow === idx
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveRow(idx)}
                onMouseEnter={() => setActiveRow(idx)}
                className="group w-full text-left py-6 transition-colors"
              >
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span
                    className={`font-mono text-xs sm:text-sm font-bold tabular-nums transition-colors ${
                      isActive ? 'text-[#ff3b1d]' : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`font-display text-lg sm:text-2xl font-bold tracking-tight uppercase transition-colors ${
                        isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    {isActive && (
                      <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xl">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
