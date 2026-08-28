'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const DEBUG_FRAMES = [
  '/images/reference/pdf-sections/hero.png',
  '/images/reference/pdf-sections/about.png',
  '/images/reference/pdf-sections/curated.png',
  '/images/reference/pdf-sections/features.png',
  '/images/reference/pdf-sections/visit.png',
  '/images/reference/pdf-sections/tickets.png',
  '/images/reference/pdf-sections/blogs.png',
  '/images/reference/pdf-sections/testimonials.png',
  '/images/reference/pdf-sections/faq.png',
  '/images/reference/pdf-sections/cta.png',
  '/images/reference/pdf-sections/footer.png',
  '/images/reference/home-pdf.png',
]

function DebugOverlayContent() {
  const searchParams = useSearchParams()
  const debug = searchParams?.get('debug') === '1'
  const frameIndex = Number(searchParams?.get('frame') ?? 0)

  if (!debug) return null

  const frame = DEBUG_FRAMES[frameIndex] ?? DEBUG_FRAMES[0]

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      <img
        src={frame}
        alt=""
        className="h-full w-full object-cover object-top opacity-50 mix-blend-multiply"
      />
    </div>
  )
}

export function DebugOverlay() {
  return (
    <Suspense fallback={null}>
      <DebugOverlayContent />
    </Suspense>
  )
}
