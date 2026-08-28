'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Container from '@/components/ui/Container/Container'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'
import { PillButton } from '@/components/ui/PillButton/PillButton'
import { revealUp } from '@/lib/animations/scrollReveal'

/**
 * BlogRelatedPosts
 * 3-column card grid of related blog posts with hover zoom on images.
 */
export function BlogRelatedPosts({ posts }) {
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.related-card')
      if (cards && cards.length > 0) {
        revealUp(cards, { stagger: 0.12, start: 'top 90%' })
      }
    }, gridRef)

    return () => ctx.revert()
  }, [posts])

  if (!posts || posts.length === 0) return null

  return (
    <section className="py-16 md:py-24 bg-[#FAFAF8]">
      <Container>
        {/* ── Header row ── */}
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <SectionHeadingSplitAnimation
            as="h2"
            solidText="RELATED"
            italicText="Blogs"
            align="left"
          />
          <PillButton
            href="/blog"
            className="!inline-flex !items-center !justify-center !shrink-0 h-[var(--nav-book-btn-height)] min-h-[var(--nav-book-btn-height)] px-[var(--nav-book-btn-padding-x)] rounded-full font-sans text-[16px] !font-regular leading-[100%] tracking-[0%] whitespace-nowrap bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)]"
          >
            <span className="translate-y-[1.5px] block">
              View all blogs
            </span>
          </PillButton>
        </div>

        {/* ── Cards grid ── */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/${post.slug}`}
              className="related-card group flex flex-col justify-between no-underline text-inherit cursor-pointer"
            >
              <article className="flex flex-col flex-grow">
                {/* Thumbnail wrapper with overflow-hidden and hover zoom effect */}
                <div className="overflow-hidden rounded-t-[16px] bg-gray-50 w-full aspect-[4/3]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                {/* Title */}
                <h3 className="font-sans font-semibold text-[#121212] text-[18px] md:text-[18px] leading-[24px] tracking-[-1%] mt-5">
                  {post.title}
                </h3>
              </article>

              {/* Footer block (Date & Read More link) */}
              <div className="flex items-center justify-between mt-4 pt-1 text-[13px] md:text-[14px] font-sans">
                <span className="text-[#999999]">{post.date}</span>
                <span className="text-[#E89600] font-semibold group-hover:underline flex items-center gap-0.5">
                  Read more <ChevronRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
