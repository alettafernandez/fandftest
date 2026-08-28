'use client'

import { FLORA_FAUNA_MAPS_URL } from '@/lib/assets'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'

export function ContactMap({
  ctaSolidLines,
  ctaItalic,
  ctaDescription,
  mapEmbedUrl: mapEmbedUrlProp,
}) {
  // Strapi stores the URL sometimes with surrounding quotes — strip them
  const rawMap = mapEmbedUrlProp ? String(mapEmbedUrlProp).replace(/^"+|"+$/g, '').trim() : null

  // Free Google Maps embed link for Flora & Fauna Munnar Eco Park in Adimaly, Kerala
  const mapEmbedUrl =
    rawMap ||
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245.5508838834831!2d76.86651192605495!3d10.032190738917018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0795c571c2346f%3A0x658e50718dfe0d89!2sFlora%20And%20Fauna%20Munnar%20Eco%20Park!5e0!3m2!1sen!2sin!4v1782988473864!5m2!1sen!2sin'

  const solidLines = ctaSolidLines || ['WE WOULD', 'LOVE TO']
  const activeItalic = ctaItalic || 'hear from you'
  const activeDesc =
    ctaDescription ||
    'It is a long established fact that a reader will be distracted by the readable content.'

  return (
    <div className="w-full relative h-[450px] sm:h-[550px] md:h-[600px] mb-[190px] md:mb-[230px] z-10">
      {/* Map Clip Container */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Interactive Google Map iframe */}
        <iframe
          title="Flora & Fauna Eco Park Map"
          src={mapEmbedUrl}
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex justify-center translate-y-1/2 p-6 pointer-events-none z-20">
        <a
          href={FLORA_FAUNA_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto w-full max-w-[668px] min-h-[380px] md:min-h-[440px] py-10 bg-[#E89600] hover:bg-[#cf8500] transition-all duration-300 ease-out rounded-[15px] px-6 md:px-[10px] shadow-[0_20px_50px_rgba(232,150,0,0.35)] hover:shadow-[0_25px_60px_rgba(232,150,0,0.45)] flex flex-col items-center justify-center text-center text-white transform hover:-translate-y-1 cursor-pointer select-none"
        >
          <SectionHeadingSplitAnimation
            as="span"
            solidText={solidLines}
            italicText={activeItalic}
            light={true}
            breakItalic={true}
            sizeClasses="text-[clamp(1.75rem,7.5vw,4.875rem)] md:text-[78px] leading-[100%] tracking-[0%] font-bold text-[#FFFFFF] max-md:whitespace-normal"
            italicSizeClasses="text-[clamp(1.5rem,6.5vw,4.0625rem)] md:text-[65px] leading-[100%] tracking-[0%] font-normal text-[#FFFFFF] max-md:whitespace-normal"
            className="mb-4"
          />
          <p className="font-sans text-[16px] leading-[20px] tracking-[-1%] font-regular text-[#FFFFFF] max-w-[400px]">
            {activeDesc}
          </p>
        </a>
      </div>
    </div>
  )
}
