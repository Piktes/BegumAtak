import AnimatedSection from '@/components/ui/AnimatedSection'
import { siteConfig } from '@/lib/content'
import { strings } from '@/lib/strings'
import { Play } from 'lucide-react'

export default function Showreel() {
  return (
    <section
      id="gosterireel"
      className="section-padding bg-gradient-to-b from-charcoal via-charcoal-50 to-charcoal"
    >
      <div className="section-container">
        <AnimatedSection className="text-center mb-14">
          <p className="section-label text-gold-300 mb-4">{strings.showreel.subtitle}</p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-cream-100">
            {strings.showreel.title}
          </h2>
          <div className="divider" />
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          {/* Elegant frame with corner accents */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t border-l border-gold-300/60 z-10" />
            <div className="absolute -top-3 -right-3 w-10 h-10 border-t border-r border-gold-300/60 z-10" />
            <div className="absolute -bottom-3 -left-3 w-10 h-10 border-b border-l border-gold-300/60 z-10" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b border-r border-gold-300/60 z-10" />

            <div className="relative aspect-video bg-charcoal-50 overflow-hidden">
              <iframe
                src={siteConfig.showreelUrl}
                title={strings.showreel.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="text-center mt-10">
          <p className="text-cream-300 text-xs tracking-widest uppercase font-sans flex items-center justify-center gap-2">
            <Play className="w-3 h-3 fill-gold-300 text-gold-300" />
            {strings.showreel.watchReel}
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
