import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function SeeAllButton({
  label = 'See All',
  className = '',
  variant = 'default',
  onClick,
  href,
  'aria-label': ariaLabel = 'See all',
}) {
  const content = (
    <>
      <span className="see-all-btn__circle" aria-hidden="true">
        <span className="see-all-btn__icon see-all-btn__icon--out">
          <ArrowUpRight className="see-all-btn__arrow" strokeWidth={2} />
        </span>
        <span className="see-all-btn__icon see-all-btn__icon--in">
          <ArrowUpRight className="see-all-btn__arrow" strokeWidth={2} />
        </span>
      </span>
      <span className="see-all-btn__label">{label}</span>
    </>
  )

  const classes = `see-all-btn see-all-btn--${variant} ${className}`.trim()

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  )
}
