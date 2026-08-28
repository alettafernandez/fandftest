"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { HeroCarousel } from "@/components/home/HeroCarousel/HeroCarousel";
import { AboutParadise } from "@/components/home/AboutParadise/AboutParadise";
import { CuratedExperience } from "@/components/home/CuratedExperience/CuratedExperience";
import { WhyFloraFauna } from "@/components/common/WhyFloraFauna/WhyFloraFauna";
import { TicketsPackages } from "@/components/home/TicketsPackages/TicketsPackages";
import { BlogsSection } from "@/components/home/BlogsSection/BlogsSection";
import { TestimonialsCarousel } from "@/components/common/TestimonialsCarousel/TestimonialsCarousel";
import { FAQAccordion } from "@/components/common/FAQAccordion/FAQAccordion";
import { ExploreCTA } from "@/components/common/ExploreCTA/ExploreCTA";
import { DebugOverlay } from "@/components/common/DebugOverlay/DebugOverlay";
import VisitDetails from "../common/VisitDetails/VisitDetails";

export function HomeClient({ data, scripts }) {
  const blocks = data?.blocks || [];

  const heroBlock = blocks.find((b) => b.__component === "sections.hero");
  const aboutBlock = blocks.find((b) => b.__component === "sections.about-paradise");
  const curatedBlock = blocks.find((b) => b.__component === "sections.curated-experience");
  const whyBlock = blocks.find((b) => b.__component === "sections.why-flora-fauna");
  const visitBlock = blocks.find((b) => b.__component === "sections.visit-details");
  const ticketsBlock = blocks.find((b) => b.__component === "sections.tickets-packages");
  const blogsBlock = blocks.find((b) => b.__component === "sections.blogs-section");
  const testimonialsBlock = blocks.find((b) => b.__component === "sections.testimonials-carousel");
  const faqBlock = blocks.find((b) => b.__component === "sections.faq-accordion");
  const exploreBlock = blocks.find((b) => b.__component === "sections.explore-cta");

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <DebugOverlay />
      {scripts?.headscript && (
        <div
          style={{ display: "none" }}
          dangerouslySetInnerHTML={{ __html: scripts.headscript }}
        />
      )}
      <div className="hero-shell">
        <Header overlay />
        <HeroCarousel {...heroBlock} />
      </div>
      <main>
        {scripts?.bodyscript && (
          <div
            style={{ display: "none" }}
            dangerouslySetInnerHTML={{ __html: scripts.bodyscript }}
          />
        )}
        <AboutParadise {...aboutBlock} />
        <CuratedExperience {...curatedBlock} />
        <WhyFloraFauna {...whyBlock} />
        <VisitDetails {...visitBlock} />
        <TicketsPackages {...ticketsBlock} />
        <BlogsSection {...blogsBlock} />
        <TestimonialsCarousel {...testimonialsBlock} />
        <FAQAccordion {...faqBlock} />
        <div className="explore-footer-wrap">
          <ExploreCTA {...exploreBlock} />
          {scripts?.footerscript && (
            <div
              style={{ display: "none" }}
              dangerouslySetInnerHTML={{ __html: scripts.footerscript }}
            />
          )}
          <Footer />
        </div>
      </main>
    </>
  );
}

