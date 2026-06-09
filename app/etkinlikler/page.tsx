import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import EventsList from '@/components/events/EventsList'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { strings } from '@/lib/strings'
import { siteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: strings.events.title,
  description: `${siteConfig.name} etkinlikleri — ${strings.events.subtitle}`,
}

export default function EventsPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Page header */}
        <div className="section-padding pb-10 bg-cream-200/50 dark:bg-charcoal-50">
          <div className="section-container text-center">
            <AnimatedSection>
              <p className="section-label mb-4">{siteConfig.name}</p>
              <h1 className="font-serif text-4xl md:text-6xl font-semibold text-charcoal dark:text-cream-100">
                {strings.events.title}
              </h1>
              <div className="divider" />
              <p className="text-charcoal-300 dark:text-cream-300 text-sm tracking-wide mt-4">
                {strings.events.subtitle}
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* Events list */}
        <section className="section-padding pt-16 bg-cream-100 dark:bg-charcoal">
          <div className="section-container max-w-4xl">
            <EventsList />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
