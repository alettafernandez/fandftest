'use client'

import { MapPin, Mail, Phone, Clock } from 'lucide-react'
import { ContactMap } from '@/components/contact/ContactMap/ContactMap'

export function ContactInfo({
  address,
  email,
  mobile,
  workingHours,
  ctaHeadingSolid,
  ctaHeadingItalic,
  ctaDescription,
  maplocation,
}) {
  // Fallback values
  const activeAddress = address || 'Adimaly Near Munnar in Kerala, India - 685561'
  const activeEmail = email || 'hello@floraandfauna.org'
  const activeMobile = mobile || '+91 859 4000 661'
  const activeWorkingHours = workingHours || 'Mon–Sun 9:00 am to 6:00 pm'

  // ctaHeadingSolid may be pipe-delimited e.g. "WE WOULD|LOVE TO" → split into array
  const rawSolid = ctaHeadingSolid || 'WE WOULD|LOVE TO'
  const solidLines = rawSolid.split('|').map((s) => s.trim())

  const activeCtaItalic = ctaHeadingItalic || 'hear from you'
  const activeCtaDesc =
    ctaDescription ||
    'It is a long established fact that a reader will be distracted by the readable content.'

  return (
    <section className="w-full bg-white pt-0 pb-0 flex flex-col items-center">

      {/* 4-Column Details Grid */}
      <div className="container-main w-full px-6 md:px-8 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Address */}
          <div className="flex flex-col">
            <span className="font-sans text-[#121212] text-[16px] font-semibold leading-[100%] tracking-[-1%] uppercase mb-5">
              ADDRESS
            </span>
            <div className="flex items-start gap-4">
              <MapPin className="h-5 w-5 text-neutral-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="text-[#3B3B3B] text-[16px] font-regular leading-[20px] tracking-[-1%]">
                {activeAddress}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <span className="font-sans text-[#121212] text-[16px] font-semibold leading-[100%] tracking-[-1%] uppercase mb-5">
              EMAIL
            </span>
            <div className="flex items-start gap-4">
              <Mail className="h-5 w-5 text-neutral-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <a
                href={`mailto:${activeEmail}`}
                className="font-sans text-[#4a4a4a] text-sm sm:text-[15px] leading-relaxed hover:text-[var(--color-primary)] hover:underline transition-colors"
              >
                {activeEmail}
              </a>
            </div>
          </div>

          {/* Mobile */}
          <div className="flex flex-col">
            <span className="font-sans text-[#121212] text-[16px] font-semibold leading-[100%] tracking-[-1%] uppercase mb-5">
              MOBILE
            </span>
            <div className="flex items-start gap-4">
              <Phone className="h-5 w-5 text-neutral-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <a
                href={`tel:${activeMobile.replace(/\s/g, '')}`}
                className="font-sans text-[#4a4a4a] text-sm sm:text-[15px] leading-relaxed hover:text-[var(--color-primary)] hover:underline transition-colors whitespace-nowrap"
              >
                {activeMobile}
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex flex-col">
            <span className="font-sans text-[#121212] text-[16px] font-semibold leading-[100%] tracking-[-1%] uppercase mb-5">
              WORKING HOURS
            </span>
            <div className="flex items-start gap-4">
              <Clock className="h-5 w-5 text-neutral-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="font-sans text-[#4a4a4a] text-sm sm:text-[15px] leading-relaxed">
                {activeWorkingHours}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section with Gold Overlay Card */}
      <ContactMap
        ctaSolidLines={solidLines}
        ctaItalic={activeCtaItalic}
        ctaDescription={activeCtaDesc}
        mapEmbedUrl={maplocation}
      />
    </section>
  )
}
