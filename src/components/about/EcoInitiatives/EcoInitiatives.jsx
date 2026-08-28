import { useEffect, useRef } from "react";


import Container from "../../ui/Container/Container";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { revealSplitEntrance } from "@/lib/animations/scrollReveal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getStrapiMedia } from "@/lib/strapi";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LOCAL_INITIATIVES = [
  {
    id: 1,
    title: "Green landscape\npreservation",
    image: "/assets/images/about/eco-initiatives/green-landscape-preservation.jpg",
  },
  {
    id: 2,
    title: "Reduced plastic\nusage",
    image: "/assets/images/about/eco-initiatives/reduced-plastic-usage.jpg",
  },
  {
    id: 3,
    title: "Natural waste\nmanagement practices",
    image: "/assets/images/about/eco-initiatives/natural-waste-management.jpg",
  },
  {
    id: 4,
    title: "Eco-friendly\ninfrastructure",
    image: "/assets/images/about/eco-initiatives/eco-friendly-infrastructure.jpg",
  },
  {
    id: 5,
    title: "Water conservation\nsystems",
    image: "/assets/images/about/eco-initiatives/water-conservation-systems.jpg",
  },
  {
    id: 6,
    title: "Farm-to-table freshness in our\njuice bar and restaurant",
    image: "/assets/images/about/eco-initiatives/juice-bar-restaurant.jpg",
  },
];

export default function EcoInitiatives({ solidText, italicText, description, initiatives }) {
  const containerRef = useRef(null);
  const titleWrapperRef = useRef(null);
  const descWrapperRef = useRef(null);

  const activeSolidText = solidText || "OUR ECO";
  const activeItalicText = italicText || "Initiatives";
  const activeDesc = description || "Sustainability is at the heart of everything we do. We focus on eco-conscious practices that help preserve the natural beauty of the environment while offering visitors a comfortable and enjoyable experience.";

  const activeInitiativesList = initiatives && initiatives.length > 0
    ? initiatives.map((item, idx) => ({
        id: item.id || idx + 1,
        title: item.title,
        image: getStrapiMedia(item.image?.url) || item.image?.url || LOCAL_INITIATIVES[idx % LOCAL_INITIATIVES.length].image
      }))
    : LOCAL_INITIATIVES;

  useEffect(() => {
    // 1. Left/Right split reveal for heading and description row
    revealSplitEntrance(titleWrapperRef.current, descWrapperRef.current, {
      delay: 0.1,
      start: "top 88%",
    });

    // 2. Staggered bounce from top reveal for all cards in grid, with image zoom reveal
    const ctx = gsap.context(() => {
      // Animate card wrappers
      gsap.from(".eco-card", {
        y: -80,
        opacity: 0,
        duration: 1.0,
        ease: "back.out(1.5)",
        stagger: 0.1,
        delay: 0.4,
        immediateRender: false,
        scrollTrigger: {
          trigger: ".eco-card",
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });

      // Animate images inside cards (smooth zoom-out reveal)
      gsap.from(".eco-card img", {
        scale: 1.3,
        duration: 1.4,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.4,
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".eco-card",
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [activeInitiativesList]);

  return (
    <section ref={containerRef} className="w-full pt-16 md:pt-[100px] pb-20 md:pb-[100px] bg-[#F5F5F5] overflow-hidden">
      <Container size="wide">
        {/* Title & Description Grid */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 md:mb-16 gap-6 lg:gap-12">
          {/* Title (Left) */}
          <div ref={titleWrapperRef} className="w-full lg:w-[45%]">
            <SectionHeadingSplitAnimation
              solidText={activeSolidText}
              italicText={activeItalicText}
              align="left"
            />
          </div>
          {/* Description (Right) */}
          <div ref={descWrapperRef} className="w-full lg:w-[50%] text-[#3B3B3B] text-justify text-[16px] lg:text-[16px] leading-[22px] tracking-[-1%] font-sans">
            <p>{activeDesc}</p>
          </div>
        </div>

        {/* Initiatives Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {activeInitiativesList.map((item) => (
            <div
              key={item.id}
              className="eco-card relative w-full aspect-[390/261] rounded-[12px] overflow-hidden group shadow-md transition-all duration-300 hover:shadow-xl"
            >
              {/* Card Image */}
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}

              {/* Dark Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10" />

              {/* Title Overlay at bottom-center */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center z-20">
                <p className="whitespace-pre-line font-sans text-white text-[16px] sm:text-[15px] lg:text-[18px] font-semibold leading-[22px] tracking-[0%] select-none">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
