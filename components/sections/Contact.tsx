'use client'

import { useState, FormEvent } from 'react'
import { Instagram, Twitter, Youtube, CheckCircle, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { siteConfig } from '@/lib/content'
import { strings } from '@/lib/strings'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')

    // TODO: Phase 2 — connect to a contact form API (Resend, Nodemailer, etc.)
    // const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
    // if (!res.ok) { setStatus('error'); return }
    await new Promise((r) => setTimeout(r, 1000))
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="iletisim"
      className="section-padding bg-gradient-to-b from-cream-200 via-cream-100 to-cream-200
        dark:from-charcoal-50 dark:via-charcoal dark:to-charcoal"
    >
      <div className="section-container">
        <AnimatedSection className="text-center mb-16">
          <p className="section-label mb-4">{strings.contact.subtitle}</p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-charcoal dark:text-cream-100">
            {strings.contact.title}
          </h2>
          <div className="divider" />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Left — Agent + Social */}
          <AnimatedSection direction="right">
            <div className="mb-10">
              <h3 className="text-xs tracking-[0.25em] uppercase font-sans text-gold-300 mb-5">
                {strings.contact.agent}
              </h3>
              <p className="font-serif text-xl text-charcoal dark:text-cream-100 mb-1">
                {siteConfig.agent.name}
              </p>
              <p className="text-sm text-charcoal-300 dark:text-cream-300 mb-4">
                {siteConfig.agent.company}
              </p>
              <div className="space-y-2">
                <a href={`mailto:${siteConfig.agent.email}`}
                  className="flex items-center gap-2 text-sm text-charcoal-300 dark:text-cream-300
                    hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                  <Mail className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                  {siteConfig.agent.email}
                </a>
                <a href={`tel:${siteConfig.agent.phone}`}
                  className="flex items-center gap-2 text-sm text-charcoal-300 dark:text-cream-300
                    hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                  <Phone className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                  {siteConfig.agent.phone}
                </a>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xs tracking-[0.25em] uppercase font-sans text-gold-300 mb-5">
                {strings.contact.directContact}
              </h3>
              <a href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 text-sm text-charcoal-300 dark:text-cream-300
                  hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                <Mail className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                {siteConfig.contact.email}
              </a>
            </div>

            <div>
              <h3 className="text-xs tracking-[0.25em] uppercase font-sans text-gold-300 mb-5">
                {strings.contact.socialFollow}
              </h3>
              <div className="flex items-center gap-5" aria-label={strings.aria.socialLinks}>
                {siteConfig.social.instagram && (
                  <Link href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-charcoal-200 dark:text-cream-300 hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                    <Instagram className="w-5 h-5" strokeWidth={1.5} />
                  </Link>
                )}
                {siteConfig.social.twitter && (
                  <Link href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer"
                    aria-label="X / Twitter"
                    className="text-charcoal-200 dark:text-cream-300 hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                    <Twitter className="w-5 h-5" strokeWidth={1.5} />
                  </Link>
                )}
                {siteConfig.social.youtube && (
                  <Link href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="text-charcoal-200 dark:text-cream-300 hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                    <Youtube className="w-5 h-5" strokeWidth={1.5} />
                  </Link>
                )}
                {siteConfig.social.imdb && (
                  <Link href={siteConfig.social.imdb} target="_blank" rel="noopener noreferrer"
                    aria-label="IMDb"
                    className="text-xs font-bold tracking-wider text-charcoal-200 dark:text-cream-300
                      hover:text-gold-300 dark:hover:text-gold-300 transition-colors duration-200">
                    IMDb
                  </Link>
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Right — Contact form */}
          <AnimatedSection direction="left" delay={0.15}>
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                <CheckCircle className="w-10 h-10 text-gold-300" strokeWidth={1.5} />
                <p className="font-sans text-sm text-charcoal dark:text-cream-100">
                  {strings.contact.successMessage}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={strings.contact.namePlaceholder}
                  required
                  className="input-elegant"
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={strings.contact.emailPlaceholder}
                  required
                  className="input-elegant"
                />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={strings.contact.messagePlaceholder}
                  required
                  rows={5}
                  className="input-elegant resize-none"
                />

                {status === 'error' && (
                  <p className="text-red-400 text-xs">{strings.contact.errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                >
                  {status === 'loading' ? strings.contact.sending : strings.contact.send}
                </button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
