'use client'

import Link from 'next/link'
import { Logo } from '@/components/ui/Logo/Logo'


const QUICK_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Blogs', href: '/blog' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Contact', href: '/contact' },
  { label: 'Shipping & Delivery', href: '/shipping-delivery' },
  { label: 'Return & Refund Policy', href: '/return-refund' }
]
const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/flora_n_fauna_munnar/' },
  { label: 'Youtube', href: 'https://www.youtube.com/channel/UCQzxD8iTXgY9Ao7jsOWnKwA' },
  { label: 'Facebook', href: 'https://www.facebook.com/floranfaunamunnar/' }
]

export function Footer() {
  return (
    <footer className="relative z-[5] row-start-2 col-start-1 bg-white pt-16 pb-[clamp(1.5rem,3vw,2rem)] lg:pt-[clamp(3rem,5vw,4rem)]">
      <div className="mx-auto max-w-[var(--max-width)] px-[var(--section-padding-x)] flex flex-col">
        <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,2.5rem)] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[var(--footer-columns-gap)] lg:w-[var(--footer-columns-width)] lg:max-w-full lg:pr-0">
          <div className="min-w-0">
            <h4 className="m-0 mb-6 font-sans text-[16px] font-semibold tracking-[0.08em] uppercase text-[#A6A6A6]">Quick links</h4>
            <ul className="flex flex-col gap-2 m-0 p-0 list-none">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-block font-sans text-[0.875rem] leading-normal text-[var(--color-text-muted)] no-underline transition-all duration-200 ease-out origin-left hover:translate-x-1.5 hover:scale-[1.02] hover:text-black">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h4 className="m-0 mb-6 font-sans text-[16px] font-semibold tracking-[0.08em] uppercase text-[#A6A6A6]">Follow us</h4>
            <ul className="flex flex-col gap-2 m-0 p-0 list-none">
              {SOCIAL.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-block font-sans text-[0.875rem] leading-normal text-[var(--color-text-muted)] no-underline transition-all duration-200 ease-out origin-left hover:translate-x-1.5 hover:scale-[1.02] hover:text-black">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h4 className="m-0 mb-6 font-sans text-[16px] font-semibold tracking-[0.08em] uppercase text-[#A6A6A6]">Contact</h4>
            <address className="flex flex-col gap-2 m-0 font-sans text-[0.875rem] not-italic leading-normal text-[var(--color-text-muted)] break-normal overflow-wrap-normal">
              <p className="m-0">Adimaly Near Munnar in Kerala, India – 685561</p>
              <p className="m-0">
                <a href="tel:+918594000661" className="hover:text-black transition-colors duration-200">
                  +91 859 4000 661
                </a>
              </p>
              <p className="m-0">
                <a href="mailto:info@floraandfauna.org" className="hover:text-black transition-colors duration-200">
                  info@floraandfauna.org
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-[var(--footer-brand-margin-top)] max-w-[min(100%,var(--footer-brand-max-width))]">
          <Logo className="block w-[min(100%,var(--footer-logo-width))] h-auto mb-[calc(-1*var(--footer-logo-trim-bottom))]" />
          <p className="mt-[var(--footer-brand-gap)] font-sans text-[0.875rem] leading-[1.65] text-[var(--color-text-muted)]">
            Nestled in Adimaly, the heart of Kerala’s hill entrance, Flora & Fauna is a distinctive pet park and sanctuary that seamlessly blends the peaceful tranquility of nature with the wonders of wildlife.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-border)] pt-[clamp(1.25rem,2.5vw,1.5rem)] text-center font-sans text-[16px] text-[#3B3B3B] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Flora &amp; Fauna Munnar Eco Park, All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end sm:gap-6">
            <Link href="/terms-conditions" className="text-[#A6A6A6] inline-block underline transition-all duration-200 ease-out hover:scale-105 hover:text-black">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy" className="text-[#A6A6A6] inline-block underline transition-all duration-200 ease-out hover:scale-105 hover:text-black">Privacy Policy</Link>
            <div className="">
              Powered by{' '}
              <a href="https://leapcodes.com" target='_blank' className="text-[#3B3B3B] inline-block underline transition-all duration-200 ease-out hover:scale-105 hover:text-black">Leapcodes</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
