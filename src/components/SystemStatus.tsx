'use client'

import { Activity } from 'lucide-react'

const statusRows = [
  { name: 'AI CORE', status: 'ONLINE', ping: '8ms' },
  { name: 'MACHINE LEARNING', status: 'ONLINE', ping: '16ms' },
  { name: 'DATA ENGINE', status: 'ONLINE', ping: '12ms' },
  { name: 'MODEL PIPELINE', status: 'READY', ping: '18ms' },
  { name: 'API LAYER', status: 'READY', ping: '22ms' },
  { name: 'PROJECT REGISTRY', status: 'ONLINE', ping: '0.0ms' },
]

export function SystemStatus() {
  return (
    <div className="spatial-glass flex flex-col justify-between rounded-3xl p-6 sm:p-7 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-400" />
            <h3 className="font-mono text-sm font-bold tracking-wider text-white uppercase">
              SYSTEM STATUS
            </h3>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
            STABLE
          </span>
        </div>

        <div className="mt-4 space-y-2.5 font-mono text-xs">
          {statusRows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 transition-colors hover:border-cyan-400/30"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
                <span className="text-slate-200">{row.name}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400">{row.ping}</span>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 text-[11px] text-slate-400 font-mono flex items-center justify-between">
        <span>AI LAB TELEMETRY</span>
        <span className="text-cyan-400 font-semibold">LATENCY: OPTIMAL</span>
      </div>
    </div>
  )
}
