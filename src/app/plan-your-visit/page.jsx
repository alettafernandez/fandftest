import { fetchVisitPage } from '@/lib/strapi'
import { VisitClient } from '@/components/visit/VisitClient'

export async function generateMetadata() {
  const visitData = await fetchVisitPage()
  const seoData = visitData?.planyourvisitseo
  const seo = (Array.isArray(seoData) && seoData.length > 0)
    ? seoData[0]
    : ((seoData && !Array.isArray(seoData)) ? seoData : visitData?.seo)

  const title = seo?.metaTitle || 'Plan Your Visit - Flora & Fauna Munnar Eco Park'
  const description =
    seo?.metaDescription ||
    'Plan your trip to Flora & Fauna Munnar Eco Park in Adimaly, Kerala. Find opening hours, location, best season to visit, and nearest transport details.'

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

export default async function VisitPage() {
  const visitData = await fetchVisitPage()
  return <VisitClient data={visitData} scripts={visitData?.planyourvisitscripts} />
}
