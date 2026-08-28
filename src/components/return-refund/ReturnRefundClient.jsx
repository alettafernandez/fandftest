'use client'

import { SidebarDocLayout } from '@/components/common/SidebarDocLayout/SidebarDocLayout'

const REFUND_SECTIONS = [
  {
    id: 'eligibility',
    title: '1. ELIGIBILITY FOR RETURNS',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Items must be unused, in their original condition, and in the original packaging with all tags, manuals, and accessories intact.</li>
        <li>Certain products such as plants, perishable goods, and customized products are non-returnable unless they arrive damaged or defective.</li>
      </ol>
    ),
  },
  {
    id: 'process',
    title: '2. RETURN PROCESS',
    content: (
      <div className="space-y-4">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            Contact our customer service at{' '}
            <a href="mailto:customercare@floraandfauna.org" className="text-[var(--color-primary)] hover:underline">
              customercare@floraandfauna.org
            </a>{' '}
            via mail or call us to{' '}
            <a href="tel:+918594000662" className="text-[var(--color-primary)] hover:underline">
              +91 8594000662
            </a>{' '}
            with your order details and reason for return.
          </li>
          <li>Upon approval, you will receive instructions for returning the product.</li>
        </ol>
        <p className="mt-4 text-neutral-700">
          <strong>Refunds:</strong> Refunds will be processed to your original payment method within{' '}
          <strong>8–10 business days</strong> of receipt and verification of the returned item. For COD orders,
          refunds will be initiated to your bank account after collecting bank details.
        </p>
      </div>
    ),
  },
  {
    id: 'cancellation',
    title: '3. ORDER CANCELLATION',
    content: (
      <div className="space-y-3">
        <p className="font-semibold text-neutral-800">Product Cancellation</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Orders can be canceled within 18 hours of placing the order or before dispatch.</li>
          <li>
            To cancel, contact our customer service at{' '}
            <a href="mailto:customercare@floraandfauna.org" className="text-[var(--color-primary)] hover:underline">
              customercare@floraandfauna.org
            </a>{' '}
            via mail or call us to{' '}
            <a href="tel:+918594000662" className="text-[var(--color-primary)] hover:underline">
              +91 8594000662
            </a>.
          </li>
          <li>Refunds for canceled orders will be processed to the original payment method within 5–7 business days.</li>
        </ol>
      </div>
    ),
  },
  {
    id: 'service-collection',
    title: '4. SERVICE CANCELLATION',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Services cannot be canceled once booked. However, they can be rescheduled one time for up to 2 months from the original booking date.</li>
      </ol>
    ),
  },
  {
    id: 'refunds-for-returns',
    title: '5. REFUNDS FOR RETURNS',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Refunds will be initiated after the returned product has been inspected and approved.</li>
        <li>The refund process typically takes <strong>8–10 business days</strong> from the date of approval.</li>
      </ol>
    ),
  },
  {
    id: 'non-returnable',
    title: '6. NON-RETURNABLE PRODUCTS',
    content: (
      <p>
        Certain items, as mentioned in the Return Policy, cannot be returned unless damaged or defective.
      </p>
    ),
  },
  {
    id: 'contact-us',
    title: '7. CONTACT US',
    content: (
      <p>
        If you have any questions or concerns about our policies, feel free to reach out to us at{' '}
        <a href="mailto:customercare@floraandfauna.org" className="text-[var(--color-primary)] hover:underline">
          customercare@floraandfauna.org
        </a>{' '}
        via mail or call us to{' '}
        <a href="tel:+918594000662" className="text-[var(--color-primary)] hover:underline">
          +91 8594000662
        </a>.
      </p>
    ),
  },
]

export function ReturnRefundClient() {
  const introText = (
    /* <p>
      We understand that plans change. Below is our policy for returns and cancellations of ticket bookings and physical products purchased via our website{' '}
      <a href="https://floraandfauna.org" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">
        https://floraandfauna.org
      </a>.
    </p> */
    null
  )

  return (
    <SidebarDocLayout
      solidText="RETURN &"
      italicText="Refund Policy"
      description="At Flora and Fauna, we prioritize customer satisfaction. If you’re not completely satisfied with your purchase, you can request a return within 2 days of receiving the product."
      effectiveDate=""
      lastUpdate=""
      introText={introText}
      sections={REFUND_SECTIONS}
    />
  )
}
