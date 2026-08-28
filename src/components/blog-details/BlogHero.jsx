'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * BlogHero
 * Full-viewport hero image that sits behind the intro card.
 */
export function BlogHero({ src, alt }) {
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(imgRef.current,
        { scale: 1.15, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' }
      )
    }
  }, [src])

  return (
    <div className="relative w-full h-[55vh] md:h-[90vh] min-h-[280px] md:min-h-[400px] overflow-hidden bg-[#1a1a1a]">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-center block"
      />
      {/* Gradient overlay — black at top, fades to transparent at ~49% */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(181.07deg, #000000 -9.35%, rgba(0, 0, 0, 0) 48.83%)',
        }}
      />
    </div>
  )
}
