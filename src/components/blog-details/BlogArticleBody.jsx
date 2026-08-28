'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { revealUp } from '@/lib/animations/scrollReveal'
import { parseInlineMarkdown } from '@/lib/markdown'

/**
 * BlogArticleBody
 * Renders the structured article sections: headings, paragraphs, and inline images.
 * Anchored with id="blog-content-start" so the scroll-down button can target it.
 */
export function BlogArticleBody({ sections }) {
  const bodyRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = bodyRef.current?.querySelectorAll('.reveal-item')
      items?.forEach((item) => {
        revealUp(item, { start: 'top 92%' })
      })
    }, bodyRef)

    return () => ctx.revert()
  }, [sections])

  return (
    <section
      ref={bodyRef}
      id="blog-content-start"
      className="w-full max-w-[1300px] mx-auto pt-10 pb-10 md:pt-15 md:pb-15"
    >
      {sections.map((section, idx) => {
        if (section.type === 'heading') {
          const HeadingTag = `h${section.level || 2}`;
          let sizeClass = 'text-[24px] sm:text-[28px] md:text-[34px] leading-[1.2] mt-12 mb-5';
          if (section.level === 1) {
            sizeClass = 'text-[30px] sm:text-[38px] md:text-[46px] leading-[1.1] mt-16 mb-6';
          } else if (section.level === 3) {
            sizeClass = 'text-[20px] sm:text-[23px] md:text-[27px] leading-[1.2] mt-10 mb-4';
          } else if (section.level === 4) {
            sizeClass = 'text-[17px] sm:text-[19px] md:text-[22px] leading-[1.3] mt-8 mb-4';
          } else if (section.level === 5) {
            sizeClass = 'text-[15px] sm:text-[17px] md:text-[19px] leading-[1.3] mt-6 mb-3';
          } else if (section.level === 6) {
            sizeClass = 'text-[13px] sm:text-[14px] md:text-[15px] uppercase tracking-wider leading-[1.4] mt-6 mb-3';
          }

          return (
            <HeadingTag
              key={idx}
              className={`reveal-item font-sans text-[#121212] tracking-[-1%] first:mt-0 w-full max-w-[904px] mx-auto px-4 sm:px-8 ${sizeClass}`}
              style={{ fontWeight: 600 }}
            >
              {parseInlineMarkdown(section.text)}
            </HeadingTag>
          )
        }

        if (section.type === 'list') {
          const ListTag = section.ordered ? 'ol' : 'ul';
          return (
            <ListTag
              key={idx}
              className={`reveal-item font-sans text-[#3B3B3B] text-[15px] md:text-[16px] leading-[28px] mb-8 list-outside pl-8 sm:pl-12 w-full max-w-[904px] mx-auto px-4 sm:px-8 ${section.ordered ? 'list-decimal' : 'list-disc'}`}
            >
              {section.items.map((item, i) => (
                <li key={i} className="mb-2 last:mb-0">
                  {parseInlineMarkdown(item)}
                </li>
              ))}
            </ListTag>
          )
        }

        if (section.type === 'paragraph') {
          return (
            <p
              key={idx}
              className="reveal-item font-sans font-regular text-[#3B3B3B] text-[15px] md:text-[16px] leading-[28px] mb-8 whitespace-pre-line w-full max-w-[904px] mx-auto px-4 sm:px-8"
            >
              {parseInlineMarkdown(section.text)}
            </p>
          )
        }

        if (section.type === 'image') {
          return (
            <div key={idx} className="reveal-item my-10 w-full max-w-[1100px] mx-auto px-4 sm:px-8 md:px-0">
              <div className="overflow-hidden rounded-[15px] bg-gray-100 aspect-[1100/620] shadow-sm">
                <img
                  src={section.src}
                  alt={section.alt || ''}
                  className="w-full h-full object-cover opacity-100"
                />
              </div>
            </div>
          )
        }

        return null
      })}
    </section>
  )
}
