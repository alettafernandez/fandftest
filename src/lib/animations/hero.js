'use client'

import gsap from 'gsap'
import { DURATION, EASE } from './easings'
import { prefersReducedMotion } from './scrollReveal'

export function animateHeroText(container) {
  if (!container) return

  const items = container.querySelectorAll('[data-hero-animate]')
  if (prefersReducedMotion()) {
    gsap.set(items, { opacity: 1, y: 0 })
    return
  }

  gsap.fromTo(
    items,
    { y: 40, opacity: 0, immediateRender: false },
    {
      y: 0,
      opacity: 1,
      duration: DURATION.heroText,
      ease: EASE.outExpo,
      stagger: DURATION.heroTextStagger,
      immediateRender: false,
    },
  )
}

export function crossfadeSlides(outgoing, incoming, onComplete) {
  if (!outgoing || !incoming) return

  if (prefersReducedMotion()) {
    gsap.set(outgoing, { opacity: 0 })
    gsap.set(incoming, { opacity: 1 })
    onComplete?.()
    return
  }

  const tl = gsap.timeline({ onComplete })
  tl.to(outgoing, { opacity: 0, duration: DURATION.heroSlide, ease: EASE.inOut })
  tl.fromTo(
    incoming,
    { opacity: 0 },
    { opacity: 1, duration: DURATION.heroSlide, ease: EASE.inOut },
    0,
  )
}

export function animateProgressBar(bar, duration, onComplete) {
  if (!bar) return

  gsap.fromTo(
    bar,
    { scaleX: 0, transformOrigin: 'left center' },
    {
      scaleX: 1,
      duration: prefersReducedMotion() ? 0 : duration,
      ease: EASE.linear,
      onComplete,
    },
  )
}
