'use client'

import { useState } from 'react'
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

export default function Page() {
  useLenis()

  const [modalExperiment, setModalExperiment] = useState<Experiment | null>(null)

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <KineticHeader />

      <main id="main-content">
        <KineticHero />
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
