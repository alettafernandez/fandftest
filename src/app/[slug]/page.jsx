import { notFound } from 'next/navigation'
import { getBlogBySlug, getRelatedBlogs, BLOG_POSTS } from '@/lib/blogData'
import { fetchBlogBySlug, fetchBlogListings, getStrapiMedia } from '@/lib/strapi'
import { BlogDetailPage } from '@/components/blog-details/BlogDetailPage'

export async function generateMetadata({ params }) {
  const { slug } = await params
  let blog = await fetchBlogBySlug(slug)
  if (!blog) {
    blog = getBlogBySlug(slug)
  }
  
  if (!blog) {
    return {
      title: 'Blog Not Found - Flora & Fauna Munnar Eco Park',
    }
  }

  const seo = blog.blogdetailseo
  if (seo) {
    const imageUrl = seo.shareImage?.url ? getStrapiMedia(seo.shareImage.url) : null
    return {
      title: seo.metaTitle || `${blog.title} - Flora & Fauna Munnar Eco Park`,
      description: seo.metaDescription || blog.description || `Read our blog post about ${blog.title}`,
      openGraph: {
        title: seo.metaTitle || blog.title,
        description: seo.metaDescription || blog.description,
        images: imageUrl ? [{ url: imageUrl }] : [],
      }
    }
  }
  
  return {
    title: `${blog.title} - Flora & Fauna Munnar Eco Park`,
    description: blog.description || `Read our blog post about ${blog.title}`,
  }
}

export async function generateStaticParams() {
  const result = await fetchBlogListings(1, 100)
  const dynamicBlogs = result?.posts || []
  const dynamicSlugs = dynamicBlogs.map((post) => ({ slug: post.slug }))
  const staticSlugs = BLOG_POSTS.map((post) => ({ slug: post.slug }))
  
  const combined = [...dynamicSlugs, ...staticSlugs]
  const uniqueSlugs = Array.from(new Set(combined.map(s => s.slug))).map(slug => ({ slug }))
  return uniqueSlugs
}

export default async function BlogDetailRoute({ params }) {
  const { slug } = await params
  let blog = await fetchBlogBySlug(slug)
  let relatedBlogs = []

  if (blog) {
    const result = await fetchBlogListings(1, 100)
    const allBlogs = result?.posts || []
    relatedBlogs = allBlogs.filter((b) => b.slug !== slug).slice(0, 6)
  } else {
    blog = getBlogBySlug(slug)
    if (!blog) {
      notFound()
    }
    relatedBlogs = getRelatedBlogs(slug, 6)
  }

  const scripts = blog?.blogdetailscripts
  const faq = blog?.blogdetailfaq

  return (
    <>
      {/* Head scripts */}
      {scripts?.headscript && (
        <div dangerouslySetInnerHTML={{ __html: scripts.headscript }} />
      )}
      
      {/* Body scripts */}
      {scripts?.bodyscript && (
        <div dangerouslySetInnerHTML={{ __html: scripts.bodyscript }} />
      )}

      {/* FAQ Schema Markup for Google Rich Snippets */}
      {faq?.items?.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              'mainEntity': faq.items.map((item) => ({
                '@type': 'Question',
                'name': item.question,
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': item.answer,
                },
              })),
            }),
          }}
        />
      )}

      <BlogDetailPage key={slug} blog={blog} relatedBlogs={relatedBlogs} />
      
      {/* Footer scripts */}
      {scripts?.footerscript && (
        <div dangerouslySetInnerHTML={{ __html: scripts.footerscript }} />
      )}
    </>
  )
}
