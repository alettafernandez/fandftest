'use client'

import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { PDF_LOREM_TESTIMONIAL, whatOurMembersSayLeaf } from '@/lib/assets'
import { PillPagination } from '@/components/ui/CarouselNav/CarouselNav'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'
import { getStrapiMedia } from '@/lib/strapi'


const TESTIMONIALS = [
  {
    name: 'Emmanuel Johny',
    bg: 'var(--color-testimonial-peach)',
    text: 'Wow! 🤩 This park is a wonderful experience! 🌳 The friendly staff, well-planned attractions, clean toilets, picnic areas, and playground for kids under 10 make it worth the ticket price. ✨ Highly recommended! 💯'
  },
  {
    name: 'Shaoni Nandi',
    bg: 'var(--color-testimonial-yellow)',
    text: 'A wonderful, family-friendly nature park with free-flying birds, animal feeding, a variety of animals, and fun activities for children. The shady canopy walk, orchard, waterfall, honey museum, and excellent kids’ play area make the experience enjoyable and memorable. A beautiful place to explore, relax, and spend quality time with family!'
  },
  {
    name: 'Abdul Samad',
    bg: 'var(--color-testimonial-blue)',
    text: 'Had a delightful visit to Flora and Fauna Eco Park! 🌿✨ A perfect family-friendly destination with animals, colorful birds, fish, lush greenery, a VR gaming zone, kids’ play area, cafeteria, and souvenir shop. The park is well-maintained, with clean, high-standard toilets and plenty to explore. Plan around 2–3 hours to enjoy the full experience. Highly recommended for a fun and refreshing day out!'
  },
  {
    name: 'Sanoop Suresh',
    bg: 'var(--color-testimonial-peach)',
    text: 'Stopped here during my ride from Munnar to Trivandrum, and it was a refreshing break! 🌿 The beautiful birds, animals, plants, and peaceful atmosphere made the visit truly enjoyable. Friendly staff, a good nearby restaurant, and a charming souvenir shop added to the experience. Highly recommended for travelers looking for a relaxing and memorable stop! ✨'
  },
  {
    name: 'Bintu Thomas',
    bg: 'var(--color-testimonial-yellow)',
    text: 'One of the most memorable experiences of our Kerala vacation! 🌿 Flora and Fauna, Adimali, offers a wonderful variety of animals, beautiful birds, and diverse plants, all maintained with great care.'
  },
  {
    name: 'Aditya Food and Travel Guide',
    bg: 'var(--color-testimonial-blue)',
    text: 'Flora and Fauna is a peaceful and refreshing destination surrounded by lush greenery and natural beauty. 🌿 The clean, cozy, and well-maintained facilities, serene atmosphere, beautiful surroundings, and warm, helpful staff make the experience truly enjoyable. A perfect getaway for nature lovers and anyone looking to relax and unwind! ✨'
  },
]

const LOOP_COPIES = 4;

const TESTIMONIAL_COLORS = [
  'var(--color-testimonial-peach)',
  'var(--color-testimonial-yellow)',
  'var(--color-testimonial-blue)'
];

export function TestimonialsCarousel({ solidText, italicText, testimonials }) {
  const activeSolidText = solidText || "WHAT OUR";
  const activeItalicText = italicText || "Members Say";

  const activeTestimonialsList = testimonials && testimonials.length > 0
    ? testimonials.map((t, index) => {
        const colorVal = t.bgcolorcode || '';
        let finalBg = '';
        if (colorVal) {
          if (colorVal.startsWith('var(') || colorVal.startsWith('#') || colorVal.startsWith('rgb')) {
            finalBg = colorVal;
          } else if (['peach', 'yellow', 'blue'].includes(colorVal.toLowerCase())) {
            finalBg = `var(--color-testimonial-${colorVal.toLowerCase()})`;
          } else {
            finalBg = colorVal;
          }
        } else {
          finalBg = TESTIMONIAL_COLORS[index % TESTIMONIAL_COLORS.length];
        }
        return {
          name: t.name,
          text: t.text,
          bg: finalBg
        };
      })
    : TESTIMONIALS;

  const carouselSlides = Array.from({ length: LOOP_COPIES }, (_, copy) =>
    activeTestimonialsList.map((t, index) => ({
      ...t,
      id: `${t.name}-${copy}-${index}`,
    })),
  ).flat()

  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'center', loop: true, containScroll: false, duration: 15 })
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    if (!emblaApi) return

    emblaApi.scrollTo(activeTestimonialsList.length, false)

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

  const scrollToTestimonial = (index) => {
    if (!emblaApi) return
    const snap = emblaApi.selectedScrollSnap()
    const cycle = Math.floor(snap / activeTestimonialsList.length)
    emblaApi.scrollTo(cycle * activeTestimonialsList.length + index)
  }

  return (
    <section className="py-[var(--section-padding-y)] bg-[#127226]">
      <div className="container-main">
        <div className="mb-[clamp(2rem,4vw,2.75rem)] text-center">
          <SectionHeadingSplitAnimation
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="center"
            light
          />
        </div>
      </div>

      <div className="overflow-hidden w-full" ref={emblaRef}>
        <div className="flex -ml-5">
          {carouselSlides.map((t) => {
            const isColor = t.bg.startsWith('var(') || t.bg.startsWith('#') || t.bg.startsWith('rgb') || !t.bg.includes('/');
            const style = isColor
              ? { backgroundColor: t.bg }
              : { backgroundImage: `url(${t.bg})`, backgroundSize: 'cover', backgroundPosition: 'center' };
            return (
              <div key={t.id} className="shrink-0 grow-0 basis-[clamp(16.25rem,72vw,23.25rem)] min-w-0 pl-5 flex">
                <article className="relative flex flex-col w-full h-full lg:h-[clamp(16.5rem,38vw,18.6875rem)] min-h-[clamp(16.5rem,38vw,18.6875rem)] overflow-hidden rounded-[28px] p-[clamp(1.125rem,2vw,1.5rem)]" style={style}>
                  <span className="block mb-2.5 font-serif text-2xl font-bold leading-none text-black" aria-hidden="true">
                    &ldquo;
                  </span>
                  <p className="flex-auto m-0 font-sans text-[13px] font-normal leading-[1.6] text-black">
                    {t.text}
                  </p>
                  <p className="relative z-10 mt-4 m-0 font-sans text-sm font-semibold text-black">{t.name}</p>
                  <img
                    src="/assets/images/common/testimonial/leaf.png"
                    alt=""
                    className="absolute right-7 bottom-0 w-[clamp(5rem,12vw,8.25rem)] h-auto opacity-45 pointer-events-none"
                    aria-hidden="true"
                  />
                </article>
              </div>
            );
          })}
        </div>
      </div>

      <div className="container-main">
        <PillPagination
          count={activeTestimonialsList.length}
          active={selected % activeTestimonialsList.length}
          onSelect={scrollToTestimonial}
          className="mt-[clamp(1.75rem,3.5vw,2.25rem)]"
        />
      </div>
    </section>
  )
}
