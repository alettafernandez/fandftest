'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DURATION, EASE, OFFSET } from './easings'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function revealUp(elements, options) {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 })
    return
  }

  gsap.from(elements, {
    y: OFFSET.revealY,
    opacity: 0,
    duration: DURATION.reveal,
    ease: EASE.outExpo,
    stagger: options?.stagger ?? DURATION.revealStagger,
    delay: options?.delay ?? 0,
    immediateRender: false,
    scrollTrigger: {
      trigger: elements,
      start: options?.start ?? 'top 85%',
      toggleActions: 'play none none none',
    },
  })
}

export function revealSplitHeading(sansEl, serifEl, trigger) {
  if (!sansEl || !serifEl || !trigger) return
  if (prefersReducedMotion()) {
    gsap.set([sansEl, serifEl], { opacity: 1, y: 0 })
    return
  }

  gsap.from(sansEl, {
    y: OFFSET.revealY,
    opacity: 0,
    duration: DURATION.reveal,
    ease: EASE.outExpo,
    immediateRender: false,
    scrollTrigger: { trigger, start: 'top 85%', toggleActions: 'play none none none' },
  })

  gsap.from(serifEl, {
    y: OFFSET.revealY,
    opacity: 0,
    duration: DURATION.reveal,
    ease: EASE.outExpo,
    delay: 0.15,
    immediateRender: false,
    scrollTrigger: { trigger, start: 'top 85%', toggleActions: 'play none none none' },
  })
}

export function revealFromLeft(elements, trigger) {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, x: 0 })
    return
  }

  gsap.from(elements, {
    x: -OFFSET.revealX,
    opacity: 0,
    duration: 0.5,
    ease: EASE.outExpo,
    stagger: 0.1,
    immediateRender: false,
    scrollTrigger: { trigger, start: 'top 80%', toggleActions: 'play none none none' },
  })
}

export function setupFloatAnimation(el, delay = 0) {
  if (prefersReducedMotion()) return

  gsap.to(el, {
    y: OFFSET.floatY,
    duration: DURATION.float + Math.random() * 2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay,
  })
}

export function animateBounceText(elementOrSelector, options = {}) {
  if (prefersReducedMotion()) return

  const elements = typeof elementOrSelector === 'string'
    ? document.querySelectorAll(elementOrSelector)
    : [elementOrSelector];

  elements.forEach((el) => {
    if (!el) return
    const text = el.textContent || ''
    el.innerHTML = '' // Clear content

    const words = text.split(/(\s+)/)
    const chars = []

    words.forEach((word) => {
      if (/^\s+$/.test(word)) {
        const spaceSpan = document.createElement('span')
        spaceSpan.style.display = 'inline-block'
        spaceSpan.innerHTML = '&nbsp;'
        el.appendChild(spaceSpan)
      } else {
        const wordSpan = document.createElement('span')
        wordSpan.style.display = 'inline-block'
        wordSpan.style.whiteSpace = 'nowrap'
        el.appendChild(wordSpan)

        word.split('').forEach((char) => {
          const charSpan = document.createElement('span')
          charSpan.style.display = 'inline-block'
          charSpan.textContent = char
          wordSpan.appendChild(charSpan)
          chars.push(charSpan)
        })
      }
    })

    gsap.from(chars, {
      y: options.y ?? -70,
      opacity: 0,
      duration: options.duration ?? 1.1,
      ease: options.ease ?? 'back.out(2.2)',
      stagger: options.stagger ?? 0.05,
      delay: options.delay ?? 0.5,
      scrollTrigger: options.triggerScroll !== false ? {
        trigger: options.trigger ?? el,
        start: options.start ?? 'top 88%',
        toggleActions: options.toggleActions ?? 'play none none none',
      } : undefined,
    })
  })
}

export function animateLettersLeftToRight(elementOrSelector, options = {}) {
  if (prefersReducedMotion()) return

  const elements = typeof elementOrSelector === 'string'
    ? document.querySelectorAll(elementOrSelector)
    : [elementOrSelector];

  elements.forEach((el) => {
    if (!el) return
    const text = el.textContent || ''
    el.innerHTML = '' // Clear content

    const words = text.split(/(\s+)/)
    const chars = []

    words.forEach((word) => {
      if (/^\s+$/.test(word)) {
        const spaceSpan = document.createElement('span')
        spaceSpan.style.display = 'inline-block'
        spaceSpan.innerHTML = '&nbsp;'
        el.appendChild(spaceSpan)
      } else {
        const wordSpan = document.createElement('span')
        wordSpan.style.display = 'inline-block'
        wordSpan.style.whiteSpace = 'nowrap'
        el.appendChild(wordSpan)

        word.split('').forEach((char) => {
          const charSpan = document.createElement('span')
          charSpan.style.display = 'inline-block'
          charSpan.textContent = char
          wordSpan.appendChild(charSpan)
          chars.push(charSpan)
        })
      }
    })

    gsap.from(chars, {
      x: options.x ?? -30,
      opacity: 0,
      duration: options.duration ?? 0.8,
      ease: options.ease ?? 'power3.out',
      stagger: options.stagger ?? 0.08,
      delay: options.delay ?? 0.2,
      scrollTrigger: options.triggerScroll !== false ? {
        trigger: options.trigger ?? el,
        start: options.start ?? 'top 88%',
        toggleActions: options.toggleActions ?? 'play none none none',
      } : undefined,
    })
  })
}

export function revealSplitEntrance(leftElement, rightElement, options = {}) {
  if (prefersReducedMotion()) return

  const trigger = options.trigger || leftElement || rightElement;

  if (leftElement) {
    gsap.from(leftElement, {
      x: options.leftX ?? -80,
      opacity: 0,
      duration: options.duration ?? 1.4,
      ease: options.ease ?? 'power3.out',
      delay: options.delay ?? 0.8,
      scrollTrigger: options.triggerScroll !== false ? {
        trigger: trigger,
        start: options.start ?? 'top 88%',
        toggleActions: 'play none none none',
      } : undefined,
    })
  }

  if (rightElement) {
    gsap.from(rightElement, {
      x: options.rightX ?? 80,
      opacity: 0,
      duration: options.duration ?? 1.4,
      ease: options.ease ?? 'power3.out',
      delay: options.delay ?? 0.8,
      scrollTrigger: options.triggerScroll !== false ? {
        trigger: trigger,
        start: options.start ?? 'top 88%',
        toggleActions: 'play none none none',
      } : undefined,
    })
  }
}

