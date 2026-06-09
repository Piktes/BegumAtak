import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { portfolioItems } from '@/lib/content'
import { strings } from '@/lib/strings'

const featured = portfolioItems.filter((item) => item.featured).slice(0, 4)

export default function SelectedWork() {
  return (
    <section
      id="calismallar"
      className="section-padding bg-gradient-to-b from-cream-100 via-cream-200 to-cream-100
        dark:from-charcoal dark:via-charcoal-50 dark:to-charcoal"
    >
      <div className="section-container">
        <AnimatedSection className="text-center mb-14">
          <p className="section-label mb-4">{strings.selectedWork.subtitle}</p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-charcoal dark:text-cream-100">
            {strings.selectedWork.title}
          </h2>
          <div className="divider" />
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {featured.map((item, i) => (
            <AnimatedSection key={item.id} delay={i * 0.08}>
              <div className="group relative overflow-hidden bg-cream-300 dark:bg-charcoal-100
                shadow-sm hover:shadow-md transition-shadow duration-300">
                {/* Thumbnail */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                  <Image
                    src={item.thumbnail}
                    alt={`${item.title} — ${item.role}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/0 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500
                    flex items-center justify-center">
                    {item.type === 'video' && (
                      <Play className="w-10 h-10 text-white fill-white" />
                    )}
                  </div>
                </div>

                {/* Caption */}
                <div className="p-4">
                  <span className="text-[10px] tracking-widest uppercase text-gold-300 font-sans">
                    {strings.selectedWork.categories[item.category]}
                    {' · '}
                    {item.year}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-charcoal dark:text-cream-100 mt-1 mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal-300 dark:text-cream-300 font-sans">
                    {strings.portfolio.role}: {item.role}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.3} className="text-center">
          <Link href="/portfolio" className="btn-primary">
            {strings.selectedWork.viewAll}
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
