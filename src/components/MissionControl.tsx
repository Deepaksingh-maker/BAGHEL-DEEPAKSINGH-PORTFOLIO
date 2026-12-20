'use client'

import { Activity } from 'lucide-react'
import { AIMetrics } from './AIMetrics'
import { ModelMonitor } from './ModelMonitor'
import { SystemStatus } from './SystemStatus'

export function MissionControl() {
  return (
    <section id="mission" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <Activity className="h-3.5 w-3.5" />
            <span>OPERATIONAL TELEMETRY</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            MISSION CONTROL
          </h2>
          <p className="mt-2 text-sm text-slate-400 font-sans">
            DEEPAK AI LAB / SYSTEM OVERVIEW
          </p>
        </div>

        {/* 4 Dashboard Metric Cards */}
        <AIMetrics />

        {/* Analytics & System Status Row */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ModelMonitor />
          </div>
          <div className="lg:col-span-4">
            <SystemStatus />
          </div>
        </div>
      </div>
    </section>
  )
}
