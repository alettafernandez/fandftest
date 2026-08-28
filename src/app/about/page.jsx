import { fetchAboutPage } from '@/lib/strapi'
import { AboutClient } from '@/components/about/AboutClient'

export async function generateMetadata() {
  const aboutData = await fetchAboutPage()
  const seoData = aboutData?.aboutseo
  const seo = (Array.isArray(seoData) && seoData.length > 0)
    ? seoData[0]
    : ((seoData && !Array.isArray(seoData)) ? seoData : aboutData?.seo)

  const title = seo?.metaTitle || 'About Us - Flora & Fauna Munnar Eco Park'
  const description =
    seo?.metaDescription ||
    'Discover Flora & Fauna, a unique pet park in Adimaly, Kerala. Explore our lush gardens, exotic pets, rare birds, and immersive nature experiences.'

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function AboutPage() {
  const aboutData = await fetchAboutPage()
  return <AboutClient data={aboutData} scripts={aboutData?.aboutscripts} />
}