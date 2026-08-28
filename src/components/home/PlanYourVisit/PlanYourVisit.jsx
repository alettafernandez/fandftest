'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Calendar, Clock, MapPin, Pause, Play, Train } from 'lucide-react'
import { planYourVisitVideo, visitMain, FLORA_FAUNA_MAPS_URL } from '@/lib/assets'
import { Logo } from '@/components/ui/Logo/Logo'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'


const INFO_ITEMS = [
  {
    icon: Clock,
    iconBg: 'var(--color-icon-green-bg)',
    iconColor: 'var(--color-primary)',
    label: 'OPENING HOURS',
    value: '9:00 AM – 6:00 PM, Daily',
    sub: 'Last entry at 5pm',
  },
  {
    icon: MapPin,
    iconBg: 'var(--color-icon-orange-bg)',
    iconColor: '#ea580c',
    label: 'LOCATION',
    value: 'Adimaly, Munnar',
    sub: 'Near Munnar in Kerala, India – 685561',
  },
  {
    icon: Calendar,
    iconBg: 'var(--color-icon-yellow-bg)',
    iconColor: '#ca8a04',
    label: 'BEST SEASON',
    value: 'October – March',
    sub: 'Post monsoon is most beautiful',
  },
  {
    icon: Train,
    iconBg: 'var(--color-icon-blue-bg)',
    iconColor: '#2563eb',
    label: 'NEAREST TRANSPORT',
    value: 'Aluva Railway Station – 80km',
    sub: 'Cab & auto available from adimaly town',
  },
]

export function PlanYourVisit() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    void video.play().catch(() => {
      setIsPlaying(false)
    })
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  return (
    <section id="plan-your-visit" className="plan-section section-padding">
      <div className="container-main">
        <div className="plan-section__grid">
          <div className="plan-section__content">
            <SectionHeadingSplitAnimation
              solidText="PLAN"
              italicText="Your Visit"
              align="left"
              className="plan-section__heading"
            />

            <ul className="plan-section__info-list">
              {INFO_ITEMS.map((item) => (
                <li key={item.label} className="plan-section__info-row">
                  <div
                    className="plan-section__icon"
                    style={{ backgroundColor: item.iconBg }}
                  >
                    <item.icon className="plan-section__icon-svg" style={{ color: item.iconColor }} />
                  </div>
                  <div className="plan-section__info-copy">
                    <span className="plan-section__label">{item.label}</span>
                    <p className="plan-section__value">{item.value}</p>
                    <p className="plan-section__sub">{item.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="plan-section__visual">
            <div className="plan-section__media-stack">
              <div className="plan-section__video-wrap">
                <video
                  ref={videoRef}
                  className="plan-section__video"
                  src={planYourVisitVideo}
                  poster={visitMain}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <button
                  type="button"
                  className="plan-section__play"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? (
                    <Pause className="plan-section__play-icon" strokeWidth={1.75} />
                  ) : (
                    <Play className="plan-section__play-icon" strokeWidth={1.75} />
                  )}
                </button>
              </div>

              <div className="plan-section__visual-blue">
                <div className="plan-section__map-card">
                  <Logo className="plan-section__logo" />
                  <a
                    href={FLORA_FAUNA_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="plan-section__maps-link"
                  >
                    <span className="plan-section__maps-btn" aria-hidden>
                      <ArrowUpRight className="plan-section__maps-icon" strokeWidth={1.75} />
                    </span>
                    <span className="plan-section__maps-text">Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
