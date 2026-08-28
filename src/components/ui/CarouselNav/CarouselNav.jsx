'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

export function CarouselNav({ onPrev, onNext, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-[var(--radius-pill)] bg-[var(--color-dark)] px-3 py-2 ${className}`}
    >
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous slide"
        className="flex h-7 w-7 items-center justify-center text-white/70 transition-colors hover:text-white"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        className="flex h-7 w-7 items-center justify-center text-white/70 transition-colors hover:text-white"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}

export function DotPagination({
  count,
  active,
  onSelect,
  className = '',
  unstyled = false,
}) {
  return (
    <div
      className={
        unstyled ? className : `flex items-center justify-center gap-2 ${className}`.trim()
      }
      role="tablist"
      aria-label="Carousel pagination"
    >
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => onSelect?.(i)}
          className={
            unstyled
              ? undefined
              : `h-2 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 bg-gray-800' : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`
          }
        />
      ))}
    </div>
  )
}

export function PillPagination({ count, active, onSelect, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => onSelect?.(i)}
          className={`rounded-full bg-white transition-all duration-300 ${
            i === active ? 'h-2 w-10' : 'h-2 w-2 opacity-60 hover:opacity-100'
          }`}
        />
      ))}
    </div>
  )
}
