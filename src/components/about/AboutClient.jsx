'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'

import AboutHero from "@/components/about/AboutHero/AboutHero";
import MissionVision from "@/components/about/MissionVision/MissionVision";
import ExperiencePhilosophy from "@/components/about/ExperiencePhilosophy/ExperiencePhilosophy";
import EcoInitiatives from "@/components/about/EcoInitiatives/EcoInitiatives";
import PeopleBehind from "@/components/about/PeopleBehind/PeopleBehind";
import FloraHighlights from "@/components/about/FloraHighlights/FloraHighlights";
import { WhyFloraFauna } from '@/components/common/WhyFloraFauna/WhyFloraFauna';
import { TestimonialsCarousel } from '@/components/common/TestimonialsCarousel/TestimonialsCarousel';

export function AboutClient({ data, scripts }) {
    const blocks = data?.blocks || [];
    const scriptList = Array.isArray(scripts) ? scripts : (scripts ? [scripts] : []);

    const heroBlock = blocks.find((b) => b.__component === "sections.about-hero");
    const missionBlock = blocks.find((b) => b.__component === "sections.mission-vision");
    const whyBlock = blocks.find((b) => b.__component === "sections.why-flora-fauna");
    const philosophyBlock = blocks.find((b) => b.__component === "sections.experience-philosophy");
    const ecoBlock = blocks.find((b) => b.__component === "sections.eco-initiatives");
    const teamBlock = blocks.find((b) => b.__component === "sections.people-behind");
    const highlightsBlock = blocks.find((b) => b.__component === "sections.flora-highlights");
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
            <AboutHero {...heroBlock} />
            <main className="flex-1 w-full bg-[#ffffff]">
                {scriptList.map((s, idx) => s?.bodyscript && (
                    <div
                        key={`body-${idx}`}
                        style={{ display: "none" }}
                        dangerouslySetInnerHTML={{ __html: s.bodyscript }}
                    />
                ))}
                <MissionVision {...missionBlock} />
                <WhyFloraFauna {...whyBlock} />
                <ExperiencePhilosophy {...philosophyBlock} />
                <EcoInitiatives {...ecoBlock} />
                {/* <PeopleBehind {...teamBlock} /> */}
                <FloraHighlights {...highlightsBlock} />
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
