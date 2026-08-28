'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { PageHeader } from '@/components/ui/PageHeader/PageHeader'

export function SidebarDocLayout({
  solidText,
  italicText,
  description,
  effectiveDate,
  lastUpdate,
  introText,
  sections = [],
}) {
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [])

  return (
    <>
      <DebugOverlay />
      <Header forceScrolled />
      <main className="flex-1 w-full bg-[#ffffff]">
        <PageHeader
          as="h1"
          solidText={solidText}
          italicText={italicText}
          description={description}
          className="pt-24 bg-white"
        />

        {/* Content Section */}
        <section className="container-main pb-24 bg-white">
          <div className="w-full font-sans text-neutral-700 text-[14px] leading-[24px] space-y-6">

            {/* Dates at the top left */}
            {(effectiveDate || lastUpdate) && (
              <div className="space-y-1 text-neutral-800 text-[14px] font-medium border-b border-neutral-100 pb-4 mb-4">
                {effectiveDate && (
                  <div>
                    <strong>Effective Date:</strong> {effectiveDate}
                  </div>
                )}
                {lastUpdate && (
                  <div>
                    <strong>Last Update:</strong> {lastUpdate}
                  </div>
                )}
              </div>
            )}

            {/* Intro text */}
            {introText && (
              <div className="text-neutral-700 text-[14px] leading-[24px] mb-6">
                {introText}
              </div>
            )}

            {/* Sections */}
            <div className="space-y-8 pt-2">
              {sections.map((section) => (
                <div key={section.id} className="space-y-3">
                  <h2 className="font-sans font-bold text-neutral-900 text-[15px] tracking-[0.02em] uppercase">
                    {section.title}
                  </h2>
                  <div className="text-neutral-600 text-[14px] leading-[24px]">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        <div className="explore-footer-wrap">
          <ExploreCTA />
          <Footer />
        </div>
      </main>
    </>
  )
}
