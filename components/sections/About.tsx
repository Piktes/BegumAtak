'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { bio, bioPortraitUrl, siteConfig } from '@/lib/content'
import { strings } from '@/lib/strings'

export default function About() {
  const [expanded, setExpanded] = useState(false)
  const paragraphs = bio.split('\n\n').filter(Boolean)
  const preview = paragraphs.slice(0, 2)
  const rest = paragraphs.slice(2)

  return (
    <section
      id="hakkinda"
      className="section-padding bg-gradient-to-b from-cream-200 via-cream-100 to-cream-100
        dark:from-charcoal-50 dark:via-charcoal dark:to-charcoal"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Portrait — explicit width/height avoids fill container sizing issues */}
          <AnimatedSection direction="right" className="order-2 lg:order-1">
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Offset decorative border */}
              <div className="absolute -top-4 -left-4 right-4 bottom-4 border border-gold-300/30 pointer-events-none z-0" />

              <div className="relative overflow-hidden z-10">
                <Image
                  src={bioPortraitUrl}
                  alt={siteConfig.name}
                  width={480}
                  height={640}
                  className="w-full h-auto object-cover object-top"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  priority={false}
                />
                {/* Subtle bottom gradient on the portrait for depth */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>
          </AnimatedSection>

          {/* Bio text */}
          <AnimatedSection direction="left" className="order-1 lg:order-2">
            <p className="section-label mb-4">{strings.about.sectionLabel}</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold
              text-charcoal dark:text-cream-100 mb-6 leading-tight">
              {strings.about.title}
            </h2>
            <div className="divider-left" />

            <div className="mt-8 space-y-5">
              {preview.map((para, i) => (
                <p key={i} className="text-charcoal-300 dark:text-cream-300 leading-relaxed text-[0.95rem]">
                  {para}
                </p>
              ))}

              {rest.length > 0 && (
                <>
                  {expanded && (
                    <div className="space-y-5">
                      {rest.map((para, i) => (
                        <p key={i} className="text-charcoal-300 dark:text-cream-300 leading-relaxed text-[0.95rem]">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-xs tracking-[0.2em] uppercase font-sans text-gold-300
                      hover:text-gold-400 transition-colors duration-200 flex items-center gap-2 mt-6"
                  >
                    <span className="w-8 h-px bg-gold-300" />
                    {expanded ? strings.about.readLess : strings.about.readMore}
                  </button>
                </>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
