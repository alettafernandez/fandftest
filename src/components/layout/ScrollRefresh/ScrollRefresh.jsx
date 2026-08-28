'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ScrollRefresh() {
  const pathname = usePathname()

  useEffect(() => {
    // 1. Force the scroll back to the top of the viewport
    window.scrollTo(0, 0)

    // 2. Refresh GSAP ScrollTrigger after the new page DOM has finished layout calculations
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 250) // 250ms is optimal to let layout shifts settle

    return () => clearTimeout(timer)
  }, [pathname])

  return null
}
