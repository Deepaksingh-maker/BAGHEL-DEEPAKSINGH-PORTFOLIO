'use client'

import { useState, useEffect } from 'react'
import { MapPin, Sun, Calendar, Clock } from 'lucide-react'

export function WeatherClockCapsule() {
  const [timeString, setTimeString] = useState('')
  const [dateString, setDateString] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      // Format time e.g. "10:24 AM"
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
      // Format date e.g. "Sat, 20 Sep 2026"
      const dateStr = now.toLocaleDateString('en-US', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })

      setTimeString(timeStr)
      setDateString(dateStr)
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="hidden lg:flex items-center gap-4 rounded-2xl spatial-glass px-5 py-2.5 border border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-2xl">
      {/* Location & Time */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
          <MapPin className="h-3 w-3 text-cyan-400" />
          <span>Ahmedabad, India</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-xl font-extrabold text-white tracking-tight">
            {timeString || '10:24 AM'}
          </span>
          <span className="text-[11px] text-slate-400 font-medium">
            {dateString || 'Sat, 20 Sep 2026'}
          </span>
        </div>
      </div>

      <div className="h-8 w-[1px] bg-white/15" />

      {/* Weather Pill */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
          <Sun className="h-5 w-5 animate-[spin_12s_linear_infinite]" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-white leading-tight">28°C</span>
          <span className="text-[10px] text-slate-300 font-medium leading-tight">
            Clear Sky
          </span>
        </div>
      </div>
    </div>
  )
}
