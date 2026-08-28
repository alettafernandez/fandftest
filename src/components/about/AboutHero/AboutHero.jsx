'use client'

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SquareVideo from "../../ui/SquareVideo/SquareVideo";
import Container from "../../ui/Container/Container";
import { revealSplitEntrance } from "@/lib/animations/scrollReveal";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";

export default function AboutHero({ solidText, italicText, video, poster, paragraph1, paragraph2, paragraph3 }) {
  const videoCardRef = useRef(null);
  const contentColRef = useRef(null);

  const activeSolidText = solidText || "ABOUT";
  const activeItalicText = italicText || "Flora & Fauna";

  const p1 = paragraph1 || "Nestled in the heart of Adimaly, Kerala, Flora & Fauna is a unique pet park that brings together the best of nature and wildlife. Our park offers a diverse range of exotic pets, including rare birds, reptiles, and small mammals, making it an unforgettable experience for animal enthusiasts. Alongside our fascinating animal collection, we take pride in our lush gardens, which feature a wide variety of flowering plants, indoor greenery, and outdoor plants. Whether you're looking to explore nature or simply unwind in a peaceful setting, Flora & Fauna offers something for everyone.";
  const p2 = paragraph2 || "Our park is not only a sanctuary for pets and plants but also a place to experience the beauty of nature up close. From strolling through our vibrant gardens to interacting with our exotic animals, every visit promises a refreshing and educational experience. We also offer fresh tropical fruits and homegrown produce, allowing visitors to taste the fruits of our labor. Come visit us and immerse yourself in the harmony of Flora & Fauna.";
  const p3 = paragraph3 || "What started as a passion for exotic animals and nature conservation has now grown into one of Kerala's most unique eco tourism experiences.";

  const videoUrl = getStrapiMedia(video?.url) || video?.url || "/assets/videos/common/intro-video.mp4";
  const posterUrl = getStrapiMedia(poster?.url) || poster?.url || "";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate split entrance columns on mount immediately without ScrollTrigger (since this is above the fold)
      revealSplitEntrance(videoCardRef.current, contentColRef.current, {
        delay: 0.15,
        triggerScroll: false,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full pt-20 pb-16 md:pb-24 bg-[#ffffff]">
      <Container size="narrow">
        {/* Title Section */}
        <SectionHeadingSplitAnimation
          as="h1"
          solidText={activeSolidText}
          italicText={activeItalicText}
          align="center"
          triggerScroll={false}
          className="mb-8 md:mb-12 xl:mb-[60px]"
        />

        {/* Content Grid Container with splitting entrance */}
        <div
          className="mx-auto flex flex-col lg:flex-row justify-between items-center w-full lg:h-[480px] xl:h-[520px] gap-8 lg:gap-0"
        >
          {/* Left Column: Reusable Loop Video (Slide from Left) */}
          <div ref={videoCardRef} className="w-full md:max-w-[600px] md:mx-auto lg:w-[48%] lg:mx-0 lg:h-full aspect-square lg:aspect-auto">
            <SquareVideo
              src={videoUrl}
              poster={posterUrl}
              aspectRatio=""
              className="w-full h-full rounded-[2rem]"
            />
          </div>

          {/* Right Column: Paragraph Content (Slide from Right) */}
          <div ref={contentColRef} className="flex flex-col gap-8 w-full md:max-w-[600px] md:mx-auto lg:w-[48%] lg:mx-0 text-[#3B3B3B] text-[16px] font-[400] leading-[22px] font-sans tracking-[-1%]">
            <p>{p1}</p>
            <p>{p2}</p>
            <p>{p3}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
