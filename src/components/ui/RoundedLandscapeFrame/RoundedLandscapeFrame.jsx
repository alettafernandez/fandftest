import Image from 'next/image'

/** About gallery: 383×257 landscape, tight top corners + large bottom corners. */
export function RoundedLandscapeFrame({ src, alt, className = '' }) {
  return (
    <div className={`relative w-full aspect-[383/257] @container rounded-tl-[clamp(4px,2.09cqw,var(--radius-about-top))] rounded-tr-[clamp(4px,2.09cqw,var(--radius-about-top))] rounded-bl-[clamp(20px,12.53cqw,var(--radius-about-bottom))] rounded-br-[clamp(20px,12.53cqw,var(--radius-about-bottom))] overflow-hidden isolate transform translate-z-0 ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        width={383}
        height={257}
        className="absolute inset-0 w-full h-full max-w-none object-cover object-center transition-transform duration-[var(--about-image-hover-duration)] ease-[var(--ease-in-out)] scale-100 group-hover:scale-[var(--about-image-hover-scale)] group-focus-within:scale-[var(--about-image-hover-scale)] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100"
      />
    </div>
  )
}
