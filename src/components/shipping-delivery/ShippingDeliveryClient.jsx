'use client'

import { SidebarDocLayout } from '@/components/common/SidebarDocLayout/SidebarDocLayout'

const SHIPPING_SECTIONS = [
  {
    id: 'delivery-time',
    title: '1. DELIVERY TIME',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Orders are processed and dispatched within 1–3 business days of confirmation.</li>
        <li>Delivery time may vary depending on your location and shipping method, generally taking 3–10 business days for most locations in India.</li>
      </ol>
    ),
  },
  {
    id: 'shipping-charges',
    title: '2. SHIPPING CHARGES',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Free shipping for orders above ₹3000.</li>
        <li>For orders below ₹3000, a nominal shipping fee of ₹100–250 (depending on item ordered and the delivery location) will be charged.</li>
      </ol>
    ),
  },
  {
    id: 'order-tracking',
    title: '3. ORDER TRACKING',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>Once your order is shipped, you will receive a tracking number via email or SMS to monitor your shipment's progress.</li>
      </ol>
    ),
  },
  {
    id: 'delivery-partners',
    title: '4. DELIVERY PARTNERS',
    content: (
      <ol className="list-decimal pl-5 space-y-2">
        <li>We partner with reliable courier services to ensure safe and timely delivery. In remote areas, delivery times may be slightly extended.</li>
      </ol>
    ),
  },
  {
    id: 'delays',
    title: '5. DELAYS',
    content: (
      <p>
        While we strive to meet delivery timelines, unforeseen circumstances such as weather, strikes, or government restrictions may cause delays. We appreciate your patience in such cases.
      </p>
    ),
  },
]

export function ShippingDeliveryClient() {
  return (
    <SidebarDocLayout
      solidText="SHIPPING &"
      italicText="Delivery"
      description="We aim to deliver your orders in a timely and efficient manner. Below are the shipping details for your convenience"
      effectiveDate=""
      lastUpdate=""
      introText={null}
      sections={SHIPPING_SECTIONS}
    />
  )
}
