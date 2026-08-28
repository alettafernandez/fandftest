'use client'

import { ArrowDown } from 'lucide-react'

/* ── SVG icons ─────────────────────────────────────────── */
function IconInstagram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconLinkedin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function IconYoutube() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconX() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.746-8.85L1.254 2.25H8.08l4.26 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'Instagram', icon: <IconInstagram />, href: 'https://www.instagram.com/florafaunamunnar/' },
  { label: 'LinkedIn', icon: <IconLinkedin />, href: 'https://www.linkedin.com/company/florafaunamunnar/' },
  { label: 'YouTube', icon: <IconYoutube />, href: 'https://www.youtube.com/@florafaunamunnar' },
  { label: 'X', icon: <IconX />, href: 'https://twitter.com/florafaunamunnar' },
]

/**
 * BlogSocialSidebar
 * Fixed right-edge column matching the reference:
 *   ① Dark circular scroll-down button (top)
 *   ② Social media icons below (Instagram · LinkedIn · YouTube · X)
 *
 * Hidden on mobile, visible on lg+ only.
 */
export function BlogSocialSidebar({ onScrollDown, visible = false }) {
  return (
    <aside
      aria-label="Scroll and social media links"
      className={`
        hidden lg:flex flex-col items-center gap-[20px]
        fixed right-6 top-1/2 -translate-y-1/2 z-30
        transition-all duration-300 ease-out
        ${visible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 translate-x-8 pointer-events-none'
        }
      `}
    >
      {/* ── Scroll-down circular button ── */}
      <button
        onClick={onScrollDown}
        aria-label="Scroll to article content"
        className="
          flex items-center justify-center
          w-[80px] h-[80px] rounded-full
          bg-[#121212] text-white
          border-0 cursor-pointer
          shadow-[0_6px_20px_rgba(0,0,0,0.35)]
          hover:bg-[#333] hover:scale-105
          transition-all duration-200
          mb-[8px]
        "
      >
        <ArrowDown size={20} />
      </button>

      {/* ── Social icons ── */}
      {SOCIALS.map(({ label, icon, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow on ${label}`}
          className="flex items-center justify-center w-[32px] h-[32px] text-[#555555] hover:text-[#111] hover:scale-110 transition-all duration-200"
        >
          {icon}
        </a>
      ))}
    </aside>
  )
}
