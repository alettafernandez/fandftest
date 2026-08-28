'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

export function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const dropdownRef = useRef(null)
  const recaptchaRef = useRef(null)
  const [widgetId, setWidgetId] = useState(null)

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  useEffect(() => {
    let checkInterval
    let isMounted = true

    const renderRecaptcha = () => {
      if (window.grecaptcha && window.grecaptcha.render && recaptchaRef.current) {
        clearInterval(checkInterval)
        try {
          if (recaptchaRef.current.children.length === 0) {
            const id = window.grecaptcha.render(recaptchaRef.current, {
              sitekey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
              theme: 'light',
            })
            if (isMounted) setWidgetId(id)
          }
        } catch (e) {
          console.error('Error rendering recaptcha:', e)
        }
      }
    }

    if (window.grecaptcha && window.grecaptcha.render) {
      renderRecaptcha()
    } else {
      checkInterval = setInterval(renderRecaptcha, 500)
    }

    return () => {
      isMounted = false
      clearInterval(checkInterval)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.currentTarget)
    let recaptchaToken = formData.get('g-recaptcha-response')
    if (!recaptchaToken && widgetId !== null && window.grecaptcha) {
      recaptchaToken = window.grecaptcha.getResponse(widgetId)
    }

    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
    if (siteKey && !recaptchaToken) {
      setError('Please complete the reCAPTCHA checkbox.')
      setLoading(false)
      return
    }

    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      enquiryType: formData.get('enquiryType'),
      message: formData.get('message'),
      recaptchaToken: recaptchaToken,
      type: 'contact'
    }

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await res.json()
      if (!res.ok) {
        throw new Error(result.error || 'Something went wrong. Please try again.')
      }

      setSuccess('Thank you! Your message has been sent successfully.')
      e.target.reset()
      setSelectedOption('')
      if (window.grecaptcha) {
        if (widgetId !== null) {
          window.grecaptcha.reset(widgetId)
        } else {
          window.grecaptcha.reset()
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to submit the form. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="w-full bg-white pt-18 pb-24 flex justify-center">
      <div className="container-main w-full max-w-[668px] px-6 md:px-0">
        <form onSubmit={handleSubmit} className="flex flex-col w-full space-y-0">
          {/* Full Name */}
          <div className="w-full">
            <input
              type="text"
              name="name"
              placeholder="FULL NAME"
              className="w-full h-[75px] rounded-full border border-neutral-200 px-8 text-[16px] font-medium tracking-[0.01em] text-[#121212] placeholder:text-[13px] placeholder:font-bold placeholder:tracking-[0.05em] placeholder:text-[#121212]/45 focus:outline-none focus:border-neutral-400 bg-white"
              required
            />
          </div>

          {/* Email Address */}
          <div className="w-full">
            <input
              type="email"
              name="email"
              placeholder="EMAIL ADDRESS"
              className="w-full h-[75px] rounded-full border border-neutral-200 px-8 text-[16px] font-medium tracking-[0.01em] text-[#121212] placeholder:text-[13px] placeholder:font-bold placeholder:tracking-[0.05em] placeholder:text-[#121212]/45 focus:outline-none focus:border-neutral-400 bg-white"
              required
            />
          </div>

          {/* Mobile Number */}
          <div className="w-full">
            <input
              type="tel"
              name="phone"
              placeholder="MOBILE NUMBER"
              className="w-full h-[75px] rounded-full border border-neutral-200 px-8 text-[16px] font-medium tracking-[0.01em] text-[#121212] placeholder:text-[13px] placeholder:font-bold placeholder:tracking-[0.05em] placeholder:text-[#121212]/45 focus:outline-none focus:border-neutral-400 bg-white"
              required
            />
          </div>

          {/* Type of Enquiry (Custom Dropdown) */}
          <div ref={dropdownRef} className="relative w-full">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full h-[75px] rounded-full border border-neutral-200 px-8 text-[13px] font-bold tracking-[0.05em] text-left bg-white focus:outline-none focus:border-neutral-400 cursor-pointer flex items-center justify-between"
            >
              <span className={selectedOption ? 'text-[#121212] text-[16px] font-medium tracking-[0.01em]' : 'text-[#121212]/45 text-[13px] font-bold tracking-[0.05em]'}>
                {selectedOption ? selectedOption : 'TYPE OF ENQUIRY'}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-neutral-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                  }`}
                strokeWidth={2}
              />
            </button>

            {isOpen && (
              <div className="absolute top-[calc(100%+8px)] left-0 right-0 z-50 bg-white border border-neutral-200 shadow-[0_15px_40px_rgba(0,0,0,0.12)] rounded-[20px] overflow-hidden py-2 flex flex-col">
                {[
                  'GENERAL ENQUIRY',
                  'TICKETS & BOOKINGS',
                  'EVENTS & SCHOOL TRIPS',
                  'FEEDBACK & OTHER',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedOption(opt)
                      setIsOpen(false)
                    }}
                    className="w-full text-left px-8 py-4 text-[13px] font-bold text-[#121212]/70 hover:text-[#121212] hover:bg-neutral-50 transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
            <input type="hidden" name="enquiryType" value={selectedOption} required />
          </div>

          {/* Message */}
          <div className="w-full">
            <textarea
              name="message"
              placeholder="MESSAGE"
              rows={6}
              className="w-full rounded-[50px] border border-neutral-200 p-8 text-[16px] font-medium tracking-[0.01em] text-[#121212] placeholder:text-[13px] placeholder:font-bold placeholder:tracking-[0.05em] placeholder:text-[#121212]/45 focus:outline-none focus:border-neutral-400 bg-white resize-none"
              required
            />
          </div>

          {/* Google reCAPTCHA v2 Checkbox Widget */}
          <div className="w-full py-4 flex justify-center">
            <div ref={recaptchaRef}></div>
          </div>

          {error && (
            <div className="w-full p-4 mb-4 text-sm text-red-700 bg-red-50 rounded-[20px] text-center font-semibold border border-red-200">
              {error}
            </div>
          )}

          {success && (
            <div className="w-full p-4 mb-4 text-sm text-green-700 bg-green-50 rounded-[20px] text-center font-semibold border border-green-200">
              {success}
            </div>
          )}

          {/* Submit Button */}
          <div className="w-full mt-2">
            <button
              type="submit"
              disabled={loading}
              className="relative w-full h-[70px] rounded-full bg-[#121212] hover:bg-[#222222] disabled:bg-neutral-400 transition-colors duration-200 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed select-none text-white text-[16px] font-bold tracking-[0.15em] uppercase px-8"
            >
              <span>{loading ? 'SUBMITTING...' : 'SUBMIT'}</span>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 h-[60px] w-[60px] rounded-full bg-[#127226] hover:bg-[#1b742c] flex items-center justify-center transition-colors">
                <ArrowUpRight className="h-[20px] w-[20px] text-white" strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
