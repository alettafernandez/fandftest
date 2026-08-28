'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/ui/Logo/Logo'
import { PillButton } from '@/components/ui/PillButton/PillButton'
import { useScrolledHeader } from '@/lib/hooks/useScrolledHeader'

const NAV_LINKS = [
  { label: "About Us", href: "/about" },
  { label: 'Experiences', href: '/experiences' },
  /*{ label: 'Shop', href: '#shop' },*/
  { label: 'Plan Your Visit', href: '/plan-your-visit' },
  { label: 'Contact Us', href: '/contact' },
]

export function Header({ overlay = false, forceScrolled = false }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrolled = useScrolledHeader()
  const pathname = usePathname()

  // Header is transparent ONLY on the home page when not scrolled/forced.
  // For all other pages, it is white by default.
  const isScrolled = scrolled || forceScrolled || pathname !== '/'

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  const positionClass = overlay
    ? isScrolled
      ? 'fixed inset-x-0'
      : 'absolute inset-x-0'
    : 'sticky'

  const headerClassName = [
    positionClass,
    'top-0 z-50 w-full transition-all duration-300',
    isScrolled
      ? 'bg-white shadow-[0_1px_0_var(--color-border)] text-black'
      : 'bg-transparent text-white',
  ]
    .filter(Boolean)
    .join(' ')

  const navClassName = [
    'flex items-center p-[5px] gap-0.5 rounded-full border transition-all duration-200 isolation-isolate h-[var(--nav-pill-height)]',
    isScrolled
      ? 'bg-[rgba(0,0,0,0.04)] border-transparent shadow-none'
      : 'bg-[rgba(255,255,255,0.1)] border-[rgba(255,255,255,0.22)] shadow-[0_4px_24px_rgba(0,0,0,0.18),_inset_0_1px_0_rgba(255,255,255,0.28)] [backdrop-filter:blur(40px)_saturate(180%)]'
  ].join(' ')

  const homeLinkClassName = [
    'flex items-center justify-center shrink-0 rounded-full transition-all duration-200 w-[var(--nav-home-size)] h-[var(--nav-home-size)]',
    isScrolled
      ? `text-black hover:bg-black/5 ${pathname === '/' ? 'bg-black/5 font-semibold' : ''}`
      : `bg-[rgba(255,255,255,0.92)] text-black shadow-[inset_0_0.5px_0_rgba(255,255,255,0.8)] hover:bg-white ${pathname === '/' ? 'bg-white font-semibold' : ''}`
  ].join(' ')

  return (
    <header className={headerClassName}>
      <div className="container-main flex items-center justify-between gap-4 h-[var(--header-bar-height)] min-h-[var(--header-bar-height)]">
        <Link
          href="/"
          aria-label="Flora & Fauna home"
          onClick={closeMobile}
          className="flex items-center shrink-0 h-full focus:outline-none"
        >
          <Logo className="block w-[var(--logo-width)] h-[var(--logo-height)] shrink-0 object-contain object-left" />
        </Link>

        <div className="hidden xl:flex items-center gap-[var(--nav-actions-gap)] h-full shrink-0">
          <nav aria-label="Main navigation" className={navClassName}>
            <Link
              href="/"
              className={homeLinkClassName}
              aria-label="Home"
              aria-current={pathname === '/' ? 'page' : undefined}
            >
              <img
                src="/images/icons/home-icon-header.svg"
                alt=""
                aria-hidden="true"
                className="w-[1.375rem] h-[1.25rem]"
              />
            </Link>
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/')
              const activeHoverBg = isScrolled ? 'hover:bg-black/5' : 'hover:bg-white/10'
              const activeBg = isScrolled ? 'bg-black/5 font-semibold' : 'bg-white/10 font-semibold'

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center h-[var(--nav-home-size)] px-3.5 lg:px-2.5 xl:px-4 rounded-full font-sans text-[16px] font-regular leading-[100%] tracking-[0%] whitespace-nowrap transition-all duration-200 ${isScrolled ? 'text-black' : 'text-white'
                    } ${isActive ? activeBg : activeHoverBg}`}
                >
                  <span className="translate-y-[1.5px] block">
                    {link.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          <PillButton
            href="https://onlinebooking.floraandfauna.org"
            className="!inline-flex !items-center !justify-center !shrink-0 h-[var(--nav-book-btn-height)] min-h-[var(--nav-book-btn-height)] px-[var(--nav-book-btn-padding-x)] rounded-full font-sans text-[16px] !font-regular leading-[100%] tracking-[0%] whitespace-nowrap bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)]"
          >
            <span className="translate-y-[1.5px] block">
              Book Tickets
            </span>
          </PillButton>
        </div>

        <div className="flex xl:hidden items-center gap-[0.625rem] h-full">
          <div className="hidden min-[440px]:block">
            <PillButton
              href="https://onlinebooking.floraandfauna.org"
              className="!inline-flex !items-center !justify-center !shrink-0 h-[2.5rem] min-h-[2.5rem] px-3.5 rounded-full font-sans text-[14px] !font-regular leading-[100%] tracking-[0%] whitespace-nowrap bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)]"
            >
              <span className="translate-y-[1.5px] block">
                Book Tickets
              </span>
            </PillButton>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`flex items-center justify-center shrink-0 w-[var(--nav-home-size)] h-[var(--nav-home-size)] border-[0.5px] rounded-full transition-all duration-200 ${isScrolled
              ? 'bg-[rgba(0,0,0,0.04)] border-transparent text-black hover:bg-black/5 [backdrop-filter:none]'
              : 'bg-[rgba(255,255,255,0.1)] border-[rgba(255,255,255,0.22)] shadow-[0_4px_24px_rgba(0,0,0,0.18)] text-white hover:bg-white/10 [backdrop-filter:blur(40px)_saturate(180%)]'
              }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 xl:hidden overflow-hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          aria-label="Close menu"
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeMobile}
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white p-6 pt-20 shadow-2xl transition-transform duration-300 ease-out sm:max-w-xs ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close menu"
            className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <Link
            href="/"
            onClick={closeMobile}
            className="mb-4 flex items-center gap-3 rounded-xl bg-[var(--color-bg-mint)] px-4 py-3 text-sm font-semibold text-black"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <img
                src="/images/icons/home-icon-header.svg"
                alt=""
                aria-hidden="true"
                className="w-[1.375rem] h-[1.25rem]"
              />
            </span>
            Home
          </Link>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeMobile}
              className="border-b border-[var(--color-border)] py-4 text-base font-extralight text-black transition-colors hover:text-[var(--color-primary)]"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-auto pt-6">
            <PillButton
              href="https://onlinebooking.floraandfauna.org"
              onClick={closeMobile}
              className="w-full bg-[var(--color-primary)] py-3 text-white hover:bg-[var(--color-primary-light)]"
            >
              Book Tickets
            </PillButton>
          </div>
        </nav>
      </div>
    </header>

  )
}
