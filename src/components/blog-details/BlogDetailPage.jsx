'use client'

import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { FAQAccordion } from '@/components/common/FAQAccordion/FAQAccordion'
import { getRelatedBlogs } from '@/lib/blogData'

import { BlogHero } from './BlogHero'
import { BlogIntroCard } from './BlogIntroCard'
import { BlogArticleBody } from './BlogArticleBody'
import { BlogSocialSidebar } from './BlogSocialSidebar'
import { BlogRelatedPosts } from './BlogRelatedPosts'

/**
 * BlogDetailPage
 * Top-level page shell — composes all blog-detail sub-components.
 *
 * The social sidebar is hidden until the user scrolls past the blue
 * intro card section. An IntersectionObserver on the hero/card section
 * controls the sidebar's visibility.
 */
export function BlogDetailPage({ blog, relatedBlogs: propRelatedBlogs }) {
  const relatedBlogs = propRelatedBlogs || getRelatedBlogs(blog.slug, 6)

  /* Ref on the hero+card section — sidebar appears when this leaves view */
  const heroSectionRef = useRef(null)
  const [sidebarVisible, setSidebarVisible] = useState(false)

  /* Scroll to top and refresh ScrollTrigger on page mount */
  useEffect(() => {
    window.scrollTo(0, 0)
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  /* Watch the hero section — show sidebar once it scrolls out of viewport */
  useEffect(() => {
    const el = heroSectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        /* entry.isIntersecting = hero section is visible → hide sidebar */
        setSidebarVisible(!entry.isIntersecting)
      },
      { threshold: 0 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleScrollDown = () => {
    const el = document.getElementById('blog-content-start')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <DebugOverlay />
      <Header forceScrolled />

      <main className="flex-1 w-full bg-white">

        {/* ── 1. Hero + overlapping intro card ── */}
        <section className="relative pb-10">
          <BlogHero
            src={blog.heroImage || blog.image}
            alt={blog.alt || blog.title}
          />

          {/* Sentinel — sidebar reveals when this crosses the viewport top */}
          <div ref={heroSectionRef} className="absolute top-[80vh] left-0 w-px h-px pointer-events-none" />

          <BlogIntroCard
            date={blog.date}
            title={blog.title}
            intro={blog.intro}
          />
        </section>

        {/* ── 2. Article body ── */}
        <BlogArticleBody sections={blog.sections} />

        {/* ── 3. Social sidebar — appears only after hero scrolls out of view ── */}
        <BlogSocialSidebar
          onScrollDown={handleScrollDown}
          visible={sidebarVisible}
        />

        {/* ── 4. FAQ ── */}
        <FAQAccordion {...blog.blogdetailfaq} />

        {/* ── 5. Related posts ── */}
        <BlogRelatedPosts posts={relatedBlogs} />

        {/* ── 6. Explore CTA + Footer ── */}
        <div className="explore-footer-wrap">
          <ExploreCTA />
          <Footer />
        </div>

      </main>
    </>
  )
}
