// 'use client'

// import { useState } from 'react'
// import {
//   curatedExp1,
//   curatedExp2,
//   curatedExp3,
//   curatedExp4,
//   curatedExp5,
//   curatedExp6,
//   PDF_LOREM_CURATED,
// } from '@/lib/assets'

// /** 1 emu · 2 cockatoo · 3 rabbit · 4 ferret · 5 snake · 6 macaw */
// const CURATED_IMAGES = [
//   { src: curatedExp1, alt: 'Emu at Flora & Fauna', slot: 'emu' },
//   { src: curatedExp2, alt: 'Cockatoo at Flora & Fauna', slot: 'cockatoo' },
//   { src: curatedExp3, alt: 'Rabbit at Flora & Fauna', slot: 'rabbit' },
//   { src: curatedExp4, alt: 'Ferret at Flora & Fauna', slot: 'ferret' },
//   { src: curatedExp5, alt: 'Snake at Flora & Fauna', slot: 'snake' },
//   { src: curatedExp6, alt: 'Macaw at Flora & Fauna', slot: 'macaw' },
// ]

// export function CuratedExperience() {
//   const [hovered, setHovered] = useState(false)

//   return (
//     <section
//       id="curated-experience"
//       className={`curated-experience section-padding relative overflow-x-hidden${
//         hovered ? ' curated-experience--hovered' : ''
//       }`}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       <div className="container-main">
//         <div className="curated-experience__scene">
//           <div className="curated-experience__content">
//             <div className="curated-experience__headings">
//               <h2 className="curated-experience__heading-sans">OUR CURATED</h2>
//               <p className="curated-experience__heading-serif">Experience</p>
//             </div>
//             <p className="curated-experience__body">
//               {PDF_LOREM_CURATED}
//             </p>
//           </div>

//           <div className="curated-experience__gallery">
//             {CURATED_IMAGES.map((img) => (
//               <div
//                 key={img.slot}
//                 className={`curated-experience__float curated-experience__float--${img.slot}`}
//               >
//                 <div className={`curated-experience__card curated-experience__card--${img.slot}`}>
//                   <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SectionHeadingSplitAnimation } from "@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";

const floatingImages = [
  {
    id: 1,
    src: "/assets/images/home/curated-experiences/curated-1.png",
    top: "15%",
    left: "10%",
    width: 200,
    height: 260,
    startScale: 1,
    endScale: 1.4,
    visibleRange: [0, 0.25],
    zIndex: 10,
    mobileTop: "12%",
    mobileLeft: "5%",
  },
  {
    id: 2,
    src: "/assets/images/home/curated-experiences/curated-2.JPG",
    top: "10%",
    left: "75%",
    width: 220,
    height: 300,
    startScale: 1,
    endScale: 1.5,
    visibleRange: [0, 0.28],
    zIndex: 5,
    mobileTop: "10%",
    mobileLeft: "68%",
  },
  {
    id: 3,
    src: "/assets/images/home/curated-experiences/curated-3.png",
    top: "45%",
    left: "85%",
    width: 180,
    height: 240,
    startScale: 1,
    endScale: 1.6,
    visibleRange: [0.07, 0.35],
    zIndex: 2,
    mobileTop: "72%",
    mobileLeft: "68%",
  },
  {
    id: 4,
    src: "/assets/images/home/curated-experiences/curated-14.JPG",
    top: "65%",
    left: "5%",
    width: 180,
    height: 240,
    startScale: 1,
    endScale: 1.5,
    visibleRange: [0.14, 0.42],
    zIndex: 15,
    mobileTop: "74%",
    mobileLeft: "5%",
  },
  {
    id: 5,
    src: "/assets/images/home/curated-experiences/curated-5.png",
    top: "70%",
    left: "60%",
    width: 240,
    height: 320,
    startScale: 1,
    endScale: 1.4,
    visibleRange: [0.21, 0.49],
    zIndex: 8,
    mobileTop: "72%",
    mobileLeft: "65%",
  },
  {
    id: 6,
    src: "/assets/images/home/curated-experiences/curated-7.JPG",
    top: "20%",
    left: "45%",
    width: 140,
    height: 190,
    startScale: 1,
    endScale: 2,
    visibleRange: [0.28, 0.56],
    zIndex: 1,
    mobileTop: "14%",
    mobileLeft: "8%",
  },
  {
    id: 7,
    src: "/assets/images/home/curated-experiences/curated-8.JPG",
    top: "5%",
    left: "35%",
    width: 160,
    height: 220,
    startScale: 1,
    endScale: 1.5,
    visibleRange: [0.35, 0.63],
    zIndex: 4,
    mobileTop: "12%",
    mobileLeft: "70%",
  },
  {
    id: 8,
    src: "/assets/images/home/curated-experiences/curated-9.JPG",
    top: "80%",
    left: "20%",
    width: 180,
    height: 240,
    startScale: 1,
    endScale: 1.7,
    visibleRange: [0.42, 0.7],
    zIndex: 3,
    mobileTop: "76%",
    mobileLeft: "8%",
  },
  {
    id: 9,
    src: "/assets/images/home/curated-experiences/curated-6.JPG",
    top: "50%",
    left: "70%",
    width: 200,
    height: 270,
    startScale: 1,
    endScale: 1.6,
    visibleRange: [0.49, 0.77],
    zIndex: 12,
    mobileTop: "70%",
    mobileLeft: "68%",
  },
  {
    id: 10,
    src: "/assets/images/home/curated-experiences/curated-4.png",
    top: "25%",
    left: "15%",
    width: 210,
    height: 280,
    startScale: 1,
    endScale: 1.4,
    visibleRange: [0.56, 0.84],
    zIndex: 7,
    mobileTop: "10%",
    mobileLeft: "5%",
  },
  {
    id: 11,
    src: "/assets/images/home/curated-experiences/curated-10.JPG",
    top: "40%",
    left: "5%",
    width: 170,
    height: 230,
    startScale: 1,
    endScale: 1.8,
    visibleRange: [0.63, 0.91],
    zIndex: 9,
    mobileTop: "72%",
    mobileLeft: "5%",
  },
  {
    id: 12,
    src: "/assets/images/home/curated-experiences/curated-11.JPG",
    top: "15%",
    left: "85%",
    width: 190,
    height: 260,
    startScale: 1,
    endScale: 1.5,
    visibleRange: [0.7, 0.98],
    zIndex: 6,
    mobileTop: "8%",
    mobileLeft: "68%",
  },
  {
    id: 13,
    src: "/assets/images/home/curated-experiences/curated-12.JPG",
    top: "75%",
    left: "40%",
    width: 200,
    height: 270,
    startScale: 1,
    endScale: 1.6,
    visibleRange: [0.77, 1.0],
    zIndex: 11,
    mobileTop: "74%",
    mobileLeft: "70%",
  },
  {
    id: 14,
    src: "/assets/images/home/curated-experiences/curated-13.JPG",
    top: "55%",
    left: "25%",
    width: 180,
    height: 240,
    startScale: 1,
    endScale: 1.5,
    visibleRange: [0.84, 1.0],
    zIndex: 13,
    mobileTop: "70%",
    mobileLeft: "5%",
  },
];

const CuratedExperience = ({ solidText, italicText, description, images }) => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const activeImages = images && images.length > 0
    ? floatingImages.slice(0, images.length).map((imgObj, i) => {
      const strapiImg = images[i];
      const relativeUrl = strapiImg?.formats?.medium?.url || strapiImg?.formats?.small?.url || strapiImg?.url;
      return {
        ...imgObj,
        src: getStrapiMedia(relativeUrl) || imgObj.src
      };
    })
    : floatingImages;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative h-[200vh] md:h-[300vh] bg-[#F5F5F5]">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute top-[15%] left-0 w-full whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.06]">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="text-[40px] md:text-[100px] font-black uppercase text-[#E89600] tracking-[0.2em] inline-block"
          >
            FLORA FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp; FLORA
            FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp;
          </motion.div>
        </div>

        <div className="absolute top-[35%] left-0 w-full whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.04]">
          <motion.div
            animate={{ x: [-1200, 0] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="text-[30px] md:text-[80px] font-black uppercase text-[#E89600] tracking-widest inline-block"
          >
            FLORA FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp; FLORA
            FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp;
          </motion.div>
        </div>

        <div className="absolute top-[55%] left-0 w-full whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.05]">
          <motion.div
            animate={{ x: [0, -1500] }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="text-[50px] md:text-[140px] font-black uppercase text-[#E89600] tracking-[0.3em] inline-block"
          >
            FLORA FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp; FLORA
            FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp;
          </motion.div>
        </div>

        <div className="absolute top-[75%] left-0 w-full whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.04]">
          <motion.div
            animate={{ x: [-1000, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="text-[35px] md:text-[90px] font-black uppercase text-[#E89600] tracking-[0.15em] inline-block"
          >
            FLORA FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp; FLORA
            FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp;
          </motion.div>
        </div>

        <div className="absolute top-[90%] left-0 w-full whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.03]">
          <motion.div
            animate={{ x: [0, -800] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-[25px] md:text-[60px] font-black uppercase text-[#E89600] tracking-[0.4em] inline-block"
          >
            FLORA FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp; FLORA
            FAUNA &nbsp;&bull;&nbsp; FLORA FAUNA &nbsp;&bull;&nbsp;
          </motion.div>
        </div>
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {activeImages.map((img) => (
          <ZoomImage
            key={img.id}
            img={img}
            progress={smoothProgress}
            isMobile={isMobile}
          />
        ))}

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <div className="w-full max-w-[55rem] mx-auto text-black flex flex-col items-center justify-center gap-4">
            {(() => {
              const rawText = solidText || "OUR CURATED";
              const words = rawText.split(/\s+/).filter(Boolean);
              let activeSolid;
              if (words.length <= 2) {
                activeSolid = [words.join(" ")];
              } else if (words.length === 4) {
                activeSolid = [`${words[0]} ${words[1]}`, `${words[2]} ${words[3]}`];
              } else if (words.length === 3) {
                activeSolid = [`${words[0]} ${words[1]}`, words[2]];
              } else {
                const mid = Math.ceil(words.length / 2);
                activeSolid = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
              }
              return (
                <SectionHeadingSplitAnimation
                  solidText={activeSolid}
                  italicText={italicText || "Experience"}
                  align="center"
                  breakItalic={true}
                  sizeClasses="text-[30px] sm:text-[36px] md:text-[38px] lg:text-[clamp(3.5rem,5.625vw,4.5rem)] !leading-[1.1]"
                  italicSizeClasses="text-[32px] sm:text-[38px] md:text-[40px] lg:text-[clamp(3.75rem,6vw,4.75rem)] text-[#121212] !mt-0 !leading-[1.1]"
                  className="flex flex-col items-center justify-center text-center max-w-[55rem] mx-auto whitespace-normal md:whitespace-nowrap gap-2"
                  triggerRef={containerRef}
                />
              );
            })()}
            <p className="pointer-events-auto m-0 mt-4 max-w-[var(--curated-body-max-width)] mx-auto font-sans text-[13px] md:text-[14px] lg:text-[15px] xl:text-[var(--curated-body-size)] font-normal leading-[1.6] text-[#3B3B3B]">
              {description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ZoomImage = ({ img, progress, isMobile }) => {
  const [start, end] = img.visibleRange;
  const fadeInPoint = start;
  const stayPoint = start + 0.1;
  const fadeOutPoint = end - 0.1;
  const exitPoint = end;

  const scale = useTransform(
    progress,
    [fadeInPoint, exitPoint],
    [img.startScale, img.endScale],
  );

  const opacity = useTransform(
    progress,
    [fadeInPoint, stayPoint, fadeOutPoint, exitPoint],
    [0, 1, 1, 0],
  );

  const yMoveValue = isMobile ? [-20, 50] : [50, -150];
  const xMoveValue = isMobile ? [-10, 30] : [30, -80];

  const yMove = useTransform(progress, [fadeInPoint, exitPoint], yMoveValue);
  const xMove = useTransform(progress, [fadeInPoint, exitPoint], xMoveValue);

  const width = isMobile ? img.width * 0.5 : img.width;
  const height = isMobile ? img.height * 0.5 : img.height;

  const top = isMobile && img.mobileTop ? img.mobileTop : img.top;
  const left = isMobile && img.mobileLeft ? img.mobileLeft : img.left;

  return (
    <motion.div
      style={{
        top,
        left,
        width,
        height,
        zIndex: img.zIndex,
        scale,
        opacity,
        x: xMove,
        y: yMove,
      }}
      className="absolute pointer-events-none md:pointer-events-auto"
    >
      <div className="relative w-full h-full overflow-hidden rounded-sm shadow-xl">
        <Image
          src={img.src}
          alt={`Visual element ${img.id}`}
          fill
          sizes="(max-width: 768px) 110px, 220px"
          className="object-cover"
        />
      </div>
    </motion.div>
  );
};

export { CuratedExperience };
