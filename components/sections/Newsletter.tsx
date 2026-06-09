'use client'

import { useState, FormEvent } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { strings } from '@/lib/strings'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('loading')

    // TODO: Phase 2 — connect to POST /api/subscribe
    // const res = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) })
    // if (!res.ok) { setStatus('error'); return }
    await new Promise((r) => setTimeout(r, 900))
    setStatus('success')
    setEmail('')
  }

  return (
    <section
      id="bulten"
      className="section-padding bg-gradient-to-b from-charcoal-50 via-charcoal to-charcoal-50"
    >
      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <p className="section-label text-gold-300 mb-4">{strings.newsletter.title}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-cream-100 mb-4">
              {strings.newsletter.title}
            </h2>
            <div className="w-px h-10 bg-gradient-to-b from-gold-300/60 to-transparent mx-auto mb-6" />
            <p className="text-cream-300 text-sm leading-relaxed mb-10">
              {strings.newsletter.subtitle}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            {status === 'success' ? (
              <div className="flex items-center justify-center gap-3 text-gold-300 py-4">
                <CheckCircle className="w-5 h-5" strokeWidth={1.5} />
                <p className="font-sans text-sm">{strings.newsletter.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={strings.newsletter.placeholder}
                  required
                  aria-label={strings.newsletter.placeholder}
                  className="
                    flex-1 bg-transparent border-b border-charcoal-200 text-cream-100
                    placeholder-charcoal-300 focus:outline-none focus:border-gold-300
                    pb-3 text-sm font-sans transition-colors duration-200
                  "
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="
                    flex items-center justify-center gap-2
                    px-8 py-3 border border-gold-300 text-gold-300 text-xs
                    tracking-widest uppercase font-sans
                    hover:bg-gold-300 hover:text-charcoal
                    disabled:opacity-50 disabled:cursor-not-allowed
                    transition-all duration-300 whitespace-nowrap
                  "
                >
                  {status === 'loading' ? (
                    <span className="animate-pulse">...</span>
                  ) : (
                    <>
                      {strings.newsletter.subscribe}
                      <Send className="w-3 h-3" strokeWidth={1.5} />
                    </>
                  )}
                </button>
              </form>
            )}

            {status === 'error' && (
              <p className="text-red-400 text-xs mt-3 text-center">{strings.newsletter.error}</p>
            )}

            <p className="text-charcoal-300 text-xs mt-5 font-sans">{strings.newsletter.privacy}</p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
