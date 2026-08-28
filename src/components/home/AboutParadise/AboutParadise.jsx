'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, animate, useInView } from 'framer-motion'
import { PillButton } from '@/components/ui/PillButton/PillButton'
import { RoundedLandscapeFrame } from '@/components/ui/RoundedLandscapeFrame/RoundedLandscapeFrame'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'
import { getStrapiMedia } from '@/lib/strapi'

const IMAGES = [
  { src: '/assets/images/home/about-paradise/about-1.png', alt: 'Colorful macaw parrot at Flora & Fauna' },
  { src: '/assets/images/home/about-paradise/about-2.jpg', alt: 'Child with fennec fox at Flora & Fauna' },
  { src: '/assets/images/home/about-paradise/about-3.jpg', alt: 'Green iguana at Flora & Fauna' },
]

const STATS = [
  { value: '150+', label: 'Exotic Species' },
  { value: '5 Acres', label: 'Green Landscape' },
  { value: '50+', label: 'Plant Varieties' },
  { value: '10k+', label: 'Happy Visitors' },
]

function CountUp({ value }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-10%" })

  const match = value.match(/^(\d+)(.*)$/)
  const targetNumber = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ''

  // Split suffix into text and '+'
  const plusIndex = suffix.indexOf('+')
  let normalSuffix = suffix
  let hasPlus = false
  if (plusIndex !== -1) {
    normalSuffix = suffix.replace('+', '')
    hasPlus = true
  }

  useEffect(() => {
    if (!isInView || !ref.current) return

    const node = ref.current
    const controls = animate(0, targetNumber, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate(val) {
        node.textContent = Math.round(val) + normalSuffix
      }
    })

    return () => controls.stop()
  }, [isInView, targetNumber, normalSuffix])

  return (
    <>
      <span ref={ref}>0{normalSuffix}</span>
      {hasPlus && <sup className="text-[0.55em] align-super leading-none relative top-[-0.25em] font-medium ml-[0.05em]">+</sup>}
    </>
  )
}

export function AboutParadise({ solidText, italicText, description, ctaText, ctaLink, images, stats }) {
  const activeImages = images && images.length > 0
    ? images.map((img, i) => ({
      src: getStrapiMedia(img.url) || img.url,
      alt: img.alternativeText || `About Paradise image ${i + 1}`
    }))
    : IMAGES;

  const activeStats = stats && stats.length > 0 ? stats : STATS;

  const activeSolidText = solidText || "A PARADISE FOR";
  let activeItalicText = italicText || "Nature Lovers";

  // Prevent duplicate "For" if solidText ends with "FOR" and italicText starts with "For"
  if (
    activeSolidText.trim().toUpperCase().endsWith("FOR") &&
    activeItalicText.trim().toUpperCase().startsWith("FOR")
  ) {
    activeItalicText = activeItalicText.trim().replace(/^for\s+/i, "");
  }
  const activeDescription = description || "Nestled in adimaly, the heart of kerala, flora & fauna is a distinctive pet park that blends the tranquility of nature with the wonders of wildlife. our park offers a diverse range of exotic pets, including rare birds, reptiles, and small mammals, making it an unforgettable experience for animal enthusiasts. our park is not only a sanctuary for pets and plants but also a place to experience the beauty of nature up close.";
  const activeCtaText = ctaText || "More About Us";
  const activeCtaLink = ctaLink || "/about";
  const sectionRef = useRef(null)
  const galleryRef = useRef(null)
  const isSectionInView = useInView(sectionRef, { once: false, margin: "-15%" })
  const isGalleryInView = useInView(galleryRef, { once: false, margin: "-15%" })

  return (
    <section ref={sectionRef} className="bg-white py-[var(--section-padding-y)] relative overflow-hidden">
      {/* 3D Chameleon in Top-Right Margin (Crawl-in Entrance & Breathing Idle) */}
      <motion.div
        className="absolute right-0 md:right-0 top-2 md:top-6 z-20 w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 pointer-events-none select-none"
        initial={{ opacity: 0, scale: 0.8, x: 80, y: -20, rotate: 15 }}
        animate={isSectionInView ? { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 } : { opacity: 0, scale: 0.8, x: 80, y: -20, rotate: 15 }}
        transition={{ type: "spring", stiffness: 90, damping: 15 }}
      >
        <motion.div
          className="w-full h-full origin-bottom"
          animate={{
            y: [-10, 0, -10],
            rotate: [-3, 3, -3],
            scale: [1, 1.03, 1]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut"
          }}
        >
          <Image
            src="/assets/images/3d-animals/chameleon.png"
            alt="Cute 3D Chameleon floating"
            fill
            sizes="(max-width: 768px) 96px, (max-width: 1024px) 112px, 128px"
            className="object-contain"
          />
        </motion.div>
      </motion.div>

      <div className="mx-auto max-w-[var(--max-width)] px-[var(--section-padding-x)]">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:gap-x-[clamp(2rem,4.5vw,4.5rem)] md:gap-y-0">
          <div className="flex flex-col items-start max-w-[38.75rem] w-full">
            <SectionHeadingSplitAnimation
              solidText={activeSolidText}
              italicText={activeItalicText}
              align="left"
              sizeClasses="text-[32px] sm:text-[42px] md:text-[50px] lg:text-[55px]"
              italicSizeClasses="text-[32px] sm:text-[42px] md:text-[50px] lg:text-[55px]"
              className="flex flex-row flex-wrap items-baseline gap-x-[0.5ch] gap-y-[0.12em] !leading-[1.1] m-0 max-w-[38.75rem]"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <PillButton variant="primary" href={activeCtaLink} className="!inline-flex items-center justify-center w-fit max-w-full h-[var(--about-cta-height)] min-h-[var(--about-cta-height)] mt-[clamp(2rem,4vw,2.75rem)] pt-[var(--nav-text-optical-shift)] pb-0 px-[var(--about-cta-padding-x)] text-[0.875rem] font-semibold !leading-none whitespace-nowrap bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)]">
                {activeCtaText}
              </PillButton>
            </motion.div>
          </div>

          <motion.p
            className="m-0 max-w-full font-sans text-[clamp(0.875rem,1.5vw,var(--about-body-size))] font-normal leading-relaxed text-left text-[#333333] md:max-w-[26rem] md:pt-[var(--about-body-offset-top)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {activeDescription}
          </motion.p>
        </div>

        <div ref={galleryRef} className="grid w-full mt-[clamp(3rem,5vw,5rem)] grid-cols-1 gap-5 sm:grid-cols-12 sm:gap-x-[var(--about-gallery-gap)] sm:gap-y-[var(--about-stat-row-gap)] relative">
          {activeImages.map((img, index) => (
            <motion.div
              key={img.src}
              className={`group min-w-0 relative ${index === 0
                ? "sm:col-span-4 sm:row-start-1"
                : index === 1
                  ? "sm:col-span-4 sm:col-start-5 sm:row-start-1"
                  : "sm:col-span-4 sm:col-start-9 sm:row-start-1"
                }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-10%" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ scale: 1.025, y: -4, transition: { duration: 0.3 } }}
            >
              {index === 0 && (
                /* 3D Fennec Fox sitting/floating above First Card with Entrance Animation & Shadow */
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 top-[-50px] sm:top-[-85px] md:top-[-100px] lg:top-[-115px] xl:top-[-135px] z-20 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-40 xl:h-40 pointer-events-none select-none"
                  initial={{ opacity: 0, scale: 0, y: 50 }}
                  animate={isGalleryInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0, y: 50 }}
                  transition={isGalleryInView ? { type: "spring", stiffness: 120, damping: 12, delay: 0.1 } : { duration: 0.3 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* 3D Floating Shadow (stays flat near the card top) */}
                  <motion.div
                    className="absolute bottom-[5px] left-1/2 -translate-x-1/2 w-12 h-2 bg-black/15 rounded-full blur-[2px]"
                    animate={isGalleryInView ? {
                      scaleX: [0.6, 1, 0.6],
                      scaleY: [0.6, 1, 0.6],
                      opacity: [0.4, 0.8, 0.4]
                    } : { scaleX: 0.6, scaleY: 0.6, opacity: 0 }}
                    transition={isGalleryInView ? {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    } : {}}
                  />
                  {/* Bobbing Fox */}
                  <motion.div
                    className="w-full h-full origin-bottom"
                    animate={isGalleryInView ? {
                      y: [-16, 0, -16],
                      rotate: [-1, 2, -1]
                    } : { y: 0, rotate: 0 }}
                    transition={isGalleryInView ? {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    } : {}}
                  >
                    <Image
                      src="/assets/images/3d-animals/fennec-fox.png"
                      alt="Cute 3D Fennec Fox playing"
                      fill
                      sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 128px, 160px"
                      className="object-contain"
                    />
                  </motion.div>
                </motion.div>
              )}
              <RoundedLandscapeFrame src={img.src} alt={img.alt} />
            </motion.div>
          ))}

          <div className="grid w-full m-0 py-[var(--about-stat-row-padding)] px-0 grid-cols-2 gap-0 sm:col-span-12 sm:row-start-2 sm:grid-cols-4 sm:items-center sm:py-[var(--about-stat-row-padding)]" aria-label="Park statistics">
            {activeStats.map((stat, index) => {
              const isOdd = index % 2 === 0;
              const isThreeOrFour = index >= 2;
              const isLast = index === activeStats.length - 1;

              return (
                <motion.div
                  key={stat.label}
                  className={`relative flex min-w-0 items-center justify-center text-center py-6 sm:py-0 ${isOdd
                    ? "max-sm:after:content-[''] max-sm:after:absolute max-sm:after:top-1/2 max-sm:after:right-0 max-sm:after:w-[1px] max-sm:after:h-[var(--about-stat-block-height)] max-sm:after:bg-[var(--color-border)] max-sm:after:-translate-y-1/2 max-sm:after:pointer-events-none"
                    : ""
                    } ${isThreeOrFour
                      ? "max-sm:before:content-[''] max-sm:before:absolute max-sm:before:top-0 max-sm:before:left-1/2 max-sm:before:w-[min(100%,8rem)] max-sm:before:h-[1px] max-sm:before:bg-[var(--color-border)] max-sm:before:-translate-x-1/2 max-sm:before:-translate-y-1/2 max-sm:before:pointer-events-none"
                      : ""
                    } ${!isLast
                      ? "sm:after:content-[''] sm:after:absolute sm:after:top-1/2 sm:after:right-0 sm:after:w-[1px] sm:after:h-[var(--about-stat-block-height)] sm:after:bg-[var(--color-border)] sm:after:-translate-y-1/2 sm:after:pointer-events-none"
                      : ""
                    }`}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                  whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <div className="flex flex-col items-center gap-[var(--about-stat-gap)]">
                    <p className="m-0 font-sans font-semibold text-[clamp(2rem,5vw,var(--about-stat-value-size))] xl:text-[var(--about-stat-value-size)] leading-none tracking-[-0.02em] text-black whitespace-nowrap">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="m-0 font-serif italic font-normal text-[clamp(1rem,2vw,var(--about-stat-label-size))] xl:text-[var(--about-stat-label-size)] leading-none text-black whitespace-nowrap">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
