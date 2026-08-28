'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { parseInlineMarkdown } from '@/lib/markdown'

/**
 * BlogIntroCard
 * Dark-blue card that overlaps the bottom half of the hero image.
 * Left edge aligns exactly with the start of the article body text (w-full max-w-[904px] mx-auto px-4 sm:px-8),
 * while the right edge extends flush to the right viewport border.
 */
export function BlogIntroCard({ date, title, intro }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, delay: 0.3, ease: 'power3.out' }
      )
    }
  }, [title])

  return (
    /*
     * Wrapper: pulls card up over the hero image via negative margin-top.
     * No right padding — card edge is flush with viewport right edge.
     * Left padding narrows the card so the hero image peeks through on the left.
     */
    <div
      className="
        relative z-10
        -mt-[120px] md:-mt-[200px] lg:-mt-[296px]
        pl-[max(16px,calc(50%-452px))]
        sm:pl-[max(32px,calc(50%-452px))]
      "
    >
      {/* ── Card ── */}
      <div
        ref={cardRef}
        className="
          relative w-full h-auto
          bg-[#005283] text-white
          rounded-tl-[15px] rounded-bl-[15px]
          rounded-tr-none rounded-br-none
          pt-10 pb-12 pl-8 pr-6
          md:pt-[80px] md:pb-[80px] md:pl-[80px] md:pr-[80px]
          shadow-[0_24px_64px_rgba(0,0,0,0.28)]
          flex flex-col justify-start
        "
      >
        {/* ── Date badge ── */}
        <div className="flex items-center gap-2 text-white text-[14px] font-regular leading-[20px] tracking-[-1%] mb-6 md:mb-[30px]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shrink-0" />
          <span>{date}</span>
        </div>

        {/* ── Title ── */}
        <h1 className="text-[clamp(1.75rem,8vw,3.125rem)] md:text-[50px] font-medium leading-[1.1] md:leading-[65px] tracking-[-1%] text-white max-w-[800px] mb-5 md:mb-[20px]">
          {parseInlineMarkdown(title)}
        </h1>

        {/* ── Intro paragraphs ── */}
        <div className="font-normal text-[white] opacity-[0.6] text-[15px] sm:text-[16px] md:text-[18px] leading-relaxed md:leading-[26px] tracking-[-1%] flex flex-col gap-[16px] md:gap-[20px]">
          {intro.map((p, idx) => (
            <p key={idx} className="m-0">{parseInlineMarkdown(p)}</p>
          ))}
        </div>


      </div>
    </div>
  )
}
