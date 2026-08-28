import { fetchExperiencePage } from '@/lib/strapi'
import { ExperienceClient } from '@/components/experiences/ExperienceClient'

export async function generateMetadata() {
  const experienceData = await fetchExperiencePage()
  const seoData = experienceData?.experienceseo
  const seo = (Array.isArray(seoData) && seoData.length > 0)
    ? seoData[0]
    : ((seoData && !Array.isArray(seoData)) ? seoData : experienceData?.seo)

  const title = seo?.metaTitle || 'Experiences - Flora & Fauna Munnar Eco Park'
  const description =
    seo?.metaDescription ||
    'Experience Flora & Fauna, a unique pet park in Adimaly, Kerala. Explore our lush gardens, exotic pets, rare birds, and immersive nature experiences.'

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

export default async function ExperiencePage() {
  const experienceData = await fetchExperiencePage()
  return <ExperienceClient data={experienceData} scripts={experienceData?.experiencescripts} />
}