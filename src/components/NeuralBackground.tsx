'use client'

import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseAlpha: number
  phase: number
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let mouseX = -9999
    let mouseY = -9999
    let targetMouseX = -9999
    let targetMouseY = -9999

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX
      targetMouseY = e.clientY
    }

    const handleMouseLeave = () => {
      targetMouseX = -9999
      targetMouseY = -9999
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('resize', resizeCanvas)

    const nodeCount = Math.min(Math.floor((width * height) / 20000), 70)
    const nodes: Node[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: Math.random() * 1.4 + 0.9,
      baseAlpha: Math.random() * 0.35 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }))

    let tick = 0

    const render = () => {
      tick += 0.02
      ctx.clearRect(0, 0, width, height)

      if (targetMouseX > -5000) {
        if (mouseX < -5000) {
          mouseX = targetMouseX
          mouseY = targetMouseY
        } else {
          mouseX += (targetMouseX - mouseX) * 0.08
          mouseY += (targetMouseY - mouseY) * 0.08
        }
      } else {
        mouseX = -9999
        mouseY = -9999
      }

      const maxDistance = 145
      const cursorRadius = 210

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)

          if (dist < maxDistance) {
            let alpha = (1 - dist / maxDistance) * 0.14
            if (mouseX > -5000) {
              const midX = (a.x + b.x) * 0.5
              const midY = (a.y + b.y) * 0.5
              const cursorDist = Math.hypot(midX - mouseX, midY - mouseY)
              if (cursorDist < cursorRadius) {
                alpha += (1 - cursorDist / cursorRadius) * 0.22
              }
            }
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]

        if (!prefersReducedMotion) {
          node.x += node.vx
          node.y += node.vy

          if (node.x < 0 || node.x > width) node.vx *= -1
          if (node.y < 0 || node.y > height) node.vy *= -1
        }

        const pulse = 0.75 + 0.25 * Math.sin(tick + node.phase)
        let alpha = node.baseAlpha * pulse
        let radius = node.radius

        if (mouseX > -5000) {
          const cursorDist = Math.hypot(node.x - mouseX, node.y - mouseY)
          if (cursorDist < cursorRadius) {
            const boost = 1 - cursorDist / cursorRadius
            alpha = Math.min(0.95, alpha + boost * 0.55)
            radius += boost * 1.1
          }
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`
        ctx.fill()
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep spatial obsidian gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020612] via-[#040a1a] to-[#020612]" />

      {/* Subtle perspective grid overlay */}
      <div className="tech-grid absolute inset-0 opacity-35" />

      {/* Drifting ambient volumetric glows */}
      <div className="animate-aura-drift absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="animate-aura-drift absolute top-1/2 right-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[160px]" />
      <div className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-indigo-500/10 blur-[140px]" />

      {/* Crisp HiDPI Neural Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" />
    </div>
  )
}
