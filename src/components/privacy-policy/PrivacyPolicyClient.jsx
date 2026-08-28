'use client'

import { SidebarDocLayout } from '@/components/common/SidebarDocLayout/SidebarDocLayout'

const PRIVACY_SECTIONS = [
  {
    id: 'info-collect',
    title: '1. Information We Collect',
    content: (
      <div className="space-y-4">
        <p>We may collect and process the following types of information:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>a. Personal Information</strong>
            <p className="mt-1">Name, email address, phone number, billing address, and shipping address. Payment details (collected via secure payment gateways).</p>
          </li>
          <li>
            <strong>b. Non-Personal Information</strong>
            <p className="mt-1">IP address, browser type, device information, and website usage patterns.</p>
          </li>
          <li>
            <strong>c. Cookies and Tracking Technologies</strong>
            <p className="mt-1">Cookies, web beacons, and similar technologies to enhance user experience and for analytics.</p>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'info-use',
    title: '2. How We Use Your Information',
    content: (
      <div className="space-y-2">
        <p>We use the information we collect to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Process transactions, orders, and refunds.</li>
          <li>Communicate with you regarding your account, orders, or inquiries.</li>
          <li>Personalize your shopping experience and recommend relevant products.</li>
          <li>Improve our website, services, and customer support.</li>
          <li>Comply with legal obligations and resolve disputes.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'info-sharing',
    title: '3. Sharing Your Information',
    content: (
      <div className="space-y-4">
        <p>We do not sell or rent your personal information. However, we may share it with:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>a. Third-Party Service Providers</strong>
            <p className="mt-1">Payment processors, logistics partners, and marketing agencies who assist in delivering our services.</p>
          </li>
          <li>
            <strong>b. Legal Authorities</strong>
            <p className="mt-1">To comply with applicable laws, regulations, or court orders.</p>
          </li>
          <li>
            <strong>c. Business Transfers</strong>
            <p className="mt-1">In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity.</p>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'cookies-policy',
    title: '4. Cookies Policy',
    content: (
      <div className="space-y-2">
        <p>We use cookies to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Remember your preferences and improve user experience.</li>
          <li>Analyze website traffic and usage patterns.</li>
        </ul>
        <p className="mt-2">You can manage cookie preferences through your browser settings. Disabling cookies may affect certain features of the site.</p>
      </div>
    ),
  },
  {
    id: 'data-security',
    title: '5. Data Security',
    content: (
      <p>We implement appropriate technical and organizational measures to protect your data from unauthorized access, loss, or misuse. However, no method of transmission over the internet is completely secure.</p>
    ),
  },
  {
    id: 'your-rights',
    title: '6. Your Rights',
    content: (
      <div className="space-y-2">
        <p>You have the following rights regarding your personal information:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Access and Correction:</strong> You can request access to or correction of your data.</li>
          <li><strong>Opt-Out:</strong> You can opt-out of marketing communications by clicking the “unsubscribe” link in our emails.</li>
          <li><strong>Account Deletion:</strong> You can request account deletion by contacting us.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'third-party-links',
    title: '7. Third-Party Links',
    content: (
      <p>Our website may contain links to third-party websites. We are not responsible for their privacy practices. Please review their privacy policies before providing any information.</p>
    ),
  },
  {
    id: 'childrens-privacy',
    title: '8. Children’s Privacy',
    content: (
      <p>We do not knowingly collect personal information from individuals under the age of 18.</p>
    ),
  },
  {
    id: 'data-retention',
    title: '9. Retention of Data',
    content: (
      <p>We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.</p>
    ),
  },
  {
    id: 'policy-changes',
    title: '10. Changes to This Privacy Policy',
    content: (
      <p>We may update this policy from time to time. Any changes will be posted on this page with an updated “Effective Date.”</p>
    ),
  },
  {
    id: 'contact-us',
    title: '11. Contact Us',
    content: (
      <div className="space-y-4 pt-2">
        <p>If you have any questions or concerns about this Privacy Policy, contact us at:</p>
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
            <strong>Address:</strong> Irumbupalam, Adimali, Chillithodu, Kerala – 685561
          </li>
        </ul>
      </div>
    ),
  },
]

export function PrivacyPolicyClient() {
  const introText = (
    <div className="space-y-4">
      <p>
        <a
          href="https://floraandfauna.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--color-primary)] hover:underline"
        >
          floraandfauna.org
        </a>{' '}
        (“we,” “our,” or “us”) respects your privacy and is committed to protecting your personal information. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website{' '}
        <a
          href="https://floraandfauna.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--color-primary)] hover:underline"
        >
          https://floraandfauna.org
        </a>{' '}
        or use our services.
      </p>
      <p>
        By using our platform, you consent to the practices described in this policy.
      </p>
    </div>
  )

  return (
    <SidebarDocLayout
      solidText="PRIVACY"
      italicText="Policy"
      description="Please read our privacy policy carefully to understand how we handle your personal information."
      effectiveDate="20th Jan, 2025"
      lastUpdate="20th Jan, 2025"
      introText={introText}
      sections={PRIVACY_SECTIONS}
    />
  )
}
