"use client";

import { useState, useRef, useEffect } from "react";
import Container from "../../ui/Container/Container";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";

export default function ExperiencesHero({ solidText, italicText, description, videos }) {
  const originalVideos = [
    { id: "ostrich", src: "/assets/videos/experience/ostrich.mp4", label: "Ostrich" },
    { id: "koi", src: "/assets/videos/experience/koi.mp4", label: "Koi Fish" },
    { id: "duck", src: "/assets/videos/experience/duck.mp4", label: "Black Swans" },
    { id: "parrot", src: "/assets/videos/experience/parrot.mp4", label: "Exotic Parrots" },
    { id: "iguana", src: "/assets/videos/experience/iguana.mp4", label: "Iguana" },
  ];

  const activeSolidText = solidText || "OUR";
  const activeItalicText = italicText || "Experiences";
  const activeDesc = description || "Discover immersive attractions, wildlife interactions, eco adventures, and family-friendly experiences designed for all age groups. From exotic animals to adventure zones and relaxing nature trails, every experience at Flora & Fauna is created to inspire excitement, curiosity, and connection with nature.";

  const activeVideos = videos && videos.length > 0
    ? videos.map((item, idx) => ({
        id: item.id || idx.toString(),
        src: getStrapiMedia(item.video?.url) || item.video?.url || "",
        label: item.label || ""
      })).filter(v => v.src)
    : originalVideos;

  const N = activeVideos.length;
  // Clone the array 3 times to achieve seamless infinite looping
  const displayVideos = [...activeVideos, ...activeVideos, ...activeVideos];

  // The real index range is [N, ..., 2N-1]
  // Index N + Math.floor(N / 2) is the center active item by default
  const [activeIndex, setActiveIndex] = useState(N + Math.floor(N / 2));
  const [disableTransition, setDisableTransition] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1200);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Drag/Swipe coordinates refs
  const startX = useRef(0);
  const dragOffset = useRef(0);
  const [draggedOffset, setDraggedOffset] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  useEffect(() => {
    setActiveIndex(N + Math.floor(N / 2));
  }, [N]);

  // Debounced boundary snap: wait for transition to complete before snapping back silently
  useEffect(() => {
    if (N === 0) return;
    if (activeIndex < N || activeIndex > 2 * N - 1) {
      const timer = setTimeout(() => {
        setDisableTransition(true);
        const relative = (activeIndex - N) % N;
        const wrapped = relative < 0 ? relative + N : relative;
        const equivalentIndex = wrapped + N;
        setActiveIndex(equivalentIndex);
      }, 500); // Matches transition duration (500ms)
      return () => clearTimeout(timer);
    }
  }, [activeIndex, N]);

  // Reset transition disabling after snap takes place
  useEffect(() => {
    if (disableTransition) {
      const timer = setTimeout(() => {
        setDisableTransition(false);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [disableTransition]);

  // Autoplay: advance slides automatically every 5 seconds. Clears properly when dragging or hovering.
  useEffect(() => {
    if (isDragging || isHovered) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeIndex, isHovered, isDragging]);

  // Determine base sizes and spacing (constant layout boxes for butter-smooth translation)
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  let wBase, hBase, gap;
  const scaleActive = 1.18;
  const scaleAdjacent = 0.92;
  const scaleFar = 0.65;
  let rActive, rAdjacent, rFar;

  if (isMobile) {
    wBase = 180;
    hBase = 186;
    gap = 12;
    rActive = "8px";
    rAdjacent = "8px";
    rFar = "8px";
  } else if (isTablet) {
    wBase = 260;
    hBase = 270;
    gap = 18;
    rActive = "10px";
    rAdjacent = "10px";
    rFar = "10px";
  } else {
    // Desktop: exact active card visual size of 403px by 417px with scaleActive = 1.18
    wBase = 342;
    hBase = 353;
    gap = 24;
    rActive = "12px";
    rAdjacent = "12px";
    rFar = "12px";
  }

  const handleDragStart = (clientX) => {
    setIsDragging(true);
    startX.current = clientX;
    dragOffset.current = 0;
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    const diff = clientX - startX.current;
    dragOffset.current = diff;
    setDraggedOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setDraggedOffset(0);

    const threshold = 50; // drag distance in px required to shift slide
    if (dragOffset.current < -threshold) {
      setActiveIndex((prev) => prev + 1);
    } else if (dragOffset.current > threshold) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    handleDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    handleDragMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  // Mouse handlers for desktop
  const handleMouseDown = (e) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleDragMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  const handleMouseLeave = () => {
    handleDragEnd();
  };

  // Compute exact translate offset to center active index perfectly (constant formula)
  const getTranslateX = () => {
    const beforeWidth = activeIndex * wBase;
    const totalGaps = activeIndex * gap;
    const halfActive = wBase / 2;

    return `calc(50vw - ${beforeWidth}px - ${totalGaps}px - ${halfActive}px + ${draggedOffset}px)`;
  };

  // Helper to get scale for an index
  const getScaleForIndex = (idx) => {
    const dist = Math.abs(idx - activeIndex);
    if (dist === 0) return scaleActive;
    if (dist === 1) return scaleAdjacent;
    return scaleFar;
  };

  // Compute exact visual shifts recursively to maintain perfectly uniform visual gaps
  const getVisualShifts = () => {
    const shifts = new Array(displayVideos.length).fill(0);

    // Left side recursion: shift items left or right relative to center active item
    for (let i = activeIndex - 1; i >= 0; i--) {
      const sCurrent = getScaleForIndex(i);
      const sNext = getScaleForIndex(i + 1);
      shifts[i] = wBase + shifts[i + 1] - (sNext * wBase) / 2 - (sCurrent * wBase) / 2;
    }

    // Right side recursion: shift items left or right relative to center active item
    for (let i = activeIndex + 1; i < displayVideos.length; i++) {
      const sCurrent = getScaleForIndex(i);
      const sPrev = getScaleForIndex(i - 1);
      shifts[i] = -wBase + shifts[i - 1] + (sCurrent * wBase) / 2 + (sPrev * wBase) / 2;
    }

    return shifts;
  };

  const visualShifts = getVisualShifts();



  // Premium timing function (easeOutExpo) for ultra-smooth movement
  const transitionStyle = disableTransition
    ? "none"
    : isDragging
      ? "none"
      : "transform 500ms cubic-bezier(0.16, 1, 0.3, 1)";

  const cardTransitionStyle = disableTransition
    ? "none"
    : "transform 500ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 500ms cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <section className="w-full pt-20 pb-16 md:pb-24 bg-[#ffffff] overflow-x-hidden relative flex flex-col items-center">
      {/* Title & Description Container */}
      <Container className="!max-w-[900px] text-center flex flex-col gap-[20px] mb-12 md:mb-16">
        <SectionHeadingSplitAnimation
          as="h1"
          solidText={activeSolidText}
          italicText={activeItalicText}
          align="center"
        />
        <p className="text-[#3B3B3B] text-center text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] tracking-[-1%] font-sans">
          {activeDesc}
        </p>
      </Container>

      {/* Video Slider Wrapper */}
      <div
        className="w-full overflow-visible relative select-none cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Carousel Track */}
        <div
          className="flex items-center will-change-transform py-4"
          style={{
            transform: `translateX(${getTranslateX()})`,
            gap: `${gap}px`,
            transition: transitionStyle,
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          {displayVideos.map((video, index) => {
            const isActive = index === activeIndex;
            const isAdjacent = Math.abs(index - activeIndex) === 1;

            let scale, borderRadius;
            if (isActive) {
              scale = scaleActive;
              borderRadius = rActive;
            } else if (isAdjacent) {
              scale = scaleAdjacent;
              borderRadius = rAdjacent;
            } else {
              scale = scaleFar;
              borderRadius = rFar;
            }

            const visualShift = visualShifts[index] || 0;

            return (
              <div
                key={`${video.id}-${index}`}
                onClick={() => {
                  if (!isDragging && activeIndex !== index) {
                    setActiveIndex(index);
                  }
                }}
                className="flex-shrink-0 cursor-pointer overflow-visible flex items-center justify-center"
                style={{
                  width: `${wBase}px`,
                  height: `${hBase}px`,
                }}
              >
                <div
                  className="w-full h-full overflow-hidden shadow-md origin-center"
                  style={{
                    transform: `translateX(${visualShift}px) scale(${scale})`,
                    borderRadius: borderRadius,
                    transition: cardTransitionStyle,
                  }}
                >
                  {isMounted ? (
                    <video
                      src={video.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover pointer-events-none select-none"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-100 animate-pulse" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center items-center gap-2 mt-8 md:mt-12 select-none">
        {activeVideos.map((video, index) => {
          const relativeActiveDot = ((activeIndex - N) % N + N) % N;
          const isActive = relativeActiveDot === index;
          return (
            <button
              key={`${video.id}-dot-${index}`}
              onClick={() => setActiveIndex(N + index)}
              className={`h-2 transition-all duration-300 rounded-full ${isActive ? "w-10 bg-zinc-900" : "w-2 bg-zinc-300 hover:bg-zinc-400"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          );
        })}
      </div>
    </section>
  );
}
