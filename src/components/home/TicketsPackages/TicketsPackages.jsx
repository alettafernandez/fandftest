'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CircleCheck, Clock } from 'lucide-react'
import { PDF_LOREM_SHORT } from '@/lib/assets'
import { SectionHeadingSplitAnimation } from '@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation'

const PLANS = [
  /*{
    name: 'Explorer Pass',
    subtitle: 'Basic Entry',
    iconBg: '#ffedd5',
    iconColor: '#ea580c',
    adult: '₹650',
    child: '₹400',
    childLabel: 'Child (5 -12 Yrs)',
    featured: false,
    groupPricing: false,
    features: [
      'Standard Park Access',
      'Exotic Pets & Bird Zones',
      'Nature Garden Trails',
      'Self Guided Exploration',
    ],
  },*/
  {
    name: 'Family Escape',
    subtitle: 'Basic Entry',
    iconBg: '#fef9c3',
    iconColor: '#ca8a04',
    adult: '₹650',
    child: '₹400',
    childLabel: 'Child (5 -12 Yrs)',
    featured: false,
    groupPricing: false,
    href: 'https://onlinebooking.floraandfauna.org',
    features: [
      'Standard Park Access',
      'Exotic Pets & Bird Zones',
      'Nature Garden Trails',
      'Self Guided Exploration',
    ],
  },
  {
    name: 'Premium Encounter',
    subtitle: 'Enhanced Experience',
    iconBg: '#ffffff',
    iconColor: '#316336',
    adult: '₹1200',
    child: '₹900',
    childLabel: 'Child (5 -12 Yrs)',
    featured: true,
    groupPricing: false,
    href: 'https://onlinebooking.floraandfauna.org',
    features: [
      'Standard Park Access',
      'Exotic Pets & Bird Zones',
      'Nature Garden Trails',
      'Self Guided Exploration',
    ],
  },
  {
    name: 'Group Experience',
    subtitle: 'Basic Entry',
    iconBg: '#dbeafe',
    iconColor: '#2563eb',
    adult: '₹000',
    child: '10+ Members',
    childLabel: '',
    featured: false,
    groupPricing: true,
    href: '/contact',
    features: [
      'Standard Park Access',
      'Exotic Pets & Bird Zones',
      'Nature Garden Trails',
      'Self Guided Exploration',
    ],
  },
]

export function TicketsPackages({ solidText, italicText, description, plans }) {
  const activeSolidText = solidText || "TICKETS &";
  const activeItalicText = italicText || "Packages";
  const activeDescription = description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.";

  const activePlans = plans && plans.length > 0
    ? plans.map(p => ({
        name: p.name,
        subtitle: p.subtitle,
        iconBg: p.iconBg,
        iconColor: p.iconColor,
        adult: p.adultPrice,
        child: p.childPrice,
        childLabel: p.childLabel,
        featured: p.featured,
        groupPricing: p.groupPricing,
        href: p.href || '#',
        features: p.features ? p.features.map(f => typeof f === 'string' ? f : f.text) : []
      }))
    : PLANS;

  return (
    <section className="tickets-section section-padding">
      <div className="container-main">
        <div className="tickets-section__header-wrap">
          <motion.div
            className="tickets-section__parrot-wrapper flex items-center justify-center"
            initial={{ opacity: 0, x: -100, y: '-50%', scale: 0.7, rotate: -15 }}
            whileInView={{
              opacity: 1,
              x: 0,
              y: '-50%',
              scale: 1,
              rotate: 0,
              transition: {
                type: 'spring',
                stiffness: 60,
                damping: 14,
                duration: 1.2,
              },
            }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/images/3d-animals/parrot-fly.png"
              alt=""
              className="tickets-section__parrot"
              aria-hidden
            />
          </motion.div>
          <SectionHeadingSplitAnimation
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="center"
            className="tickets-section__heading"
          />
        </div>

        <p className="tickets-section__intro">{activeDescription}</p>

        <div className="tickets-section__cards">
          {activePlans.map((plan, index) => (
            <motion.article
              key={plan.name}
              className={`tickets-section__card${plan.featured ? ' tickets-section__card--featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="tickets-section__card-head">
                <div
                  className="tickets-section__card-icon"
                  style={{ backgroundColor: plan.iconBg }}
                >
                  <Clock className="h-5 w-5" style={{ color: plan.iconColor }} />
                </div>
                <div>
                  <h3 className="tickets-section__plan-name">{plan.name}</h3>
                  <p className="tickets-section__plan-sub">{plan.subtitle}</p>
                </div>
              </div>

              {plan.groupPricing ? (
                <div className="tickets-section__pricing tickets-section__pricing--group">
                  <p className="tickets-section__price">{plan.adult}</p>
                  <p className="tickets-section__price-label">{plan.child}</p>
                </div>
              ) : (
                <div className="tickets-section__pricing">
                  <div className="tickets-section__price-col">
                    <p className="tickets-section__price">{plan.adult}</p>
                    <p className="tickets-section__price-label">Adult</p>
                  </div>
                  <div className="tickets-section__price-divider" aria-hidden />
                  <div className="tickets-section__price-col">
                    <p className="tickets-section__price">{plan.child}</p>
                    {plan.childLabel && (
                      <p className="tickets-section__price-label">{plan.childLabel}</p>
                    )}
                  </div>
                </div>
              )}

              <ul className="tickets-section__features">
                {plan.features.map((feature) => (
                  <li key={feature} className="tickets-section__feature">
                    <CircleCheck
                      className="tickets-section__check"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`tickets-section__cta${plan.featured ? ' tickets-section__cta--featured' : ''}`}
              >
                Book {plan.name}
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
