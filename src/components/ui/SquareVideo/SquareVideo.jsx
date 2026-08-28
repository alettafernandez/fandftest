"use client";

import { useEffect, useRef, useState } from "react";

export default function SquareVideo({
  src,
  poster = "",
  className = "",
  aspectRatio = "aspect-square md:aspect-[1.1/1]",
}) {
  const videoRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay prevented on mount, retrying or waiting for interaction:", err);
      });
    }
  }, [isMounted, src]);

  if (!isMounted) {
    return (
      <div className={`w-full ${aspectRatio} rounded-[2rem] bg-zinc-100 animate-pulse`} />
    );
  }

  return (
    <div className={`relative w-full ${aspectRatio} rounded-[2rem] overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  );
}
