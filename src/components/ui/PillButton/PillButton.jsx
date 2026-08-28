'use client'

import Link from 'next/link'
import { SeeAllButton } from '@/components/ui/SeeAllButton/SeeAllButton'


export function PillButton({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  href,
}) {
  const variants = {
    primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)]',
    outline: 'border border-black text-black hover:bg-black hover:text-white',
    white: 'bg-white text-[var(--color-primary)] hover:bg-gray-100',
  }

  const baseClasses = `inline-flex items-center justify-center border-0 rounded-[var(--radius-pill)] px-7 py-3 text-sm font-semibold transition-colors duration-200 ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={baseClasses} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClasses}
    >
      {children}
    </button>
  )
}

/** Hero-style circle CTA — same sliding-arrow hover as See All */
export function CircleCTA({ label, className = '', href }) {
  return (
    <SeeAllButton
      label={label}
      href={href}
      variant="hero"
      className={className}
      aria-label={label}
    />
  )
}
