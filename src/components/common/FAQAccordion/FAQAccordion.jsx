'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqImg, PDF_LOREM_SHORT } from '@/lib/assets'
import { prefersReducedMotion, revealSplitEntrance } from '@/lib/animations/scrollReveal'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'
import { getStrapiMedia } from '@/lib/strapi'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const FAQ_ITEMS = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  question: 'What is Flora & Fauna?',
  answer: PDF_LOREM_SHORT,
}))

// Smooth panel spring — fast open, gentle close
const PANEL_SPRING = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
  mass: 0.9,
}

export function FAQAccordion({ solidText, italicText, description, image, items }) {
  const activeSolidText = solidText || "FREQUENTLY ASKED";
  const activeItalicText = italicText || "Questions";
  const activeDescription = description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.";
  const activeImage = getStrapiMedia(image?.url) || image?.url || "/assets/images/common/faq/main.jpg";

  const activeItems = items && items.length > 0
    ? items.map((item, i) => ({
      id: item.id || i + 1,
      question: item.question,
      answer: item.answer
    }))
    : FAQ_ITEMS;

  const [open, setOpen] = useState(activeItems[0]?.id || 1)
  const [isEdge, setIsEdge] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && /Edg\//.test(navigator.userAgent)) {
      setIsEdge(true)
    }
  }, [])

  const sectionRef = useRef(null)
  const mediaRef = useRef(null)
  const listRef = useRef(null)
  const itemRefs = useRef([])

  const isSectionInView = useInView(sectionRef, { once: true, margin: '-8%' })

  // Media slide-in from left
  useEffect(() => {
    revealSplitEntrance(mediaRef.current, null, { delay: 0.2, start: 'top 85%' })
  }, [])

  // Staggered rise-from-below for each FAQ item
  useEffect(() => {
    if (prefersReducedMotion()) return
    const items = itemRefs.current.filter(Boolean)
    if (!items.length) return

    gsap.set(items, { y: 55, opacity: 0 })

    const ctx = gsap.context(() => {
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        stagger: { each: 0.13, from: 'start' },
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="faq-section section-padding"
      style={{ position: 'relative', overflow: 'visible' }}
    >
      <div className="container-main">

        {/* Heading + flamingo */}
        <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
          <SectionHeadingSplitAnimation
            as="h2"
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="left"
            breakItalic
            className="mb-8 md:mb-10"
          />

          {/* ── Flamingo — beside the title ── */}
          <motion.div
            className="faq-section__flamingo pointer-events-none select-none"
            initial={{ opacity: 0, scale: 0.4, x: 20 }}
            animate={isSectionInView ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.4, x: 20 }}
            transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          >
            <motion.div
              style={{ width: '100%', height: '100%', originY: 1 }}
              animate={{ y: [0, -8, 0], rotate: [0, 2, -1, 0] }}
              transition={{ duration: 7, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            >
              <img
                src="/assets/images/3d-animals/flamingo.png"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.18))' }}
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="faq-section__grid">
          {/* Left media column */}
          <div ref={mediaRef} className="faq-section__media relative pb-10 md:pb-20">
            <img src={activeImage} alt="Blue and yellow macaw" className="faq-section__image" />
            <p className={`faq-section__intro ${isEdge ? 'faq-section__intro--edge' : ''}`}>{activeDescription}</p>

            {/* ── Cow — bottom-left of media column ── */}
            <motion.div
              className="faq-section__cow pointer-events-none select-none"
              initial={{ opacity: 0, scale: 0.4, y: 20 }}
              animate={isSectionInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.4, y: 20 }}
              transition={{ duration: 0.9, delay: 0.55, ease: 'easeOut' }}
            >
              <motion.div
                style={{ width: '100%', height: '100%', originY: 1 }}
                animate={{ y: [0, -6, 0], rotate: [0, -1.5, 1.5, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
              >
                <img
                  src="/assets/images/3d-animals/cow.png"
                  alt="Cow"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.18))' }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Right FAQ list */}
          <div ref={listRef} className="faq-section__list">
            {activeItems.map((item, index) => {
              const isOpen = open === item.id
              return (
                <div
                  key={item.id}
                  ref={(el) => { itemRefs.current[index] = el }}
                  className="faq-section__item"
                >
                  {/* ── Trigger button ── */}
                  <button
                    type="button"
                    className="faq-section__trigger"
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-section__trigger-main">
                      <span className="faq-section__index">[ {index + 1} ]</span>
                      <span className="faq-section__question">{item.question}</span>
                    </span>

                    {/* Rotating plus icon — rotates 45° to become × when open */}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'center' }}
                    >
                      <Plus className="faq-section__icon" aria-hidden />
                    </motion.span>
                  </button>

                  {/* ── Panel — Framer Motion AnimatePresence handles height: 0 → auto ── */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: PANEL_SPRING,
                          opacity: { duration: 0.22, ease: 'easeInOut' },
                        }}
                        style={{ overflow: 'hidden' }}
                        className="faq-section__panel"
                      >
                        {/* Inner content slides up on open, down on close */}
                        <motion.div
                          initial={{ y: 14, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -6, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
                          className="faq-section__answer-wrap"
                        >
                          <p className="faq-section__answer">{item.answer}</p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
