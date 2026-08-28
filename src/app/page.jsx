import { fetchHomePage } from '@/lib/strapi'
import { HomeClient } from '@/components/home/HomeClient'

export async function generateMetadata() {
  const homeData = await fetchHomePage()
  const seo = homeData?.seo

  const title = seo?.metaTitle || 'Flora & Fauna | Munnar Eco Park'
  const description =
    seo?.metaDescription ||
    "Flora & Fauna Munnar Eco Park — Kerala's most unique eco pet park where exotic animals, lush landscapes, and unforgettable moments come together."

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

export default async function Page() {
  const homeData = await fetchHomePage()
  return <HomeClient data={homeData} scripts={homeData?.homescripts} />
}

