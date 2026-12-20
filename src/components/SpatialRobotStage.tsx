'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import * as THREE from 'three'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  FolderGit2,
  Cpu,
  MessageSquare,
  Briefcase,
  Mail,
  Sparkles,
} from 'lucide-react'
import { scrollToSection } from '@/lib/scroll'

interface SpatialRobotStageProps {
  onOpenAssistant: () => void
}

const actionOrbs = [
  { id: 'projects', label: 'Projects', icon: FolderGit2, href: '#experiments' },
  { id: 'skills', label: 'Skills', icon: Cpu, href: '#tech-matrix' },
  { id: 'chat', label: 'Chat with Me', icon: MessageSquare, href: '#chat', isSpecial: true },
  { id: 'experience', label: 'Experience', icon: Briefcase, href: '#training' },
  { id: 'contact', label: 'Contact', icon: Mail, href: '#contact' },
]

export function SpatialRobotStage({ onOpenAssistant }: SpatialRobotStageProps) {
  const canvasRef = useRef<HTMLDivElement>(null)

  // Smooth spring-damped pointer parallax (no React re-renders on mousemove)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const smoothX = useSpring(rawX, { stiffness: 110, damping: 18, mass: 0.6 })
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 18, mass: 0.6 })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8])
  const bubbleX = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const bubbleY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - rect.left) / rect.width - 0.5)
    rawY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const handleOrbClick = (id: string, href: string) => {
    if (id === 'chat') {
      onOpenAssistant()
      return
    }
    scrollToSection(href)
  }

  // Three.js volumetric orbital rings & rising holographic particles around the pedestal
  useEffect(() => {
    const container = canvasRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationFrameId: number
    const width = container.clientWidth || 400
    const height = container.clientHeight || 460

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 5.4)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      container.appendChild(renderer.domElement)
    } catch {
      return
    }

    // Tilted holographic orbital rings around the robot & pedestal
    const ringGroup = new THREE.Group()
    ringGroup.position.set(0, -1.25, 0)
    scene.add(ringGroup)

    const outerRingGeom = new THREE.RingGeometry(1.48, 1.51, 72)
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.38,
    })
    const outerRing = new THREE.Mesh(outerRingGeom, outerRingMat)
    outerRing.rotation.x = Math.PI / 2.25
    ringGroup.add(outerRing)

    const innerRingGeom = new THREE.RingGeometry(1.18, 1.2, 64)
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.26,
    })
    const innerRing = new THREE.Mesh(innerRingGeom, innerRingMat)
    innerRing.rotation.x = Math.PI / 2.25
    innerRing.rotation.y = 0.08
    ringGroup.add(innerRing)

    // Rising holographic data motes
    const particlesCount = 55
    const positions = new Float32Array(particlesCount * 3)
    const speeds = new Float32Array(particlesCount)
    for (let i = 0; i < particlesCount; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 0.7 + Math.random() * 1.4
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.4
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.6
      speeds[i] = 0.18 + Math.random() * 0.35
    }

    const particleGeom = new THREE.BufferGeometry()
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.036,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    })
    const particleSystem = new THREE.Points(particleGeom, particleMat)
    scene.add(particleSystem)

    const startTime = performance.now()

    const animate = () => {
      const elapsed = (performance.now() - startTime) / 1000

      if (!prefersReducedMotion) {
        outerRing.rotation.z = elapsed * 0.35
        innerRing.rotation.z = -elapsed * 0.5
        ringGroup.position.y = -1.25 + Math.sin(elapsed * 1.5) * 0.03

        const posAttr = particleGeom.getAttribute('position') as THREE.BufferAttribute
        for (let i = 0; i < particlesCount; i++) {
          let y = posAttr.getY(i) + speeds[i] * 0.012
          if (y > 1.7) y = -1.7
          posAttr.setY(i, y)
        }
        posAttr.needsUpdate = true
        particleSystem.rotation.y = elapsed * 0.08
      }

      renderer.render(scene, camera)
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    animate()

    const handleResize = () => {
      if (!container || !renderer) return
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      outerRingGeom.dispose()
      outerRingMat.dispose()
      innerRingGeom.dispose()
      innerRingMat.dispose()
      particleGeom.dispose()
      particleMat.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center w-full max-w-[540px] select-none"
    >
      {/* 1. Interactive Speech Bubble */}
      <motion.div
        style={{ x: bubbleX, y: bubbleY }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOpenAssistant}
        className="cursor-pointer mb-2 z-20 max-w-sm rounded-2xl spatial-glass px-4 py-2.5 border border-cyan-400/35 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-colors hover:border-cyan-300/70"
      >
        <div className="flex items-start gap-2.5">
          <Sparkles className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
          <p className="text-xs text-slate-100 font-sans leading-relaxed">
            <span className="font-bold text-white">Hi! I&apos;m Deepak&apos;s AI Assistant.</span>{' '}
            Explore my journey, projects, skills and more!
          </p>
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-cyan-400/40" />
      </motion.div>

      {/* 2. Seamless Holographic Robot Stage */}
      <div className="relative w-full aspect-[4/5] max-w-[430px] flex items-center justify-center">
        {/* Ambient holographic halo behind robot */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-3xl animate-pulse-ring" />
          <div className="absolute w-[310px] h-[310px] rounded-full border border-cyan-400/20 animate-pulse-ring" />
          <div className="absolute w-[370px] h-[370px] rounded-full border border-dashed border-cyan-300/15 animate-[spin_45s_linear_infinite]" />
        </div>

        {/* Soft dark core behind torso/visor so mix-blend-screen keeps visor crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-x-12 top-8 bottom-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(2,6,18,0.88)_20%,rgba(2,6,18,0.45)_55%,transparent_78%)] pointer-events-none"
        />

        {/* Floating Robot with Smooth Spring Parallax & Seamless Screen Blend */}
        <motion.div
          style={{
            rotateY,
            rotateX,
            transformPerspective: 1000,
          }}
          className="relative z-10 w-[350px] h-[410px] will-change-transform"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full h-full"
          >
            <Image
              src="/images/ai_robot.jpg"
              alt="Deepak AI Assistant 3D Robot"
              fill
              sizes="350px"
              priority
              className="object-contain mix-blend-screen contrast-[1.08] brightness-[1.06] [mask-image:radial-gradient(ellipse_74%_82%_at_50%_48%,black_50%,rgba(0,0,0,0.65)_74%,transparent_98%)] drop-shadow-[0_12px_32px_rgba(0,240,255,0.3)]"
            />
          </motion.div>
        </motion.div>

        {/* Three.js Holographic Orbital Rings & Rising Particles */}
        <div
          ref={canvasRef}
          className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
        />

        {/* Pedestal floor reflection */}
        <div className="absolute -bottom-4 w-3/4 h-12 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* 3. Tactile Spatial Action Orbs */}
      <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {actionOrbs.map((orb, idx) => {
          const Icon = orb.icon
          const isChat = orb.isSpecial

          return (
            <motion.button
              key={orb.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: isChat ? 1.07 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleOrbClick(orb.id, orb.href)}
              className={`group relative flex flex-col items-center gap-1 rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 transition-colors ${
                isChat
                  ? 'spatial-pill-active shadow-[0_0_28px_rgba(0,240,255,0.45)] border-cyan-300'
                  : 'spatial-glass-light hover:border-cyan-400/60'
              }`}
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                  isChat
                    ? 'bg-white/20 text-white'
                    : 'bg-cyan-500/10 text-cyan-400 group-hover:text-white group-hover:bg-cyan-500/25'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span
                className={`text-[10px] sm:text-[11px] font-semibold tracking-wider ${
                  isChat ? 'text-white' : 'text-slate-200 group-hover:text-cyan-300'
                }`}
              >
                {orb.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
