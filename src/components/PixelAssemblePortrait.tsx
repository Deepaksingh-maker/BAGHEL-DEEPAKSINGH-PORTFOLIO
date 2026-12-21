'use client'

import { useEffect, useRef } from 'react'

interface PixelParticle {
  tx: number
  ty: number
  sx: number
  sy: number
  luma: number
  delay: number
  size: number
  spark: boolean
}

interface PixelAssemblePortraitProps {
  src: string
  assembling: boolean
  triggerKey: number
  sparkRgb?: string
  onAssembleComplete: () => void
}

export function PixelAssemblePortrait({
  src,
  assembling,
  triggerKey,
  sparkRgb = '255, 59, 29',
  onAssembleComplete,
}: PixelAssemblePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const onCompleteRef = useRef(onAssembleComplete)

  useEffect(() => {
    onCompleteRef.current = onAssembleComplete
  }, [onAssembleComplete])

  useEffect(() => {
    if (!assembling) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      onCompleteRef.current()
      return
    }

    let rafId = 0
    let cancelled = false
    let completed = false

    const startParticles = (img: HTMLImageElement) => {
      if (cancelled || !canvas.parentElement) return
      const width = canvas.parentElement.clientWidth
      const height = canvas.parentElement.clientHeight
      if (width === 0 || height === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Compute exact object-cover + object-[50%_22%] projection box matching <Image />
      const imgRatio = img.naturalWidth / img.naturalHeight
      const boxRatio = width / height
      let drawW = width
      let drawH = height
      let offsetX = 0
      let offsetY = 0

      if (boxRatio > imgRatio) {
        drawW = width
        drawH = width / imgRatio
        offsetX = 0
        offsetY = (height - drawH) * 0.22
      } else {
        drawH = height
        drawW = height * imgRatio
        offsetX = (width - drawW) * 0.5
        offsetY = 0
      }

      const step = width < 640 ? 5 : 6
      const cols = Math.max(1, Math.floor(width / step))
      const rows = Math.max(1, Math.floor(height / step))

      // Sample downscaled projected portrait into offscreen canvas
      const offscreen = document.createElement('canvas')
      offscreen.width = cols
      offscreen.height = rows
      const offCtx = offscreen.getContext('2d')
      if (!offCtx) {
        onCompleteRef.current()
        return
      }

      offCtx.fillStyle = '#000000'
      offCtx.fillRect(0, 0, cols, rows)
      offCtx.drawImage(
        img,
        offsetX / step,
        offsetY / step,
        drawW / step,
        drawH / step,
      )

      const pixels = offCtx.getImageData(0, 0, cols, rows).data
      const particles: PixelParticle[] = []
      const centerX = width * 0.5
      const centerY = height * 0.42
      const scatterMax = Math.max(width, height) * 0.52

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4
          const rawLuma =
            0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]

          // Apply matching contrast/brightness curve so pixel assembly matches final portrait tone
          const contrasted = Math.max(
            0,
            Math.min(255, ((rawLuma / 255 - 0.5) * 1.22 + 0.5) * 255 * 0.8),
          )

          if (contrasted < 16) continue

          const tx = c * step
          const ty = r * step
          const angle = Math.atan2(ty - centerY, tx - centerX) + (Math.random() - 0.5) * 1.4
          const radius = 90 + Math.random() * scatterMax

          particles.push({
            tx,
            ty,
            sx: tx + Math.cos(angle) * radius,
            sy: ty + Math.sin(angle) * radius,
            luma: Math.round(contrasted),
            // Progressive wave delay so pixels gather smoothly one-by-one into the portrait
            delay: (r / rows) * 0.28 + Math.random() * 0.42,
            size: step - 1,
            spark: Math.random() < 0.16,
          })
        }
      }

      const startTime = performance.now()
      const durationMs = 3100

      const renderFrame = (now: number) => {
        if (cancelled) return
        const rawProgress = Math.min(1, (now - startTime) / durationMs)
        ctx.clearRect(0, 0, width, height)

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const span = 1 - p.delay
          const local = span > 0 ? Math.max(0, Math.min(1, (rawProgress - p.delay) / span)) : 1
          if (local <= 0) continue

          // Smooth ease-out cubic so individual pixels visibly glide inward
          const inv = 1 - local
          const ease = 1 - inv * inv * inv

          const x = p.sx + (p.tx - p.sx) * ease
          const y = p.sy + (p.ty - p.sy) * ease

          // Subtle edge vignette fade at bottom to match portrait gradient scrim
          const verticalFade = p.ty > height * 0.72 ? Math.max(0.15, 1 - (p.ty - height * 0.72) / (height * 0.28)) : 1
          const alpha = Math.min(1, local * 1.45) * verticalFade * 0.9

          if (p.spark && local > 0.15 && local < 0.72) {
            ctx.fillStyle = `rgba(${sparkRgb}, ${Math.min(1, alpha * 0.85)})`
          } else {
            ctx.fillStyle = `rgba(${p.luma}, ${p.luma}, ${p.luma}, ${alpha})`
          }

          ctx.fillRect(Math.round(x), Math.round(y), p.size, p.size)
        }

        if (rawProgress >= 0.99 && !completed) {
          completed = true
          onCompleteRef.current()
        }

        if (rawProgress < 1) {
          rafId = requestAnimationFrame(renderFrame)
        }
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    if (imageRef.current && imageRef.current.complete && imageRef.current.naturalWidth > 0) {
      startParticles(imageRef.current)
    } else {
      const img = new window.Image()
      img.crossOrigin = 'anonymous'
      img.src = src
      imageRef.current = img
      img.onload = () => startParticles(img)
      img.onerror = () => {
        if (!cancelled) onCompleteRef.current()
      }
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [assembling, triggerKey, src, sparkRgb])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
