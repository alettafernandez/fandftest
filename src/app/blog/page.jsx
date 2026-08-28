import { BlogPage } from '@/components/blog/BlogPage'
import { fetchBlogPage, fetchBlogListings } from '@/lib/strapi'

import { BLOG_POSTS } from '@/lib/blogData'

export const metadata = {
    title: 'Nature & Wildlife Insights | Flora and Fauna Pet Blog',
    description:
        'Discover our nature and wildlife insights. Learn about rare reptiles, tropical fruits, and premium travel experiences in Munnar.',
}

export default async function OurBlogPage({ searchParams }) {
    const params = await searchParams;
    const page = parseInt(params.page || '1', 10);
    const pageSize = 10;

    const layoutData = await fetchBlogPage()
    let listings = await fetchBlogListings(page, pageSize)

    if (!listings || !listings.posts || listings.posts.length === 0) {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const posts = BLOG_POSTS.slice(start, end).map((post, idx) => ({
            ...post,
            size: (idx % 5 === 3 || idx % 5 === 4) ? 'large' : 'small'
        }));
        listings = {
            posts,
            meta: {
                pagination: {
                    page,
                    pageSize,
                    pageCount: Math.ceil(BLOG_POSTS.length / pageSize),
                    total: BLOG_POSTS.length
                }
            }
        };
    }

    return <BlogPage data={layoutData} listings={listings} />
}