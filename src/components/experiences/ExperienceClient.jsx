'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'

import ExperiencesHero from '@/components/experiences/ExperiencesHero/ExperiencesHero'
import ExperiencesGrid from '@/components/experiences/ExperiencesGrid/ExperiencesGrid'
import { TestimonialsCarousel } from '@/components/common/TestimonialsCarousel/TestimonialsCarousel';

export function ExperienceClient({ data, scripts }) {
    const blocks = data?.blocks || [];
    const scriptList = Array.isArray(scripts) ? scripts : (scripts ? [scripts] : []);

    const heroBlock = blocks.find((b) => b.__component === "sections.experiences-hero");
    const gridBlock = blocks.find((b) => b.__component === "sections.experiences-grid");
    const testimonialsBlock = blocks.find((b) => b.__component === "sections.testimonials-carousel");
    const exploreBlock = blocks.find((b) => b.__component === "sections.explore-cta");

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
            <ExperiencesHero {...heroBlock} />
            <main className="flex-1 w-full bg-[#ffffff]">
                {scriptList.map((s, idx) => s?.bodyscript && (
                    <div
                        key={`body-${idx}`}
                        style={{ display: "none" }}
                        dangerouslySetInnerHTML={{ __html: s.bodyscript }}
                    />
                ))}
                <ExperiencesGrid {...gridBlock} />
                <TestimonialsCarousel {...testimonialsBlock} />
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
