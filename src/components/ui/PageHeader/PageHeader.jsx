'use client'

import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'

export function PageHeader({
  solidText,
  italicText,
  description,
  showDivider = true,
  as = 'h2',
  align = 'center',
  className = '',
  descriptionClassName = '',
}) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`container-main w-full flex flex-col ${alignClass} px-6 md:px-8 ${className}`}>
      <SectionHeadingSplitAnimation
        as={as}
        solidText={solidText}
        italicText={italicText}
        align={align}
        className="mb-4"
      />
      {description && (
        <p className={`font-sans text-neutral-500 text-[16px] max-w-[700px] leading-[22px] tracking-[-1%] ${descriptionClassName}`}>
          {description}
        </p>
      )}

      {/* Horizontal Divider */}
      {showDivider && <div className="w-full h-[1px] bg-neutral-200 mt-12 mb-16" />}
    </div>
  )
}
