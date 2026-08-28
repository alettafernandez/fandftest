'use client'

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Container from "../../ui/Container/Container";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";

export default function MissionVision({ title, description, missionList, visionText }) {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  const activeTitle = title || "Mission & Vision";
  const activeDesc = description || "Flora & Fauna was created with a simple vision — to build a destination where people of all ages can experience the beauty of nature, interact with animals responsibly, and create unforgettable memories with family and friends.";
  const activeVision = visionText || "To become India's most loved eco wildlife and experiential destination by creating meaningful connections between people, nature, and animals.";

  const activeMissions = missionList && missionList.length > 0
    ? missionList.map(item => item.text)
    : [
        "To provide safe and interactive wildlife experiences for families and travelers.",
        "To promote eco tourism and environmental awareness.elegance.",
        "To create educational experiences about exotic animals, plants, and biodiversity.",
        "To maintain a sustainable and eco-friendly environment.",
        "To inspire future generations to value and protect nature."
      ];

  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax animation values as the page scrolls
  const y = useTransform(scrollYProgress, (v) => {
    const start = isMobile ? 0 : -80;
    const end = isMobile ? 40 : 100;
    return start + v * (end - start);
  });
  const x = useTransform(scrollYProgress, (v) => {
    const start = isMobile ? 10 : 40;
    const end = isMobile ? -10 : -40;
    return start + v * (end - start);
  });
  const rotate = useTransform(scrollYProgress, (v) => {
    const start = -27;
    const end = -33;
    return start + v * (end - start);
  });

  return (
    <section ref={containerRef} className="relative w-full bg-[#005283] text-white pt-[100px] pb-[100px] overflow-visible z-10">
      {/* Dynamic Overlapping Grey Parrot with Scroll Parallax and Bobbing */}
      <motion.div
        style={{ y, x, rotate }}
        className="absolute top-20 lg:-top-10 right-[5%] lg:right-[20%] xl:right-[360px] w-20 h-20 lg:w-[220px] lg:h-[220px] z-20 select-none pointer-events-none"
      >
        <div className="w-full h-full animate-float-parrot">
          <Image
            src="/assets/images/about/grey-parrot.png"
            alt="Flying Grey Parrot"
            width={220}
            height={220}
            className="w-full h-full object-contain"
            priority
          />
        </div>
      </motion.div>


      {/* Watermark Logo Background */}
      <div className="absolute bottom-[70px] right-0 w-[300px] h-[310px] md:w-[454px] md:h-[469px] pointer-events-none select-none z-0 opacity-100">
        <Image
          src="/assets/images/about/logo-cut.svg"
          alt="Watermark Leaf Background"
          width={454}
          height={469}
          className="w-full h-full object-contain"
        />
      </div>

      <Container size="wide" className="relative z-10">
        {/* Title */}
        <SectionHeadingSplitAnimation
          solidText=""
          italicText={activeTitle}
          align="left"
          light
          className="mb-16"
          italicSizeClasses="text-[72px] leading-[100%] tracking-[-1%]"
        />

        {/* Indented Content Section */}
        <div className="md:pl-24 max-w-[1100px] flex flex-col space-y-12">
          {/* Main Paragraph */}
          <p className="font-sans text-[20px] md:text-[36px] font-normal leading-[32px] md:leading-[40px] tracking-[-1%] text-white">
            {activeDesc}
          </p>

          {/* List Sections */}
          <div className="flex flex-col space-y-10">
            {/* MISSION */}
            <div className="flex items-start gap-6">
              {/* Icon Container */}
              <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FFEFE9] flex items-center justify-center shadow-lg mt-2">
                <img
                  src="/assets/icons/about/mission.svg"
                  alt="Mission"
                  className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
                />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-3 pt-1 sm:pt-2">
                <h3 className="md:text-[16px] text-[14px] font-semibold tracking-[-1%] leading-[100%] text-white uppercase select-none">
                  MISSION
                </h3>
                <ul className="font-sans list-none space-y-2 font-normal text-[16px] sm:text-[15px] leading-[26px] tracking-[0%] text-white">
                  {activeMissions.map((text, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-white">•</span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* VISION */}
            <div className="flex items-start gap-6">
              {/* Icon Container */}
              <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shadow-lg mt-2">
                <img
                  src="/assets/icons/about/vision.svg"
                  alt="Vision"
                  className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
                />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-3 pt-2 sm:pt-3">
                <h3 className="md:text-[16px] text-[14px] font-semibold tracking-[-1%] leading-[100%] text-white uppercase select-none">
                  VISION
                </h3>
                <p className="font-sans font-normal text-[16px] sm:text-[15px] leading-[26px] tracking-[0%] text-white">
                  {activeVision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
