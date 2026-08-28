'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CircleCTA } from '@/components/ui/PillButton/PillButton'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'
import {
  animateHeroText,
  animateProgressBar,
  crossfadeSlides,
} from '@/lib/animations/hero'
import { DURATION } from '@/lib/animations/easings'
import { useReducedMotion } from '@/lib/hooks/useMediaQuery'
import { getStrapiMedia } from '@/lib/strapi'


const HERO_COPY = {
  title: 'WHERE NATURE',
  subtitle: '& Wild Life Meet',
  description:
    "Experience Kerala's Most Unique Eco Pet Park Where Exotic Animals, Lush Landscapes, And Unforgettable Moments Come Together.",
}

const SLIDES = [
  {
    video: '/assets/videos/home/hero/hero-exterior.mp4?v=2',
    poster: '/assets/images/home/hero/hero-poster-1.jpg?v=2',
    title: 'Explore The Park',
  },
  {
    video: '/assets/videos/home/hero/hero-animal.mp4?v=8',
    poster: '/assets/images/home/hero/hero-poster-2.jpg?v=8',
    title: 'Discover Exotic Pets',
  },
  {
    video: '/assets/videos/home/hero/hero-slide-3.mp4?v=8',
    poster: '/assets/images/home/hero/hero-poster-3.jpg?v=8',
    title: 'Plan Your Visit',
  },
]

function playFromStart(video) {
  video.currentTime = 0
  return video.play()
}

function loadAndPlay(video, shouldPlay) {
  const start = () => {
    if (shouldPlay) {
      void playFromStart(video).catch(() => { })
    } else {
      video.pause()
    }
  }

  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    start()
    return undefined
  }

  video.addEventListener('loadeddata', start, { once: true })
  video.load()
  return () => video.removeEventListener('loadeddata', start)
}

export function HeroCarousel({ solidText, italicText, description, slides }) {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(0)
  const isPlaying = true
  const textRef = useRef(null)
  const progressRef = useRef(null)
  const nextPreviewRef = useRef(null)
  const cardRef = useRef(null)
  const slideRefs = useRef([])
  const videoRefs = useRef([])
  const advanceTimeoutRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const heroCopy = {
    title: solidText || HERO_COPY.title,
    subtitle: italicText || HERO_COPY.subtitle,
    description: description || HERO_COPY.description,
  }

  const activeSlides =
    slides && slides.length > 0
      ? slides
        .map((s) => ({
          video: getStrapiMedia(s.video) || s.video,
          poster: getStrapiMedia(s.poster) || s.poster,
          title: s.title,
        }))
        .filter((s) => s.video)
      : SLIDES

  const nextIndex = (active + 1) % activeSlides.length
  const nextSlide = activeSlides[nextIndex]

  const goToSlide = useCallback((index) => {
    setActive((current) => {
      if (index === current) return current
      setPrev(current)
      return index
    })
  }, [])

  const advance = useCallback(() => {
    setActive((current) => {
      setPrev(current)
      return (current + 1) % activeSlides.length
    })
  }, [activeSlides.length])


  useEffect(() => {
    animateHeroText(textRef.current)
  }, [active])

  useEffect(() => {
    slideRefs.current.forEach((slide, i) => {
      if (!slide) return
      gsap.set(slide, { opacity: i === active ? 1 : 0 })
    })

    if (prev !== active) {
      crossfadeSlides(slideRefs.current[prev], slideRefs.current[active])
    }
  }, [active, prev])

  useEffect(() => {
    const cleanups = []

    videoRefs.current.forEach((video, i) => {
      if (!video) return
      if (i === active) {
        cleanups.push(loadAndPlay(video, isPlaying))
      } else {
        video.pause()
        video.currentTime = 0
      }
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup?.())
    }
  }, [active, isPlaying])

  useEffect(() => {
    const preview = nextPreviewRef.current
    if (!preview) return

    preview.pause()
    return loadAndPlay(preview, isPlaying)
  }, [active, nextSlide.video, isPlaying])

  useLayoutEffect(() => {
    if (advanceTimeoutRef.current) {
      clearTimeout(advanceTimeoutRef.current)
      advanceTimeoutRef.current = null
    }

    if (!isPlaying) return

    const intervalMs = DURATION.heroSlideInterval * 1000

    advanceTimeoutRef.current = setTimeout(() => {
      advanceTimeoutRef.current = null
      advance()
    }, intervalMs)

    const bar = progressRef.current
    if (bar && !reducedMotion) {
      gsap.killTweensOf(bar)
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' })
      animateProgressBar(bar, DURATION.heroSlideInterval)
    }

    return () => {
      if (advanceTimeoutRef.current) {
        clearTimeout(advanceTimeoutRef.current)
        advanceTimeoutRef.current = null
      }
      if (bar) gsap.killTweensOf(bar)
    }
  }, [active, advance, reducedMotion, isPlaying])

  useEffect(() => {
    const card = cardRef.current
    if (!card || reducedMotion) return

    // Idle float animation
    const floatTween = gsap.fromTo(
      card,
      { y: 0 },
      {
        y: -6,
        duration: 2.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      }
    )

    return () => {
      floatTween.kill()
    }
  }, [reducedMotion])

  useEffect(() => {
    const card = cardRef.current
    if (!card || prev === active || reducedMotion) return

    // squash-and-stretch bounce animation
    const tl = gsap.timeline()
    tl.to(card, { scaleX: 1.06, scaleY: 0.94, duration: 0.15, ease: 'power2.out' })
      .to(card, { scaleX: 0.96, scaleY: 1.04, duration: 0.15, ease: 'power2.inOut' })
      .to(card, { scaleX: 1.02, scaleY: 0.98, duration: 0.12, ease: 'power1.inOut' })
      .to(card, { scaleX: 1, scaleY: 1, duration: 0.1, ease: 'power1.inOut' })
  }, [active, prev, reducedMotion])

  return (
    <section className="relative grid grid-rows-[auto_1fr_auto] lg:grid-rows-[var(--header-bar-height)_minmax(0,1fr)_auto] w-full h-[560px] sm:h-[580px] md:h-[620px] lg:h-[var(--hero-used-height)] lg:min-h-[var(--hero-used-height)] lg:max-h-[var(--hero-used-height)] [--hero-used-height:min(100svh,100dvh)] xl:[--hero-used-height:min(var(--hero-height),100svh,100dvh)] overflow-hidden">
      {activeSlides.map((s, i) => (
        <div
          key={s.video}
          ref={(el) => {
            slideRefs.current[i] = el
          }}
          className={`absolute inset-0 pointer-events-none ${i === active ? 'pointer-events-auto' : ''}`}
          aria-hidden={i !== active}
        >
          <video
            ref={(el) => {
              videoRefs.current[i] = el
            }}
            src={s.video}
            poster={s.poster}
            autoPlay={i === 0}
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-hero-overlay pointer-events-none" aria-hidden="true" />

      {/* Row 1 spacer for header bar spacing on mobile/tablet */}
      <div className="h-[72px] lg:hidden shrink-0 pointer-events-none" />

      <div className="row-start-2 relative z-10 flex flex-col justify-end min-h-0 overflow-hidden pb-4 md:pb-6 lg:pb-[clamp(0.5rem,2vh,1.5rem)] pointer-events-none [@media(max-width:767px)_and_(max-height:740px)]:pb-2">
        <div className="container-main flex w-full flex-1 flex-col justify-end min-h-0 pointer-events-none">
          <div ref={textRef} className="max-w-md sm:max-w-xl lg:max-w-[min(var(--hero-copy-max-width),100%)] min-h-0 pointer-events-auto [@media(orientation:landscape)_and_(max-height:500px)]:max-w-[min(100%,20rem)]">
            <SectionHeadingSplitAnimation
              key={active}
              solidText={heroCopy.title}
              italicText={heroCopy.subtitle}
              align="left"
              light={true}
              as="h1"
              sizeClasses="block m-0 font-sans font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[clamp(2.25rem,6.25vw,var(--hero-title-size))] leading-[1.15] tracking-normal uppercase text-white lg:whitespace-nowrap [@media(max-width:767px)_and_(max-height:740px)]:text-[clamp(1.5rem,5vw,1.75rem)] [@media(max-width:767px)_and_(max-height:740px)]:leading-[1.1] [@media(orientation:landscape)_and_(max-height:500px)]:text-[clamp(1.125rem,4.5vw,1.5rem)] [@media(orientation:landscape)_and_(max-height:500px)]:leading-[1.25] [@media(orientation:landscape)_and_(max-height:500px)]:whitespace-normal"
              italicSizeClasses="block m-0 font-serif italic font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,6.5vw,var(--hero-subtitle-size))] leading-[1.1] tracking-normal text-white [@media(max-width:767px)_and_(max-height:740px)]:text-[clamp(1.5rem,5.2vw,1.875rem)] [@media(max-width:767px)_and_(max-height:740px)]:leading-[1.05] [@media(orientation:landscape)_and_(max-height:500px)]:text-[clamp(1rem,4vw,1.375rem)] [@media(orientation:landscape)_and_(max-height:500px)]:leading-[1.2]"
              className="mb-0 overflow-visible"
              breakItalic={true}
            />
            <p data-hero-animate className="mt-4 sm:mt-5 lg:mt-[clamp(0.875rem,2.2vw,1.5rem)] max-w-md md:max-w-lg lg:max-w-[min(var(--hero-description-max-width),100%)] font-sans text-sm md:text-base lg:text-[16px] font-regular leading-[22px] tracking-[0%] text-white md:text-[#B5B5B5]">
              {heroCopy.description}
            </p>
            <div data-hero-animate className="mt-5 sm:mt-6 lg:mt-[clamp(1rem,2.5vw,1.75rem)] max-md:mt-[clamp(0.75rem,2vw,1.25rem)] [@media(orientation:landscape)_and_(max-height:500px)]:hidden">
              <CircleCTA
                label="Explore Experience"
                href="/experiences"
                className="w-fit max-w-none items-start"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row-start-3 relative z-10 w-full pb-6 sm:pb-8 md:pb-10 lg:pb-[max(env(safe-area-inset-bottom,0px),var(--hero-next-offset-bottom))] pointer-events-none">
        <div className="flex w-full justify-end px-6 sm:px-6 md:px-6 lg:px-0 lg:static pointer-events-none">
          <div ref={cardRef} className="flex relative end-auto w-[280px] sm:w-[320px] md:w-[340px] lg:w-[350px] h-[90px] sm:h-[105px] md:h-[112px] lg:h-[118px] shrink-0 ml-auto me-0 lg:me-[calc(var(--section-padding-x)+env(safe-area-inset-right,0px))] overflow-hidden border border-white/10 rounded-2xl bg-neutral-950/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] pointer-events-auto">
            <button
              type="button"
              onClick={advance}
              className="basis-[35%] sm:basis-[38%] shrink-0 grow-0 self-stretch min-w-0 h-full p-0 border-none bg-transparent cursor-pointer overflow-hidden hover:opacity-95"
              aria-label={`Next: ${nextSlide.title}`}
            >
              <video
                key={nextSlide.video}
                ref={nextPreviewRef}
                src={nextSlide.video}
                poster={nextSlide.poster}
                muted
                playsInline
                preload="auto"
                className="block w-full h-full min-h-full object-cover object-center"
              />
            </button>

            <div className="flex min-w-0 h-full flex-1 flex-col justify-between p-3 sm:p-4 border-none bg-transparent">
              <button
                type="button"
                onClick={advance}
                className="flex shrink-0 flex-col items-start gap-0.5 sm:gap-1 p-0 border-none bg-transparent text-left text-inherit cursor-pointer transition-opacity duration-200 hover:opacity-90"
                aria-label={`Next: ${nextSlide.title}`}
              >
                <span className="font-sans text-[10px] sm:text-xs font-semibold leading-none text-white/50 tracking-wider uppercase mb-0.5 sm:mb-1">Next</span>
                <p className="m-0 font-sans text-[14px] lg:text-[18px] font-semibold leading-tight text-white line-clamp-1 sm:line-clamp-2">{nextSlide.title}</p>
              </button>

              <div className="flex shrink-0 gap-1.5 sm:gap-2 m-0 pt-0" role="tablist" aria-label="Hero slides">
                {activeSlides.map((slide, i) => (
                  <button
                    key={slide.video}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Go to ${slide.title}`}
                    onClick={() => goToSlide(i)}
                    className="flex-1 h-[3px] sm:h-1 overflow-hidden border-none rounded-full p-0 cursor-pointer bg-white/20 transition-colors duration-200 hover:bg-white/30"
                  >
                    <div
                      ref={i === active ? progressRef : null}
                      className={`block h-full w-full bg-white origin-left ${i < active ? 'scale-x-100' : ''}`}
                      style={
                        reducedMotion && i === active
                          ? { transform: 'scaleX(1)' }
                          : i < active
                            ? { transform: 'scaleX(1)' }
                            : i > active
                              ? { transform: 'scaleX(0)' }
                              : undefined
                      }
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
