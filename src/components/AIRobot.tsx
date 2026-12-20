'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function AIRobot() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [webglError, setWebglError] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId: number
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Scene & Camera
    const scene = new THREE.Scene()
    const width = container.clientWidth || 420
    const height = container.clientHeight || 460

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 4.8)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      container.appendChild(renderer.domElement)
    } catch {
      setWebglError(true)
      return
    }

    // Professional technical lighting
    const ambientLight = new THREE.AmbientLight(0x0a1528, 3.0)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 3.5)
    keyLight.position.set(3, 4, 5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x00f0ff, 4.2)
    rimLight.position.set(-4, -2, -3)
    scene.add(rimLight)

    const coreLight = new THREE.PointLight(0x00f0ff, 2.5, 6)
    coreLight.position.set(0, 0.4, 1.2)
    scene.add(coreLight)

    // Materials - Sleek, Minimal, Non-cartoonish
    const darkArmorMat = new THREE.MeshStandardMaterial({
      color: 0x081120,
      metalness: 0.9,
      roughness: 0.2,
    })

    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x142038,
      metalness: 0.75,
      roughness: 0.35,
    })

    const accentChromeMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.95,
      roughness: 0.15,
    })

    const cyanGlowMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
    })

    const blueGlowMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
    })

    // Robot Hierarchical Structure
    const robotRoot = new THREE.Group()
    scene.add(robotRoot)

    // Holographic Circular Interface Behind Robot
    const holoGroup = new THREE.Group()
    scene.add(holoGroup)

    const ringGeometry = new THREE.TorusGeometry(1.65, 0.012, 16, 64)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.35,
    })
    const holoRing1 = new THREE.Mesh(ringGeometry, ringMat)
    holoRing1.rotation.x = Math.PI / 2.5
    holoGroup.add(holoRing1)

    const innerRingGeom = new THREE.TorusGeometry(1.3, 0.008, 16, 48)
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25,
    })
    const holoRing2 = new THREE.Mesh(innerRingGeom, innerRingMat)
    holoRing2.rotation.y = Math.PI / 4
    holoGroup.add(holoRing2)

    // --- ROBOT CHASSIS ---
    // Torso Group
    const torsoGroup = new THREE.Group()
    robotRoot.add(torsoGroup)

    // Angular Chest Armor
    const chestGeom = new THREE.BoxGeometry(0.85, 0.95, 0.55)
    const chest = new THREE.Mesh(chestGeom, gunmetalMat)
    torsoGroup.add(chest)

    // Center Core Inset
    const chestPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.45, 0.2),
      darkArmorMat
    )
    chestPlate.position.set(0, 0.15, 0.26)
    torsoGroup.add(chestPlate)

    // Glowing AI Reactor Core
    const coreGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.06, 32)
    coreGeom.rotateX(Math.PI / 2)
    const core = new THREE.Mesh(coreGeom, cyanGlowMat)
    core.position.set(0, 0.15, 0.35)
    torsoGroup.add(core)

    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.02, 16, 32),
      accentChromeMat
    )
    coreRing.position.set(0, 0.15, 0.35)
    torsoGroup.add(coreRing)

    // Neck Collar
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.22, 24),
      darkArmorMat
    )
    neck.position.set(0, 0.56, 0)
    torsoGroup.add(neck)

    // Head Unit (Interactive mouse tracking)
    const headGroup = new THREE.Group()
    headGroup.position.set(0, 0.82, 0)
    robotRoot.add(headGroup)

    // Minimalist Helmet
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.62, 0.6),
      darkArmorMat
    )
    headGroup.add(head)

    // Visor / Optical Eye Bar
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.11, 0.08),
      cyanGlowMat
    )
    visor.position.set(0, 0.06, 0.31)
    headGroup.add(visor)

    // Crest Antenna
    const crest = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.1, 0.45),
      accentChromeMat
    )
    crest.position.set(0, 0.34, -0.02)
    headGroup.add(crest)

    // Side Sensor Pods
    const earGeom = new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16)
    earGeom.rotateZ(Math.PI / 2)
    const leftEar = new THREE.Mesh(earGeom, accentChromeMat)
    leftEar.position.set(0.33, 0.05, 0)
    headGroup.add(leftEar)

    const rightEar = new THREE.Mesh(earGeom, accentChromeMat)
    rightEar.position.set(-0.33, 0.05, 0)
    headGroup.add(rightEar)

    // Shoulders
    const leftShoulder = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 16, 16),
      accentChromeMat
    )
    leftShoulder.position.set(0.56, 0.35, 0)
    torsoGroup.add(leftShoulder)

    const rightShoulder = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 16, 16),
      accentChromeMat
    )
    rightShoulder.position.set(-0.56, 0.35, 0)
    torsoGroup.add(rightShoulder)

    // Scanning Plane Ring
    const scanLaser = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.02),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      })
    )
    scanLaser.position.set(0, 0, 0.6)
    scene.add(scanLaser)

    setIsLoaded(true)

    // Mouse Tracking variables
    let targetRotX = 0
    let targetRotY = 0
    let curRotX = 0
    let curRotY = 0

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)

      targetRotY = Math.max(Math.min(x * 0.45, 0.6), -0.6)
      targetRotX = Math.max(Math.min(-y * 0.3, 0.4), -0.4)
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true })

    const handleResize = () => {
      if (!container || !renderer) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    const startTime = performance.now()

    const animate = () => {
      const elapsedTime = (performance.now() - startTime) / 1000

      if (!prefersReducedMotion) {
        // Floating & idle breathing
        const floatY = Math.sin(elapsedTime * 1.5) * 0.08
        robotRoot.position.y = floatY

        // Breathing core pulsation
        const corePulse = 1 + Math.sin(elapsedTime * 3) * 0.08
        core.scale.set(corePulse, corePulse, corePulse)

        // Mouse orientation interpolation
        curRotY += (targetRotY - curRotY) * 0.05
        curRotX += (targetRotX - curRotX) * 0.05

        headGroup.rotation.y = curRotY * 1.2
        headGroup.rotation.x = curRotX * 0.8
        torsoGroup.rotation.y = curRotY * 0.4
        torsoGroup.rotation.x = curRotX * 0.2

        // Rotate background holographic rings
        holoRing1.rotation.z = elapsedTime * 0.25
        holoRing2.rotation.x = elapsedTime * -0.3

        // Laser scan vertical oscillation
        scanLaser.position.y = Math.sin(elapsedTime * 1.8) * 1.4
        scanLaser.material.opacity = Math.abs(Math.sin(elapsedTime * 1.8)) * 0.5
      }

      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      className="relative flex h-full min-h-[420px] w-full items-center justify-center cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {webglError && (
        <div className="flex h-80 w-80 flex-col items-center justify-center rounded-2xl border border-cyan-500/30 bg-navy-950/80 p-6 text-center text-cyan-400">
          <span className="font-mono text-sm tracking-wider uppercase">AI CORE ACTIVE</span>
          <span className="mt-1 font-mono text-xs text-slate-400">Hardware Fallback Mode</span>
        </div>
      )}

      {/* 3D Mount Canvas */}
      <div
        ref={containerRef}
        className={`h-full w-full max-w-[480px] max-h-[500px] transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Floating System Labels Requested by User */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 font-mono text-[11px] text-cyan-400 select-none">
        {/* Top Labels */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-0.5 rounded border border-cyan-500/30 bg-navy-950/80 px-2.5 py-1 backdrop-blur-sm shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            <span className="font-bold text-slate-200">AI CORE</span>
            <span className="text-cyan-400 text-[10px]">ONLINE</span>
          </div>

          <div className="flex flex-col items-end gap-0.5 rounded border border-blue-500/30 bg-navy-950/80 px-2.5 py-1 backdrop-blur-sm">
            <span className="font-bold text-slate-200">ML ENGINE</span>
            <span className="text-blue-400 text-[10px]">READY</span>
          </div>
        </div>

        {/* Center Hover State Indicator */}
        <div className="flex justify-center">
          {isHovered && (
            <div className="rounded border border-cyan-400 bg-cyan-950/90 px-3 py-1 text-xs font-bold text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.3)] animate-pulse">
              AI CORE ACTIVE
            </div>
          )}
        </div>

        {/* Bottom Labels */}
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-0.5 rounded border border-emerald-500/30 bg-navy-950/80 px-2.5 py-1 backdrop-blur-sm">
            <span className="font-bold text-slate-200">DATA LINK</span>
            <span className="text-emerald-400 text-[10px]">ACTIVE</span>
          </div>

          <div className="rounded border border-slate-700/60 bg-navy-950/80 px-2.5 py-1 text-slate-400 backdrop-blur-sm text-[10px]">
            SYS_ID: DS-AI-001
          </div>
        </div>
      </div>
    </div>
  )
}
