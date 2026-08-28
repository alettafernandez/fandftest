'use client'

import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DebugOverlay } from '@/components/common/DebugOverlay/DebugOverlay'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { ExploreCTA } from '@/components/common/ExploreCTA/ExploreCTA'
import BlogDetail from '@/components/blog-details/BlogDetail'
import { BlogGrid } from '@/components/blog/BlogGrid'
import { FAQAccordion } from '@/components/common/FAQAccordion/FAQAccordion'

function Pagination({ pagination }) {
    const { page, pageSize, pageCount, total } = pagination;
    if (pageCount <= 1) return null;

    const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

    return (
        <div className="flex items-center justify-center gap-2 mt-4 mb-16 md:mb-24">
            {/* Prev Button */}
            {page > 1 ? (
                <Link
                    href={`/blog?page=${page - 1}`}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-zinc-200 text-[#3B3B3B] hover:bg-[#127226] hover:text-white hover:border-[#127226] transition-all duration-300 shadow-sm"
                    title="Previous Page"
                >
                    <ChevronLeft size={16} />
                </Link>
            ) : (
                <span className="w-10 h-10 rounded-full flex items-center justify-center border border-zinc-100 text-zinc-300 cursor-not-allowed shadow-none">
                    <ChevronLeft size={16} />
                </span>
            )}

            {/* Page Numbers */}
            {pages.map((p) => {
                const isActive = p === page;
                return (
                    <Link
                        key={p}
                        href={`/blog?page=${p}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-semibold transition-all duration-300 shadow-sm ${
                            isActive
                                ? 'bg-[#127226] text-white border border-[#127226]'
                                : 'border border-zinc-200 text-[#3B3B3B] hover:bg-zinc-50'
                        }`}
                    >
                        {p}
                    </Link>
                );
            })}

            {/* Next Button */}
            {page < pageCount ? (
                <Link
                    href={`/blog?page=${page + 1}`}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-zinc-200 text-[#3B3B3B] hover:bg-[#127226] hover:text-white hover:border-[#127226] transition-all duration-300 shadow-sm"
                    title="Next Page"
                >
                    <ChevronRight size={16} />
                </Link>
            ) : (
                <span className="w-10 h-10 rounded-full flex items-center justify-center border border-zinc-100 text-zinc-300 cursor-not-allowed shadow-none">
                    <ChevronRight size={16} />
                </span>
            )}
        </div>
    );
}

export function BlogPage({ data, listings }) {
    const blocks = data?.blocks || [];

    const headerBlock  = blocks.find((b) => b.__component === 'sections.page-header')
    const faqBlock     = blocks.find((b) => b.__component === 'sections.faq-accordion')
    const exploreBlock = blocks.find((b) => b.__component === 'sections.explore-cta')

    const posts = listings?.posts || [];
    const pagination = listings?.meta?.pagination;

    useEffect(() => {
        ScrollTrigger.refresh()
    }, [])

    return (
        <>
            <DebugOverlay />
            <Header forceScrolled />
            <BlogDetail {...headerBlock} />
            <main className="flex-1 w-full bg-[#ffffff]">
                <BlogGrid posts={posts} />
                {pagination && <Pagination pagination={pagination} />}
                {faqBlock && <FAQAccordion {...faqBlock} />}
                <div className="explore-footer-wrap">
                    <ExploreCTA {...exploreBlock} />
                    <Footer />
                </div>
            </main>
        </>
    )
}
