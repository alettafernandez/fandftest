'use client'

import { useEffect, useRef, memo } from 'react'
import gsap from 'gsap'
import { animateBounceText, animateLettersLeftToRight } from '@/lib/animations/scrollReveal'

export const SectionHeadingSplitAnimation = memo(function SectionHeadingSplitAnimation({
  solidText,
  italicText,
  align = 'center',
  light = false,
  className = '',
  as: Tag = 'h2',
  breakItalic = false,
  sizeClasses = 'text-[32px] sm:text-[42px] md:text-[45px] lg:text-[clamp(3.5rem,5.625vw,4.5rem)]',
  italicSizeClasses = 'text-[34px] sm:text-[44px] md:text-[54px] lg:text-[clamp(3.75rem,6vw,4.75rem)]',
  triggerRef = null,
  triggerScroll = true,
}) {
  const solidRefs = useRef([])
  const italicRef = useRef(null)

  const solidTexts = Array.isArray(solidText) ? solidText : [solidText].filter(Boolean)
  const solidDisplay = Array.isArray(solidText) ? 'block' : 'inline-block'

  useEffect(() => {
    const ctx = gsap.context(() => {
      solidRefs.current.forEach((ref, index) => {
        if (ref) {
          animateLettersLeftToRight(ref, {
            delay: 0.1 + index * 0.15,
            toggleActions: 'play reset play reset',
            trigger: triggerRef?.current || ref,
            start: 'top 95%',
            triggerScroll,
          })
        }
      })
      if (italicRef.current && italicText) {
        animateBounceText(italicRef.current, {
          delay: 0.4 + (solidTexts.length > 1 ? 0.15 : 0),
          toggleActions: 'play reset play reset',
          trigger: triggerRef?.current || italicRef.current,
          start: 'top 95%',
          triggerScroll,
        })
      }
    })

    return () => ctx.revert()
  }, [solidText, italicText, solidTexts.length, triggerRef, triggerScroll])

  const alignmentClass = align === 'center' ? 'text-center' : 'text-left'
  const textColor = light ? 'text-white' : 'text-[#121212]'
  const italicDisplay = breakItalic ? 'block mt-2' : 'inline-block'

  return (
    <Tag
      className={`text-responsive-h2 ${sizeClasses} font-semibold leading-[1.15] tracking-[-1%] ${alignmentClass} ${textColor} overflow-hidden py-2 ${className}`}
    >
      {solidTexts.map((text, index) => (
        <span
          key={index}
          ref={(el) => {
            solidRefs.current[index] = el
          }}
          className={`${solidDisplay} uppercase`}
        >
          {text}
        </span>
      ))}
      {!breakItalic && solidTexts.length > 0 && (
        <span className="heading-space select-none">&nbsp;</span>
      )}
      <span
        ref={italicRef}
        className={`font-serif italic ${italicSizeClasses} font-normal select-none normal-case ${italicDisplay}`}
      >
        {italicText}
      </span>
    </Tag>
  )
})
