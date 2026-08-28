'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { ContactInfo } from '@/components/contact/ContactInfo/ContactInfo'
import { ContactForm } from '@/components/contact/ContactForm/ContactForm'
import { PageHeader } from '@/components/ui/PageHeader/PageHeader'

export function ContactClient({ data, scripts }) {
  const blocks = data?.blocks || []
  const scriptList = Array.isArray(scripts) ? scripts : (scripts ? [scripts] : []);

  const headerBlock = blocks.find((b) => b.__component === 'sections.page-header')
  const contactInfoBlock = blocks.find((b) => b.__component === 'sections.contact-info')
  const exploreBlock = blocks.find((b) => b.__component === 'sections.explore-cta')

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [])

  return (
    <>
      <DebugOverlay />
      {scriptList.map((s, idx) => s?.headscript && (
        <div
          key={`head-${idx}`}
          style={{ display: "none" }}
          dangerouslySetInnerHTML={{ __html: s.headscript }}
        />
      ))}
      <Header forceScrolled />
      <main>
        {scriptList.map((s, idx) => s?.bodyscript && (
          <div
            key={`body-${idx}`}
            style={{ display: "none" }}
            dangerouslySetInnerHTML={{ __html: s.bodyscript }}
          />
        ))}
        <PageHeader
          as="h1"
          solidText={headerBlock?.solidText || 'GET IN'}
          italicText={headerBlock?.italicText || 'Touch'}
          description={
            headerBlock?.description ||
            'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.'
          }
          className="pt-24 bg-white"
        />
        <ContactInfo {...contactInfoBlock} />
        <ContactForm />

        <div className="explore-footer-wrap">
          <ExploreCTA {...exploreBlock} />
          {scriptList.map((s, idx) => s?.footerscript && (
            <div
              key={`footer-${idx}`}
              style={{ display: "none" }}
              dangerouslySetInnerHTML={{ __html: s.footerscript }}
            />
          ))}
          <Footer />
        </div>
      </main>
    </>
  )
}
