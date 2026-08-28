'use client'

import { SidebarDocLayout } from '@/components/common/SidebarDocLayout/SidebarDocLayout'

const TERMS_SECTIONS = [
  {
    id: 'general',
    title: '1. GENERAL',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>These terms apply to all users of the website, including browsers, vendors, customers, and contributors of content.</li>
        <li>By using our platform, you represent that you are at least the age of majority as per Indian law.</li>
        <li>We reserve the right to update or modify these terms at any time without prior notice.</li>
      </ol>
    ),
  },
  {
    id: 'eligibility',
    title: '2. ELIGIBILITY',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>These terms apply to all users of the website, including browsers, vendors, customers, and contributors of content.</li>
        <li>By using our platform, you represent that you are at least the age of majority as per Indian law.</li>
        <li>We reserve the right to update or modify these terms at any time without prior notice.</li>
      </ol>
    ),
  },
  {
    id: 'user-responsibilities',
    title: '3. USER RESPONSIBILITIES',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>You agree not to misuse the platform or use it for unlawful activities, including fraud, hacking, or copyright violations.</li>
        <li>You shall maintain the confidentiality of your account details and notify us immediately of any unauthorized use.</li>
      </ol>
    ),
  },
  {
    id: 'products-services',
    title: '4. PRODUCTS AND SERVICES',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>All descriptions, pricing, and availability of products are subject to change without notice.</li>
        <li>We attempt to be accurate, but we do not guarantee the accuracy of product descriptions, colors, or other content.</li>
        <li>We reserve the right to discontinue any product at any time.</li>
      </ol>
    ),
  },
  {
    id: 'pricing-payments',
    title: '5. PRICING AND PAYMENTS',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>All prices are displayed in Indian Rupees (INR) and include applicable taxes unless stated otherwise.</li>
        <li>We accept payments via secure and authorized payment gateways.</li>
        <li>We are not responsible for delays or failures caused by third-party payment systems.</li>
      </ol>
    ),
  },
  {
    id: 'shipping-delivery',
    title: '6. SHIPPING AND DELIVERY',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Delivery timelines are estimates and may vary due to unforeseen circumstances.</li>
        <li>Risk of loss and title for products pass to you upon delivery.</li>
        <li>Please check the product upon delivery and report any damage or discrepancies within 48 hours.</li>
      </ol>
    ),
  },
  {
    id: 'return-refund',
    title: '7. RETURN AND REFUND POLICY',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Returns and refunds are subject to our Return and Refund Policy.</li>
        <li>Refunds will be processed within 8 to 10 business days of product return approval.</li>
        <li>Products must be returned in their original condition, with all tags and packaging intact.</li>
      </ol>
    ),
  },
  {
    id: 'intellectual-property',
    title: '8. INTELLECTUAL PROPERTY',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>All content, including text, graphics, logos, and software, is our property or licensed to us.</li>
        <li>You may not reproduce, distribute, or modify our intellectual property without prior written consent.</li>
      </ol>
    ),
  },
  {
    id: 'limitation-liability',
    title: '9. LIMITATION OF LIABILITY',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>To the fullest extent permitted by law, we are not liable for indirect, incidental, or consequential damages arising from the use of our platform.</li>
        <li>Our liability is limited to the amount you paid for the product or service in question.</li>
      </ol>
    ),
  },
  {
    id: 'privacy',
    title: '10. PRIVACY',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Your use of the website is also governed by our privacy policy.</li>
        <li>We take necessary measures to protect your data but do not guarantee complete security.</li>
      </ol>
    ),
  },
  {
    id: 'termination',
    title: '11. TERMINATION',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>We may suspend or terminate your access to the website for any violation of these terms.</li>
        <li>Upon termination, your obligations and liabilities incurred before termination will survive.</li>
      </ol>
    ),
  },
  {
    id: 'governing-law',
    title: '12. GOVERNING LAW AND JURISDICTION',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>These terms shall be governed by and construed in accordance with the laws of India.</li>
        <li>Any disputes shall be subject to the exclusive jurisdiction of the courts of Ernakulam, Kerala.</li>
      </ol>
    ),
  },
  {
    id: 'contact-us',
    title: '13. CONTACT US',
    content: (
      <div className="space-y-4 pt-2">
        <p>For questions or concerns about these terms, contact us at:</p>
        <ul className="space-y-2">
          <li>
            <strong>Email:</strong>{' '}
            <a
              href="mailto:customercare@floraandfauna.org"
              className="text-[var(--color-primary)] hover:underline"
            >
              customercare@floraandfauna.org
            </a>
          </li>
          <li>
            <strong>Phone:</strong>{' '}
            <a
              href="tel:+918594000662"
              className="text-[var(--color-primary)] hover:underline"
            >
              +91 8594000662
            </a>
          </li>
          <li>
            <strong>Address:</strong> Irumbupalam, Adimaly, Chillithodu, Kerala – 685561
          </li>
        </ul>
      </div>
    ),
  },
]

export function TermsClient() {
  const introText = (
    <p>
      Welcome to{' '}
      <a
        href="https://floraandfauna.org"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[var(--color-primary)] hover:underline"
      >
        https://floraandfauna.org
      </a>{' '}
      ("we," "our," or "us"). These Terms and Conditions govern your use of our website{' '}
      <a
        href="https://floraandfauna.org"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[var(--color-primary)] hover:underline"
      >
        https://floraandfauna.org
      </a>{' '}
      and the services we provide. By accessing or using our platform, you agree to comply with
      these terms.
    </p>
  )

  return (
    <SidebarDocLayout
      solidText="TERMS &"
      italicText="Conditions"
      description="Please read these terms and conditions carefully before booking your tickets or visiting Flora & Fauna Munnar Eco Park."
      effectiveDate="20th Jan,2025"
      lastUpdate="20th Jan,2025"
      introText={introText}
      sections={TERMS_SECTIONS}
    />
  )
}
