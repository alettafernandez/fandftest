'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { blogFeatured, blogCard1, blogCard2 } from '@/lib/assets'
import { SeeAllButton } from '@/components/ui/SeeAllButton/SeeAllButton'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'
import { getStrapiMedia } from '@/lib/strapi'

const BLOGS = [
  {
    id: 'blog-card-1',
    image: '/assets/images/blog/home-blog-2.jpg',
    title: 'Local Experiences at Munnar: A Nature-Filled Journey with Flora & Fauna',
    date: 'May 31, 2026',
    slug: 'local-experiences-munnar',
  },
  {
    id: 'blog-card-2',
    image: '/assets/images/blog/home-blog-3.jpg',
    title: 'Tourist Attractions at Munnar: A Perfect Nature Escape with Flora & Fauna',
    date: 'May 31, 2026',
    slug: 'tourist-attractions-munnar',
  },
]

export function BlogsSection({ solidText, italicText, blog_listing, blog_listings }) {
  const sectionRef = useRef(null)
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-5%" })

  const formatDate = (dateString) => {
    if (!dateString) return 'May 31, 2026';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const activeSolidText = solidText || "BLOGS &";
  const activeItalicText = italicText || "Travel Guides";

  const defaultFeatured = {
    title: "Pet care tips from across the globe: Practices and products you should explore.",
    description: "We provide cutting-edge pet products designed for optimal bioavailability. Our focus is on maximizing efficiency",
    image: "/assets/images/blog/home-blog-1.jpg",
    slug: "local-experiences-munnar",
    date: "22 Oct 2026"
  };

  const activeFeatured = blog_listing
    ? {
        title: blog_listing.title,
        description: blog_listing.shortdescription || (blog_listing.boxdescription ? blog_listing.boxdescription.slice(0, 150) + '...' : ''),
        image: getStrapiMedia(blog_listing.cover?.url) || defaultFeatured.image,
        slug: blog_listing.slug,
        date: formatDate(blog_listing.createdAt)
      }
    : defaultFeatured;

  const activeBlogs = blog_listings && blog_listings.length > 0
    ? blog_listings.map((art, idx) => ({
        id: art.documentId || `blog-card-${idx}`,
        title: art.title,
        image: getStrapiMedia(art.cover?.url) || `/assets/images/blog/home-blog-${idx + 2}.jpg`,
        date: formatDate(art.createdAt),
        slug: art.slug
      }))
    : BLOGS;


  return (
    <section ref={sectionRef} className="blogs-section section-padding relative overflow-visible">
      <div className="container-main">
        {/* Mobile Heading with 3D Red Panda */}
        <div className="lg:hidden mb-8 relative">
          <SectionHeadingSplitAnimation
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="center"
            breakItalic={true}
            className="blogs-section__heading"
          />
          {/* Mobile Red Panda */}
          <motion.div
            className="absolute top-[-10px] right-0 z-20 w-20 h-20 pointer-events-none select-none"
            initial={{ opacity: 0, scale: 0.3, y: -20 }}
            animate={isSectionInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.3, y: -20 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <motion.div
              className="w-full h-full origin-bottom"
              animate={{
                y: [0, -7, 0],
                rotate: [0, 1.5, -1.5, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut"
              }}
            >
              <Image
                src="/assets/images/3d-animals/red-panda.png"
                alt="Cute 3D Red Panda"
                fill
                sizes="(max-width: 768px) 80px, 96px"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="blogs-section__grid">
          <Link href={`/${activeFeatured.slug}`} className="blogs-section__featured-wrapper block no-underline text-inherit">
            <motion.article
              className="blogs-section__featured"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <Image
                src={activeFeatured.image}
                alt={activeFeatured.alt || activeFeatured.title}
                width={565}
                height={424}
                sizes="(max-width: 1024px) 100vw, 565px"
                className="blogs-section__featured-image"
              />
              <div className="blogs-section__featured-content">
                <h3 className="blogs-section__featured-title">
                  {activeFeatured.title}
                </h3>
                <p className="blogs-section__featured-body">
                  {activeFeatured.description}
                </p>
                <div className="blogs-section__card-footer">
                  <span className="blogs-section__date">{activeFeatured.date}</span>
                  <span className="blogs-section__read-more">Read more</span>
                </div>
              </div>
            </motion.article>
          </Link>

          <div className="blogs-section__side relative">
            {/* 3D Red Panda — positioned top-right of the heading area (Desktop Only) */}
            <div className="hidden lg:block">
              <motion.div
                className="absolute top-0 -right-3 sm:-right-8 md:-right-12 lg:-right-16 z-20 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 pointer-events-none select-none"
                initial={{ opacity: 0, scale: 0.3, y: -20 }}
                animate={isSectionInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.3, y: -20 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                <motion.div
                  className="w-full h-full origin-bottom"
                  animate={{
                    y: [0, -7, 0],
                    rotate: [0, 1.5, -1.5, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut"
                  }}
                >
                  <Image
                    src="/assets/images/3d-animals/red-panda.png"
                    alt="Cute 3D Red Panda"
                    fill
                    sizes="(max-width: 1024px) 96px, 144px"
                    className="object-contain"
                  />
                </motion.div>
              </motion.div>
            </div>

            <div className="blogs-section__stack">
              <div className="hidden lg:block">
                <SectionHeadingSplitAnimation
                  solidText={activeSolidText}
                  italicText={activeItalicText}
                  align="left"
                  breakItalic={true}
                  className="blogs-section__heading"
                />
              </div>

              <div className="blogs-section__cards">
                {activeBlogs.map((blog, index) => (
                  <Link key={blog.id} href={`/${blog.slug}`} className="block no-underline text-inherit cursor-pointer">
                    <motion.article
                      className="blogs-section__card"
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                      whileHover={{ y: -4, transition: { duration: 0.3 } }}
                    >
                      <Image
                        src={blog.image}
                        alt={blog.alt || blog.title}
                        width={290}
                        height={169}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 290px"
                        className="blogs-section__card-image"
                      />
                      <div className="blogs-section__card-content">
                        <p className="blogs-section__card-title">{blog.title}</p>
                        <div className="blogs-section__card-footer">
                          <span className="blogs-section__date">{blog.date}</span>
                          <span className="blogs-section__read-more">Read more</span>
                        </div>
                      </div>
                    </motion.article>
                  </Link>
                ))}
              </div>
            </div>

            <SeeAllButton className="blogs-section__see-all" href="/blog" aria-label="See all blogs" />
          </div>
        </div>
      </div>
    </section>
  )
}
