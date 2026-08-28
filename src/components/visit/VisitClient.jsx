'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'

import VisitHero from '@/components/visit/VisitHero/VisitHero'
import VisitDetails from '@/components/common/VisitDetails/VisitDetails'
import VisitGuidelines from '@/components/visit/VisitGuidelines/VisitGuidelines'
import VisitAmenities from '@/components/visit/VisitAmenities/VisitAmenities'
import { FAQAccordion } from '@/components/common/FAQAccordion/FAQAccordion'

export function VisitClient({ data, scripts }) {
    const blocks = data?.blocks || []
    const scriptList = Array.isArray(scripts) ? scripts : (scripts ? [scripts] : []);

    const heroBlock       = blocks.find((b) => b.__component === 'sections.visit-hero')
    const detailsBlock    = blocks.find((b) => b.__component === 'sections.visit-details')
    const guidelinesBlock = blocks.find((b) => b.__component === 'sections.visit-guidelines')
    const amenitiesBlock  = blocks.find((b) => b.__component === 'sections.visit-amenities')
    const faqBlock        = blocks.find((b) => b.__component === 'sections.faq-accordion')
    const exploreBlock    = blocks.find((b) => b.__component === 'sections.explore-cta')

    useEffect(() => {
        const timer = setTimeout(() => {
            ScrollTrigger.refresh()
        }, 150)
        return () => clearTimeout(timer)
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
            <VisitHero {...heroBlock} />
            <main className="flex-1 w-full bg-[#ffffff]">
                {scriptList.map((s, idx) => s?.bodyscript && (
                    <div
                        key={`body-${idx}`}
                        style={{ display: "none" }}
                        dangerouslySetInnerHTML={{ __html: s.bodyscript }}
                    />
                ))}
                <VisitDetails {...detailsBlock} />
                <VisitGuidelines {...guidelinesBlock} />
                <VisitAmenities {...amenitiesBlock} />
                <FAQAccordion {...faqBlock} />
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
