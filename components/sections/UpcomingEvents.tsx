import Link from 'next/link'
import { ArrowRight, MapPin, ExternalLink } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { events } from '@/lib/content'
import { strings } from '@/lib/strings'

function formatDay(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { day: '2-digit' })
}

function formatMonth(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { month: 'short' }).toUpperCase()
}

const now = new Date()
const upcoming = events
  .filter((e) => new Date(e.date) >= now)
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  .slice(0, 3)

export default function UpcomingEvents() {
  return (
    <section
      id="etkinlikler"
      className="section-padding bg-gradient-to-b from-cream-100 to-cream-200
        dark:from-charcoal dark:to-charcoal-50"
    >
      <div className="section-container">
        <AnimatedSection className="text-center mb-14">
          <p className="section-label mb-4">{strings.upcomingEvents.subtitle}</p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-charcoal dark:text-cream-100">
            {strings.upcomingEvents.title}
          </h2>
          <div className="divider" />
        </AnimatedSection>

        {upcoming.length === 0 ? (
          <AnimatedSection className="text-center py-12">
            <p className="text-charcoal-300 dark:text-cream-300 text-sm">{strings.upcomingEvents.noEvents}</p>
          </AnimatedSection>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4 mb-14">
            {upcoming.map((event, i) => (
              <AnimatedSection key={event.id} delay={i * 0.1}>
                <div className="flex gap-6 p-6 border border-cream-300 dark:border-charcoal-100
                  bg-cream-50/50 dark:bg-charcoal/50
                  hover:border-gold-300 dark:hover:border-gold-300
                  hover:bg-cream-100 dark:hover:bg-charcoal-50
                  transition-all duration-300 group">
                  {/* Date badge */}
                  <div className="flex-shrink-0 text-center w-14">
                    <span className="block font-serif text-3xl font-bold text-charcoal dark:text-cream-100 leading-none">
                      {formatDay(event.date)}
                    </span>
                    <span className="block text-[10px] tracking-widest uppercase text-gold-300 font-sans mt-1">
                      {formatMonth(event.date)}
                    </span>
                  </div>

                  {/* Separator */}
                  <div className="w-px bg-gradient-to-b from-transparent via-gold-300/40 to-transparent
                    group-hover:via-gold-300/70 transition-colors duration-300 flex-shrink-0" />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-charcoal dark:text-cream-100 mb-1">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <MapPin className="w-3 h-3 text-gold-300 flex-shrink-0" strokeWidth={1.5} />
                      <span className="text-xs text-charcoal-300 dark:text-cream-300 font-sans truncate">
                        {event.location}
                      </span>
                    </div>
                    <p className="text-sm text-charcoal-300 dark:text-cream-300 leading-relaxed line-clamp-2">
                      {event.description}
                    </p>
                    {event.link && (
                      <Link
                        href={event.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-3 text-xs tracking-widest uppercase
                          text-gold-300 hover:text-gold-400 transition-colors duration-200"
                      >
                        {strings.upcomingEvents.ticketLink}
                        <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                      </Link>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}

        <AnimatedSection delay={0.3} className="text-center">
          <Link href="/etkinlikler" className="btn-primary">
            {strings.upcomingEvents.viewAll}
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
