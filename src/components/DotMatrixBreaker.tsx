'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'
import { useTheme } from '@/lib/theme'

interface DotParticle {
  homeX: number
  homeY: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  hitEnergy: number
}

// 5x7 crisp bitmap font for "AI THAT SHIPS"
const BITMAP_FONT: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
}

const LINES = ['AI THAT', 'SHIPS']

export function DotMatrixBreaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<DotParticle[]>([])
  const pointerRef = useRef({ x: -9999, y: -9999, active: false })
  const [shatteredCount, setShatteredCount] = useState(0)
  const { themeMeta } = useTheme()
  const colorsRef = useRef({ dot: themeMeta.dotColor, accentRgb: themeMeta.accentRgb })

  useEffect(() => {
    colorsRef.current = { dot: themeMeta.dotColor, accentRgb: themeMeta.accentRgb }
  }, [themeMeta])

  const buildParticles = useCallback((width: number, height: number) => {
    const particles: DotParticle[] = []
    const maxLineCols = Math.max(
      ...LINES.map((line) =>
        line.split('').reduce((acc, ch) => acc + (BITMAP_FONT[ch]?.[0].length || 2) + 1, -1),
      ),
    )

    const cell = Math.max(5, Math.min(13, Math.floor((width * 0.84) / maxLineCols)))
    const dotSize = Math.max(4, Math.floor(cell * 0.84))
    const lineHeight = 7 * cell + cell * 2.2
    const totalHeight = LINES.length * lineHeight - cell * 2.2
    const startY = (height - totalHeight) / 2

    LINES.forEach((line, lineIdx) => {
      const lineCols = line
        .split('')
        .reduce((acc, ch) => acc + (BITMAP_FONT[ch]?.[0].length || 2) + 1, -1)
      let cursorX = (width - lineCols * cell) / 2
      const cursorY = startY + lineIdx * lineHeight

      line.split('').forEach((ch) => {
        const glyph = BITMAP_FONT[ch] || BITMAP_FONT[' ']
        const cols = glyph[0].length
        for (let r = 0; r < glyph.length; r++) {
          for (let c = 0; c < cols; c++) {
            if (glyph[r][c] === '1') {
              const px = cursorX + c * cell
              const py = cursorY + r * cell
              particles.push({
                homeX: px,
                homeY: py,
                x: px,
                y: py,
                vx: 0,
                vy: 0,
                size: dotSize,
                hitEnergy: 0,
              })
            }
          }
        }
        cursorX += (cols + 1) * cell
      })
    })

    particlesRef.current = particles
  }, [])

  const triggerBlast = useCallback(() => {
    const list = particlesRef.current
    for (let i = 0; i < list.length; i++) {
      const p = list[i]
      const angle = Math.random() * Math.PI * 2
      const force = 7 + Math.random() * 14
      p.vx += Math.cos(angle) * force
      p.vy += Math.sin(angle) * force
      p.hitEnergy = 1
    }
    setShatteredCount((c) => c + 1)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildParticles(width, height)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const pointer = pointerRef.current
      const list = particlesRef.current
      const blastRadius = Math.max(70, Math.min(130, width * 0.11))

      for (let i = 0; i < list.length; i++) {
        const p = list[i]

        if (!reducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < blastRadius && dist > 0.01) {
              const force = ((blastRadius - dist) / blastRadius) * 6.5
              p.vx += (dx / dist) * force
              p.vy += (dy / dist) * force
              p.hitEnergy = Math.min(1, p.hitEnergy + 0.45)
            }
          }

          // Magnetic spring back home
          p.vx += (p.homeX - p.x) * 0.055
          p.vy += (p.homeY - p.y) * 0.055
          p.vx *= 0.84
          p.vy *= 0.84
          p.x += p.vx
          p.y += p.vy
          p.hitEnergy *= 0.94
        }

        if (p.hitEnergy > 0.14) {
          ctx.fillStyle = `rgba(${colorsRef.current.accentRgb}, ${Math.min(1, 0.4 + p.hitEnergy)})`
        } else {
          ctx.fillStyle = colorsRef.current.dot
        }
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size)
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [buildParticles])

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    pointerRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      active: true,
    }
  }

  return (
    <section
      id="play"
      className="relative w-full border-t border-white/10 bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 text-center">
        <div className="font-mono text-xs font-bold tracking-[0.28em] text-[#ff3b1d] uppercase">
          BREAK IT IF YOU CAN
        </div>

        <p className="mt-2 font-mono text-xs text-zinc-500">
          Swipe or click the LED dot matrix to shatter the pixels — watch them reassemble.
        </p>

        {/* Interactive Dot-Matrix Canvas */}
        <div
          className="relative mx-auto mt-8 h-[240px] sm:h-[340px] w-full cursor-crosshair select-none rounded-2xl border border-white/10 bg-[#040406]"
          onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
          onMouseLeave={() => {
            pointerRef.current.active = false
          }}
          onClick={triggerBlast}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              updatePointer(e.touches[0].clientX, e.touches[0].clientY)
            }
          }}
          onTouchEnd={() => {
            pointerRef.current.active = false
          }}
        >
          <canvas
            ref={canvasRef}
            aria-label="Interactive dot-matrix typography reading AI THAT SHIPS"
            className="h-full w-full block"
          />
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={triggerBlast}
            className="inline-flex items-center gap-2 rounded-full border border-[#ff3b1d]/50 bg-[#ff3b1d]/10 px-5 py-2 font-mono text-xs font-semibold text-[#ff3b1d] hover:bg-[#ff3b1d] hover:text-white transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>SHATTER MATRIX {shatteredCount > 0 ? `(${shatteredCount})` : ''}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const list = particlesRef.current
              for (let i = 0; i < list.length; i++) {
                list[i].x = list[i].homeX
                list[i].y = list[i].homeY
                list[i].vx = 0
                list[i].vy = 0
                list[i].hitEnergy = 0
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-300 hover:border-white/40 hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>RESET</span>
          </button>
        </div>
      </div>
    </section>
  )
}
