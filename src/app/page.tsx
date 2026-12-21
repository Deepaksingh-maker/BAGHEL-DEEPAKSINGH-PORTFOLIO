'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { KineticHeader } from '@/components/KineticHeader'
import { KineticHero } from '@/components/KineticHero'
import { IntroSection } from '@/components/IntroSection'
import { EducationSection } from '@/components/EducationSection'
import { CapabilitiesMarquee } from '@/components/CapabilitiesMarquee'
import { FeaturedEngineering } from '@/components/FeaturedEngineering'
import { DotMatrixBreaker } from '@/components/DotMatrixBreaker'
import { EditorialContact } from '@/components/EditorialContact'
import { ExperimentModal } from '@/components/ExperimentModal'
import type { Experiment } from '@/data/projects'
import { useLenis } from '@/lib/scroll'
import { useTheme } from '@/lib/theme'

export default function Page() {
  useLenis()

  const [modalExperiment, setModalExperiment] = useState<Experiment | null>(null)
  const [portraitSettled, setPortraitSettled] = useState(false)
  const { theme } = useTheme()
  const isLight = theme === 'light'

  return (
    <div className="relative min-h-screen bg-black text-white font-sans">
      {/* Persistent Full-Page Portrait Watermark revealed across the entire page once intro animation completes */}
      <motion.div
        initial={false}
        animate={{
          opacity: portraitSettled ? (isLight ? 0.09 : 0.36) : 0,
        }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <Image
          src="/images/deepak_hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_22%] contrast-[1.15] brightness-[0.8] grayscale"
        />
        <div
          className={`absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-b from-[#f4f4f1]/60 via-[#f4f4f1]/70 to-[#f4f4f1]/90'
              : 'bg-gradient-to-b from-black/45 via-black/55 to-black/80'
          }`}
        />
      </motion.div>

      <KineticHeader />

      <main id="main-content" className="relative z-10">
        <KineticHero onPhaseChange={setPortraitSettled} />
        <IntroSection />
        <EducationSection />
        <CapabilitiesMarquee />
        <FeaturedEngineering onOpenModal={setModalExperiment} />
        <DotMatrixBreaker />
        <EditorialContact />
      </main>

      <ExperimentModal
        experiment={modalExperiment}
        onClose={() => setModalExperiment(null)}
      />
    </div>
  )
}
