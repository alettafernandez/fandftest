'use client'

import { useEffect, useRef } from "react";
import Link from "next/link";


import Container from "../../ui/Container/Container";
import { revealSplitEntrance } from "@/lib/animations/scrollReveal";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";

export default function ExperiencePhilosophy({ solidText, italicText, paragraph1, paragraph2, ctaText, image }) {
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  const activeSolidText = solidText || "OUR EXPERIENCE";
  const activeItalicText = italicText || "Philosophy";

  const p1 = paragraph1 || "At Flora & Fauna, we believe experiences should be immersive, meaningful, and memorable. Every pathway, garden, interaction, and attraction is thoughtfully designed to encourage visitors to slow down, explore nature, and enjoy moments of wonder.";
  const p2 = paragraph2 || "Whether it is feeding birds, walking through tropical gardens, enjoying family activities, or simply relaxing in the greenery, our goal is to create experiences that leave lasting memories.";

  const activeCta = ctaText || "View Our Experiences";
  const imageUrl = getStrapiMedia(image?.url) || image?.url || "/assets/images/about/experience-philosophy.jpg";

  useEffect(() => {
    revealSplitEntrance(leftColRef.current, rightColRef.current, {
      delay: 0.6,
      start: "top 88%",
    });
  }, []);

  return (
    <section className="w-full pt-20 md:pt-[100px] pb-16 md:pb-[100px] bg-[#ffffff] overflow-hidden">
      {/* Title Section (Centered) */}
      <Container className="mb-8 md:mb-12 xl:mb-[60px]">
        <SectionHeadingSplitAnimation
          solidText={activeSolidText}
          italicText={activeItalicText}
          align="center"
        />
      </Container>

      {/* Content Grid Container with Right-Bleed */}
      <div className="w-full flex flex-col lg:flex-row justify-between items-center lg:h-[400px] gap-8 lg:gap-[62px] pl-4 sm:pl-6 lg:pl-8 xl:pl-[calc((100vw-1300px)/2+48px)] pr-4 sm:pr-6 lg:pr-0">
        {/* Left Column: Paragraph Content & CTA Button */}
        <div ref={leftColRef} className="flex flex-col order-2 lg:order-1 gap-8 w-full md:max-w-[600px] md:mx-auto lg:max-w-none lg:mx-0 lg:w-[44%] lg:py-2 text-[#4a4a4a] text-justify text-[16px] lg:text-[16px] xl:text-[16px] leading-[22px] lg:leading-[22px] tracking-[-1%] font-sans">
          <div className="space-y-6">
            <p>{p1}</p>
            <p>{p2}</p>
          </div>

          {/* forest green pill CTA button */}
          <Link
            href="/experiences"
            className="bg-[#127226] text-white font-normal rounded-full px-6 py-4 text-[16px] sm:text-[16px] tracking-[0%] leading-[100%] shadow-md hover:bg-[#105a1f] active:scale-95 transition-all duration-300 w-fit cursor-pointer select-none inline-block text-center"
          >
            {activeCta}
          </Link>
        </div>

        {/* Right Column: Experience Philosophy Image (Right-Bleed) */}
        <div ref={rightColRef} className="w-full md:max-w-[600px] md:mx-auto lg:max-w-none lg:mx-0 lg:w-[48%] lg:h-full aspect-[3/2] lg:aspect-auto relative order-1 lg:order-2">
          <img
            src={imageUrl}
            alt="Close-up of Blue and Yellow Macaw Parrot"
            className="w-full h-full object-cover rounded-[30px] lg:rounded-r-none lg:rounded-l-[50px] shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
