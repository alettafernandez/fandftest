"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Global Shared Gradients for the birds
const GlobalSharedGradients = () => (
  <svg style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
    <defs>
      {/* Scarlet Macaw Gradients */}
      <radialGradient id="scarlet-body-3d" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#f43f5e" />
        <stop offset="60%" stopColor="#dc2626" />
        <stop offset="100%" stopColor="#881337" />
      </radialGradient>
      <linearGradient id="scarlet-beak" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="100%" stopColor="#fef08a" />
      </linearGradient>

      {/* Blue & Yellow Macaw Gradients */}
      <radialGradient id="blue-macaw-back" cx="30%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="60%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#1e3a8a" />
      </radialGradient>
      <radialGradient id="blue-macaw-belly" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="70%" stopColor="#eab308" />
        <stop offset="100%" stopColor="#9a3412" />
      </radialGradient>

      {/* Cockatoo Gradients */}
      <radialGradient id="cockatoo-body-3d" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="80%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </radialGradient>
    </defs>
  </svg>
);

// 3D Layered Bird Component
const Bird3D = ({ BodyComponent, WingComponent, duration = 1.2 }) => {
  const transitionConfig = {
    repeat: Infinity,
    duration: duration,
    ease: "easeInOut",
  };

  return (
    <div
      className="relative pointer-events-none"
      style={{
        width: "100%",
        height: "100%",
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      {/* Far Wing Wrapper (visually behind, translateZ -8px) */}
      <motion.div
        className="absolute inset-0"
        style={{
          transformOrigin: "52% 40%",
          transformStyle: "preserve-3d",
          zIndex: 1,
          filter: "brightness(0.7) contrast(1.1)", // shadow effect
        }}
        animate={{
          rotateX: [55, 0, -45, 10, 55],
          rotateY: [5, 0, -5, 0, 5],
          translateZ: -8,
        }}
        transition={transitionConfig}
      >
        <WingComponent duration={duration} />
      </motion.div>

      {/* Body Wrapper (layered middle, translateZ 0px) */}
      <motion.div
        className="absolute inset-0"
        style={{
          zIndex: 2,
          transformStyle: "preserve-3d",
        }}
        animate={{
          y: [2, -3, 2, 4, 2], // bobs up during downstroke, down during upstroke
          rotateZ: [-2, 3, -1, -3, -2], // pitch bobbing
          translateZ: 0,
        }}
        transition={transitionConfig}
      >
        <BodyComponent />
      </motion.div>

      {/* Near Wing Wrapper (visually in front, translateZ 8px) */}
      <motion.div
        className="absolute inset-0"
        style={{
          transformOrigin: "52% 40%",
          transformStyle: "preserve-3d",
          zIndex: 3,
        }}
        animate={{
          rotateX: [-55, 0, 45, -10, -55],
          rotateY: [-5, 0, 5, 0, -5],
          translateZ: 8,
        }}
        transition={transitionConfig}
      >
        <WingComponent duration={duration} />
      </motion.div>
    </div>
  );
};

// Bird Breed 1: Scarlet Macaw Parts
const ScarletMacawBody = () => (
  <svg viewBox="0 0 100 70" className="w-full h-full">
    {/* Long Blue & Red Tail Feathers */}
    <path d="M 33,39 L 5,58 C 2,60 4,62 8,60 L 35,42 Z" fill="#dc2626" />
    <path d="M 31,39 L 0,65 C -2,67 1,67 4,64 L 33,41 Z" fill="#2563eb" />
    <path d="M 28,40 L -6,72 C -8,74 -5,75 -3,71 L 31,42 Z" fill="#b91c1c" />

    {/* Torso */}
    <path d="M 32,38 C 30,34 38,24 50,26 C 60,28 66,32 62,40 C 58,45 42,46 32,38 Z" fill="url(#scarlet-body-3d)" />
    {/* Chest highlight */}
    <path d="M 45,26 C 53,24 58,28 58,34 C 58,38 50,42 45,34" fill="#fb7185" opacity="0.35" />

    {/* Head & Face */}
    <circle cx="62" cy="22" r="10" fill="url(#scarlet-body-3d)" />
    <ellipse cx="66" cy="22" rx="4" ry="5" fill="#f8fafc" />
    <circle cx="65" cy="20" r="1.8" fill="#fef08a" />
    <circle cx="65" cy="20" r="1" fill="#0f172a" />
    {/* Beak */}
    <path d="M 69,18 Q 78,21 73,27 Q 70,29 68,26 L 68,20 Z" fill="url(#scarlet-beak)" />
    <path d="M 68,26 Q 72,27 70,30 L 67,28 Z" fill="#0f172a" />
  </svg>
);

const ScarletMacawWing = ({ duration }) => {
  const elbowRotate = [-15, 15, 5, -25, -15];
  const wristRotate = [-10, 20, 0, -30, -10];

  return (
    <svg viewBox="0 0 100 70" className="w-full h-full">
      {/* Humerus / Wing Base (Red) */}
      <g style={{ transformOrigin: "52px 28px" }}>
        <path d="M 52,28 C 47,20 43,16 38,15 L 43,26 Z" fill="#dc2626" />
        
        {/* Outer Wing (Elbow Joint) */}
        <motion.g
          animate={{ rotate: elbowRotate }}
          transition={{
            repeat: Infinity,
            duration: duration,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "38px 15px" }}
        >
          {/* Forearm / Yellow feathers */}
          <path d="M 38,15 C 32,10 26,8 20,8 L 25,18 Z" fill="#eab308" />
          
          {/* Primaries (Wrist Joint) */}
          <motion.g
            animate={{ rotate: wristRotate }}
            transition={{
              repeat: Infinity,
              duration: duration,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "20px 8px" }}
          >
            {/* Blue outer flight feathers */}
            <path d="M 20,8 C 12,5 4,4 0,8 L 7,18 Z" fill="#2563eb" />
            <path d="M 16,8 L 4,14" stroke="#1d4ed8" strokeWidth="1" />
            <path d="M 12,7 L 1,12" stroke="#1d4ed8" strokeWidth="1" />
          </motion.g>
        </motion.g>
      </g>
    </svg>
  );
};

// Bird Breed 2: Blue & Yellow Macaw Parts
const BlueYellowMacawBody = () => (
  <svg viewBox="0 0 100 70" className="w-full h-full">
    {/* Long Blue & Yellow Tail */}
    <path d="M 33,39 L 5,58 Q 15,48 35,42 Z" fill="url(#blue-macaw-back)" />
    <path d="M 31,39 L 0,65 Q 10,50 33,41 Z" fill="url(#blue-macaw-belly)" />

    {/* Golden Belly */}
    <path d="M 32,38 C 30,34 38,24 50,26 C 60,28 66,32 62,40 C 58,45 42,46 32,38 Z" fill="url(#blue-macaw-belly)" />
    <path d="M 44,26 C 46,23 55,22 62,28 C 58,35 48,34 44,26 Z" fill="url(#blue-macaw-back)" />

    <circle cx="62" cy="22" r="10" fill="url(#blue-macaw-back)" />
    <path d="M 68,14 Q 72,16 71,20 Q 66,17 68,14" fill="#22c55e" />
    <ellipse cx="66" cy="22" rx="4" ry="5" fill="#f8fafc" />
    <path d="M 64,22 Q 67,23 66,24" stroke="#0f172a" strokeWidth="0.6" fill="none" />
    <path d="M 63,20 Q 66,20 65,21" stroke="#0f172a" strokeWidth="0.6" fill="none" />
    
    <circle cx="65" cy="20" r="1.8" fill="#eab308" />
    <circle cx="65" cy="20" r="1" fill="#0f172a" />
    <path d="M 69,18 Q 78,21 73,27 Q 70,29 68,26 L 68,20 Z" fill="#1e293b" />
    <path d="M 68,26 Q 72,27 70,30 L 67,28 Z" fill="#0f172a" />
    <path d="M 58,28 Q 63,33 66,28 L 65,26 Q 61,30 58,26 Z" fill="#0f172a" />
  </svg>
);

const BlueYellowMacawWing = ({ duration }) => {
  const elbowRotate = [-15, 15, 5, -25, -15];
  const wristRotate = [-10, 20, 0, -30, -10];

  return (
    <svg viewBox="0 0 100 70" className="w-full h-full">
      <g style={{ transformOrigin: "52px 28px" }}>
        <path d="M 52,28 C 47,20 43,16 38,15 L 43,26 Z" fill="url(#blue-macaw-back)" />
        
        <motion.g
          animate={{ rotate: elbowRotate }}
          transition={{
            repeat: Infinity,
            duration: duration,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "38px 15px" }}
        >
          <path d="M 38,15 C 32,10 26,8 20,8 L 25,18 Z" fill="#0284c7" />
          
          <motion.g
            animate={{ rotate: wristRotate }}
            transition={{
              repeat: Infinity,
              duration: duration,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "20px 8px" }}
          >
            <path d="M 20,8 C 12,5 4,4 0,8 L 7,18 Z" fill="#38bdf8" />
            <path d="M 16,8 L 4,14" stroke="#0284c7" strokeWidth="1" />
          </motion.g>
        </motion.g>
      </g>
    </svg>
  );
};

// Bird Breed 3: Cockatoo Parts
const CockatooBody = () => (
  <svg viewBox="0 0 100 70" className="w-full h-full">
    <path d="M 33,39 L 10,52 C 15,48 35,42 Z" fill="url(#cockatoo-body-3d)" />
    <path d="M 31,39 L 15,55 C 18,50 33,41 Z" fill="#fef08a" opacity="0.5" />

    <path d="M 32,38 C 30,34 38,24 50,26 C 60,28 66,32 62,40 C 58,45 42,46 32,38 Z" fill="url(#cockatoo-body-3d)" />
    <path d="M 40,28 C 45,26 52,28 52,33 C 52,36 45,38 40,32" fill="#e2e8f0" opacity="0.4" />

    <circle cx="62" cy="22" r="10" fill="url(#cockatoo-body-3d)" />
    <circle cx="65" cy="20" r="1.8" fill="#334155" />
    <circle cx="65" cy="20" r="1" fill="#000000" />
    <path d="M 69,18 Q 78,21 73,27 Q 70,29 68,26 L 68,20 Z" fill="#475569" />
    <path d="M 68,26 Q 72,27 70,30 L 67,28 Z" fill="#1e293b" />
    <path d="M 60,13 C 58,4 48,0 42,2 C 45,6 52,10 57,14 Z" fill="#facc15" />
    <path d="M 58,11 C 56,1 46,-3 40,-1 C 43,3 50,7 55,12 Z" fill="#facc15" />
  </svg>
);

const CockatooWing = ({ duration }) => {
  const elbowRotate = [-15, 15, 5, -25, -15];
  const wristRotate = [-10, 20, 0, -30, -10];

  return (
    <svg viewBox="0 0 100 70" className="w-full h-full">
      <g style={{ transformOrigin: "52px 28px" }}>
        <path d="M 52,28 C 47,20 43,16 38,15 L 43,26 Z" fill="url(#cockatoo-body-3d)" />
        
        <motion.g
          animate={{ rotate: elbowRotate }}
          transition={{
            repeat: Infinity,
            duration: duration,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "38px 15px" }}
        >
          <path d="M 38,15 C 32,10 26,8 20,8 L 25,18 Z" fill="url(#cockatoo-body-3d)" />
          
          <motion.g
            animate={{ rotate: wristRotate }}
            transition={{
              repeat: Infinity,
              duration: duration,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "20px 8px" }}
          >
            <path d="M 20,8 C 12,5 4,4 0,8 L 7,18 Z" fill="#fef08a" opacity="0.75" />
          </motion.g>
        </motion.g>
      </g>
    </svg>
  );
};

export default function FlyingBirdsTransition() {
  const containerRef = useRef(null);
  const animationTimeoutRef = useRef(null);

  const [isAnimating, setIsAnimating] = useState(false);
  const [triggerKey, setTriggerKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  // Check reduced motion settings
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Section Observer to trigger diagonal flight transition
  useEffect(() => {
    if (reducedMotion) return;

    // Observe all main sections on the page
    const elements = Array.from(
      document.querySelectorAll("main > *, section, [data-section]")
    );
    const sections = Array.from(new Set(elements)).filter((el) => {
      if (!el.getBoundingClientRect) return false;
      const rect = el.getBoundingClientRect();
      return rect.height > 180 && el.tagName !== "HEADER" && el.tagName !== "FOOTER";
    });

    if (!sections.length) return;

    let activeSectionIndex = null;

    const handleIntersection = (entries) => {
      const intersecting = entries.filter((e) => e.isIntersecting);
      if (intersecting.length > 0) {
        intersecting.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topIntersecting = intersecting[0].target;
        const currentIdx = sections.indexOf(topIntersecting);

        if (activeSectionIndex !== null && activeSectionIndex !== currentIdx) {
          // Trigger the flight transition
          setTriggerKey((prev) => prev + 1);
          setIsAnimating(true);

          if (animationTimeoutRef.current) {
            clearTimeout(animationTimeoutRef.current);
          }
          // Birds fly for 10s (slower, majestic flight)
          animationTimeoutRef.current = setTimeout(() => {
            setIsAnimating(false);
          }, 11000);
        }

        activeSectionIndex = currentIdx;
      }
    };

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: "-25% 0px -25% 0px",
      threshold: 0.2,
    });

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      observer.disconnect();
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999] overflow-hidden"
    >
      <GlobalSharedGradients />
      
      {/* Animation Layer */}
      {isAnimating && (
        <div key={triggerKey} className="absolute inset-0 z-20" style={{ transformStyle: "preserve-3d" }}>
          {/* Scarlet Macaw */}
          <motion.div
            className="absolute w-[95px] h-[66.5px]"
            initial={{ x: "-120px", y: "105vh", rotate: -35 }}
            animate={{
              x: `${window.innerWidth + 120}px`,
              y: "-15vh",
            }}
            transition={{
              duration: 8.8,
              ease: "linear",
              delay: 0.25,
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <Bird3D BodyComponent={ScarletMacawBody} WingComponent={ScarletMacawWing} duration={1.2} />
          </motion.div>

          {/* Blue & Yellow Macaw */}
          <motion.div
            className="absolute w-[100px] h-[70px]"
            initial={{ x: "-120px", y: "95vh", rotate: -35 }}
            animate={{
              x: `${window.innerWidth + 120}px`,
              y: "-20vh",
            }}
            transition={{
              duration: 8.0,
              ease: "linear",
              delay: 0,
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <Bird3D BodyComponent={BlueYellowMacawBody} WingComponent={BlueYellowMacawWing} duration={1.1} />
          </motion.div>

          {/* Cockatoo */}
          <motion.div
            className="absolute w-[85px] h-[59.5px]"
            initial={{ x: "-120px", y: "115vh", rotate: -35 }}
            animate={{
              x: `${window.innerWidth + 120}px`,
              y: "-10vh",
            }}
            transition={{
              duration: 9.8,
              ease: "linear",
              delay: 0.6,
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <Bird3D BodyComponent={CockatooBody} WingComponent={CockatooWing} duration={0.95} />
          </motion.div>
        </div>
      )}
    </div>
  );
}

