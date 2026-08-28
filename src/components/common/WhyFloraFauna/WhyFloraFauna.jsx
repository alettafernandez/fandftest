'use client'

import { useEffect, useState, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}
import { animateBounceText, animateLettersLeftToRight } from '@/lib/animations/scrollReveal'
import { getStrapiMedia } from '@/lib/strapi'


const SLIDES = [
  {
    image: '/assets/images/common/why-flora-fauna/slide-1.png',
    title: 'Close animal Interactions',
    body: [
      'Introducing our unique pet park experience designed for optimal animal interaction. Our facilities are tailored to enhance engagement and ensure a safe.',
      'Enjoyable environment for pets to socialize and play. With a focus on maximizing fun.',
    ],
    alt: 'Blue and yellow macaw at Flora & Fauna',
  },
  {
    image: '/assets/images/common/why-flora-fauna/slide-2.png',
    title: 'Safe & eco friendly environment',
    body: [
      'Introducing our unique pet park experience designed for optimal animal interaction. Our facilities are tailored to enhance engagement and ensure a safe.',
      'Enjoyable environment for pets to socialize and play. With a focus on maximizing fun.',
    ],
    alt: 'Guests playing with dogs at the park',
  },
  {
    image: '/assets/images/common/why-flora-fauna/slide-3.png',
    title: 'Enjoyable environment',
    body: [
      'Introducing our unique pet park experience designed for optimal animal interaction. Our facilities are tailored to enhance engagement and ensure a safe.',
      'Enjoyable environment for pets to socialize and play. With a focus on maximizing fun.',
    ],
    alt: 'Family experience with animals at Flora & Fauna',
  },
  {
    image: '/assets/images/common/why-flora-fauna/slide-1.png',
    title: 'Close animal Interactions',
    body: [
      'Introducing our unique pet park experience designed for optimal animal interaction. Our facilities are tailored to enhance engagement and ensure a safe.',
      'Enjoyable environment for pets to socialize and play. With a focus on maximizing fun.',
    ],
    alt: 'Blue and yellow macaw at Flora & Fauna',
  },
  {
    image: '/assets/images/common/why-flora-fauna/slide-2.png',
    title: 'Safe & eco friendly environment',
    body: [
      'Introducing our unique pet park experience designed for optimal animal interaction. Our facilities are tailored to enhance engagement and ensure a safe.',
      'Enjoyable environment for pets to socialize and play. With a focus on maximizing fun.',
    ],
    alt: 'Guests playing with dogs at the park',
  },
  {
    image: '/assets/images/common/why-flora-fauna/slide-3.png',
    title: 'Enjoyable environment',
    body: [
      'Introducing our unique pet park experience designed for optimal animal interaction. Our facilities are tailored to enhance engagement and ensure a safe.',
      'Enjoyable environment for pets to socialize and play. With a focus on maximizing fun.',
    ],
    alt: 'Family experience with animals at Flora & Fauna',
  },
]

export function WhyFloraFauna({ solidText, italicText, description, banner, slides }) {
  const activeSolidText = solidText || "WHY";
  const activeItalicText = italicText || "Flora & Fauna";
  const activeDescription = description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.";
  const activeBanner = getStrapiMedia(banner?.url) || banner?.url || "/assets/images/common/why-flora-fauna/banner.jpg";

  const activeSlides = slides && slides.length > 0
    ? slides.map((s, i) => ({
      image: getStrapiMedia(s.image?.url) || s.image?.url || s.image,
      title: s.title,
      body: Array.isArray(s.body) ? s.body : typeof s.body === 'string' ? [s.body] : [],
      alt: s.image?.alternativeText || `Why Flora & Fauna image ${i + 1}`
    }))
    : SLIDES;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: (viewSize, snapSize) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        return (viewSize - snapSize) / 2
      }
      return 0
    },
    loop: true,
    containScroll: 'trimSnaps',
    duration: 15,
  })
  const [selected, setSelected] = useState(0)

  const sansTitleRef = useRef(null)
  const serifTitleRef = useRef(null)
  const parrotRef = useRef(null)

  useEffect(() => {
    if (!emblaApi) return

    // Force Embla to start at slide index 0 on initial load after the layout settles
    const timer = setTimeout(() => {
      emblaApi.scrollTo(0, true)
      setSelected(emblaApi.selectedScrollSnap())
    }, 150)

    const onSelect = () => setSelected(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    onSelect()

    let autoplayId = null
    let isHovered = false

    const startAutoplay = () => {
      stopAutoplay()
      if (isHovered) return
      autoplayId = setInterval(() => {
        emblaApi.scrollNext()
      }, 3000) // transition every 3 seconds
    }

    const stopAutoplay = () => {
      if (autoplayId) {
        clearInterval(autoplayId)
        autoplayId = null
      }
    }

    startAutoplay()

    // Pause on user interaction, resume when carousel settles
    emblaApi.on('pointerDown', stopAutoplay)
    emblaApi.on('settle', startAutoplay)

    const rootNode = emblaApi.rootNode()
    const hasHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

    const handleMouseEnter = () => {
      isHovered = true
      stopAutoplay()
    }
    const handleMouseLeave = () => {
      isHovered = false
      startAutoplay()
    }

    if (hasHover) {
      rootNode.addEventListener('mouseenter', handleMouseEnter)
      rootNode.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      clearTimeout(timer)
      emblaApi.off('select', onSelect)
      stopAutoplay()
      emblaApi.off('pointerDown', stopAutoplay)
      emblaApi.off('settle', startAutoplay)
      if (hasHover) {
        rootNode.removeEventListener('mouseenter', handleMouseEnter)
        rootNode.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [emblaApi])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Reveal "WHY" letters from left to right
      animateLettersLeftToRight(sansTitleRef.current, {
        delay: 0.1,
      })

      // 2. Reveal "Flora & Fauna" letters from top with bouncing settle
      animateBounceText(serifTitleRef.current, {
        delay: 0.4,
      })

      // 3. Drop-from-top entrance and continuous floating/hover loop for the parrot
      const parrotTl = gsap.timeline({ paused: true })

      parrotTl
        .from(parrotRef.current, {
          scale: 0.4,
          y: -350, // drop from higher top position
          opacity: 0,
          duration: 1.8, // slower drop
          ease: 'bounce.out', // bouncy physical settle
        })
        .to(parrotRef.current, {
          y: -20, // more prominent floating movement
          rotation: 6, // prominent sway
          duration: 2.2, // convenient float speed
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })

      // ScrollTrigger 1: Play/Restart the animation when entering the visible zone (at 72% height)
      ScrollTrigger.create({
        trigger: sansTitleRef.current,
        start: 'top 72%',
        onEnter: () => parrotTl.restart(),
        onEnterBack: () => parrotTl.restart(),
      })

      // ScrollTrigger 2: Pause/Reset the animation only when the element leaves the screen entirely
      ScrollTrigger.create({
        trigger: sansTitleRef.current,
        start: 'top 100%',
        end: 'bottom 0%',
        onLeave: () => parrotTl.pause(0),
        onLeaveBack: () => parrotTl.pause(0),
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="why-section text-black bg-white">
      <div className="why-section__header pt-[clamp(3.5rem,6vw,5.5rem)] pb-5">
        <div className="container-main flex flex-col items-center text-center">
          <div className="why-section__heading-row flex flex-wrap items-center justify-center gap-[clamp(0.75rem,2.5vw,1.25rem)] max-[479px]:gap-y-1 max-w-[65rem] mx-auto">
            <h2 ref={sansTitleRef} className="why-section__heading-sans m-0 font-sans font-semibold text-[clamp(2rem,6vw,4.5rem)] xl:text-[4.5rem] leading-[clamp(2.25rem,6.8vw,5.125rem)] xl:leading-[5.125rem] tracking-0 uppercase whitespace-normal md:whitespace-nowrap text-black">{activeSolidText}</h2>
            <span ref={parrotRef} className="why-section__parrot-wrap inline-flex shrink-0 items-center justify-center self-center leading-none" aria-hidden>
              <img src="/assets/images/3d-animals/parrot-mike.png" alt="" className="why-section__parrot block h-[clamp(3.75rem,11vw,5.75rem)] w-auto max-w-[6.75rem] object-contain" />
            </span>
            <p ref={serifTitleRef} className="why-section__heading-serif m-0 font-serif italic font-normal text-[clamp(2.125rem,6.2vw,4.75rem)] xl:text-[4.75rem] leading-[clamp(2.25rem,6.8vw,5.125rem)] xl:leading-[5.125rem] tracking-0 whitespace-normal text-black">{activeItalicText}</p>
          </div>

          <p className="why-section__body mt-[clamp(0.875rem,2vw,1.25rem)] mx-auto mb-0 max-w-[40rem] font-sans text-[0.875rem] md:text-[0.9375rem] font-normal leading-7 text-[#666666]">
            {activeDescription}
          </p>
        </div>
      </div>

      <div className="why-section__visual relative mt-[clamp(1rem,2.5vw,1.5rem)] pb-[clamp(5.5rem,9vw,7.5rem)] overflow-visible bg-white">
        <div className="why-section__banner group relative z-[1] h-[clamp(240px,42vw,480px)] w-full overflow-hidden bg-white">
          <img
            src={activeBanner}
            alt="Guest with a husky at Flora & Fauna"
            className="why-section__banner-img block w-full h-full object-cover object-[center_35%] scale-100 origin-center transition-transform duration-[1250ms] ease-in-out group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="why-section__carousel-wrap relative z-[3] overflow-visible w-[100vw] max-w-[100vw] -mt-[10.0625rem] md:-mt-[10.0625rem] max-md:-mt-[60px] ml-[calc(50%-50vw)] mr-[calc(50%-50vw)] pt-[clamp(0.5rem,1vw,0.75rem)] pb-[clamp(0.5rem,1vw,0.75rem)] bg-transparent">
          <div className="why-section__carousel-viewport overflow-hidden w-full pt-2 pb-1" ref={emblaRef}>
            <div className="why-section__carousel-track flex items-stretch gap-6 touch-pan-y touch-pinch-zoom px-6 md:px-0 md:pl-12 md:pr-[max(24px,calc((100vw-min(100vw,1400px))/2+24px))]">
              {activeSlides.map((slide, index) => (
                <div key={`${slide.title}-${index}`} className="why-section__slide group min-w-0 shrink-0 grow-0 basis-[min(35.4375rem,calc(100vw-48px))] max-[479px]:basis-[min(35.4375rem,calc(100vw-32px))] flex flex-col">
                  <article className="why-section__card flex flex-row max-md:flex-col items-stretch w-full max-w-[35.4375rem] h-[20.125rem] max-md:h-full max-md:min-h-0 p-8 max-md:p-5 gap-5 max-md:gap-4 rounded-[28px] bg-[#EEF8FF] text-black transition-transform duration-300 ease-in-out group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0">
                    <img src={slide.image} alt={slide.alt} className="why-section__card-image shrink-0 grow-0 basis-[12.6875rem] w-[12.6875rem] h-full rounded-2xl object-cover object-center max-md:w-full max-md:h-auto max-md:aspect-[16/10] max-md:flex-none" />
                    <div className="why-section__card-content shrink-0 grow-0 basis-[17.5rem] w-[17.5rem] min-h-[15.125rem] flex flex-col justify-center text-left max-md:text-center max-md:items-center max-md:w-full max-md:min-h-0 max-md:flex-1">
                      <h3 className="why-section__card-title m-0 mb-3 font-sans font-semibold text-[1.125rem] leading-[1.375rem] tracking-0 text-black">{slide.title}</h3>
                      {slide.body.map((paragraph, pIdx) => (
                        <p key={paragraph.slice(0, 24)} className={`why-section__card-body m-0 font-sans text-[1rem] font-normal leading-[1.625rem] tracking-0 text-[#666666] ${pIdx > 0 ? 'mt-2.5' : ''}`}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="why-section__carousel-footer relative z-[2] w-full mt-2 px-6 max-[479px]:px-4 bg-white">
          <div
            className="why-section__dots flex items-center justify-center gap-2 mt-0"
            role="tablist"
            aria-label="Carousel pagination"
          >
            {activeSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === selected ? 'true' : undefined}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`p-0 border-0 shrink-0 w-2.5 h-2.5 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i === selected ? 'bg-[#1a1a1a]' : 'bg-[#d1d5db]'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
