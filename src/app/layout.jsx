import './globals.css'
import Script from 'next/script'
import ScrollRefresh from '@/components/layout/ScrollRefresh/ScrollRefresh'

export const metadata = {
  metadataBase: new URL('https://florafauna.in'),
  title: {
    default: 'Flora & Fauna | Munnar Eco Park',
    template: '%s',
  },
  description:
    "Flora & Fauna Munnar Eco Park — Kerala's most unique eco pet park where exotic animals, lush landscapes, and unforgettable moments come together.",
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ScrollRefresh />
        {children}
        <Script src="https://www.google.com/recaptcha/api.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
