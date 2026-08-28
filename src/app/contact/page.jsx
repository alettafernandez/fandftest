import { fetchContactPage } from '@/lib/strapi'
import { ContactClient } from '@/components/contact/ContactClient'

export async function generateMetadata() {
  const contactData = await fetchContactPage()
  const seoData = contactData?.contactseo
  const seo = (Array.isArray(seoData) && seoData.length > 0)
    ? seoData[0]
    : ((seoData && !Array.isArray(seoData)) ? seoData : contactData?.seo)

  const title = seo?.metaTitle || 'Contact Us - Flora & Fauna Munnar Eco Park'
  const description =
    seo?.metaDescription ||
    'Contact Flora & Fauna, a unique pet park in Adimaly, Kerala. Get directions, call us, or send a message to plan your visit to our lush gardens, exotic pets, and rare birds.'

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

export default async function ContactPage() {
  const contactData = await fetchContactPage()
  return <ContactClient data={contactData} scripts={contactData?.contactscripts} />
}