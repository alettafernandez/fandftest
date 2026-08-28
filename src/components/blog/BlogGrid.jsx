'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import Container from '@/components/ui/Container/Container'

import { BLOG_POSTS } from '@/lib/blogData'

const GRID_POSTS = BLOG_POSTS.filter(post => post.id <= 10)

export function BlogGrid({ posts }) {
  const activePosts = posts && posts.length > 0 ? posts : GRID_POSTS;

  return (
    <section className="bg-white py-6 md:py-2 overflow-hidden mb-12 md:mb-25">
      <Container>
        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-x-6 gap-y-12 md:gap-y-16">
          {activePosts.map((post) => {
            const isLarge = post.size === 'large'
            return (
              <Link
                key={post.id}
                href={`/${post.slug}`}
                className={`group flex flex-col justify-between col-span-1 no-underline text-inherit cursor-pointer ${isLarge ? 'md:col-span-3' : 'md:col-span-2'
                  }`}
              >
                <article className="flex flex-col flex-grow">
                  {/* Image wrapper with overflow-hidden and hover zoom effect */}
                  <div className={`overflow-hidden rounded-t-[16px] bg-gray-50 w-full ${isLarge ? 'aspect-[1.6]' : 'aspect-[4/3]'
                    }`}>
                    <img
                      src={post.image}
                      alt={post.alt || post.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className={` font-semibold text-[#121212] leading-[24px] tracking-[-1%] mt-5 ${isLarge
                      ? 'text-[18px] md:text-[18px] lg:text-[18px]'
                      : 'text-[18px] md:text-[18px]'
                      }`}
                  >
                    {post.title}
                  </h3>

                  {/* Excerpt description (only for large cards) */}
                  {isLarge && post.description && (
                    <p className=" font-normal text-[#555555] text-[14px] md:text-[15px] leading-[1.6] mt-3">
                      {post.description}
                    </p>
                  )}
                </article>

                {/* Footer block (Date & Read More link) */}
                <div className="flex items-center justify-between mt-4 pt-1 text-[13px] md:text-[14px] font-sans">
                  <span className="text-[#999999]">{post.date}</span>
                  <span className="text-[#E89600] font-semibold group-hover:underline flex items-center gap-0.5">
                    Read more <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>


      </Container>
    </section>
  )
}
