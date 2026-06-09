import Link from 'next/link'
import { Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react'
import { siteConfig } from '@/lib/content'
import { strings } from '@/lib/strings'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal dark:bg-charcoal-50 text-cream-200">
      <div className="section-container">
        {/* Top row */}
        <div className="py-14 md:py-20 flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
          {/* Brand */}
          <div>
            <p className="font-serif text-xl text-cream-100 mb-2">{siteConfig.name}</p>
            <p className="text-xs tracking-widest uppercase text-gold-300">{strings.hero.actress}</p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-center">
            {[
              { label: strings.nav.home, href: '/' },
              { label: strings.nav.portfolio, href: '/portfolio' },
              { label: strings.nav.events, href: '/etkinlikler' },
              { label: strings.nav.contact, href: '/#iletisim' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs tracking-[0.2em] uppercase text-cream-300 hover:text-gold-300
                  transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-5" aria-label={strings.aria.socialLinks}>
            {siteConfig.social.instagram && (
              <Link href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"
                aria-label="Instagram" className="text-cream-400 hover:text-gold-300 transition-colors duration-200">
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            )}
            {siteConfig.social.twitter && (
              <Link href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer"
                aria-label="X / Twitter" className="text-cream-400 hover:text-gold-300 transition-colors duration-200">
                <Twitter className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            )}
            {siteConfig.social.youtube && (
              <Link href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer"
                aria-label="YouTube" className="text-cream-400 hover:text-gold-300 transition-colors duration-200">
                <Youtube className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            )}
            {siteConfig.social.imdb && (
              <Link href={siteConfig.social.imdb} target="_blank" rel="noopener noreferrer"
                aria-label="IMDb"
                className="text-xs font-bold tracking-wider text-cream-400 hover:text-gold-300 transition-colors duration-200"
              >
                IMDb
              </Link>
            )}
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-charcoal-100 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream-400 tracking-wide">
            &copy; {year} {siteConfig.name}. {strings.footer.rights}
          </p>
          <Link
            href="#hero"
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-cream-400
              hover:text-gold-300 transition-colors duration-200 group"
            aria-label={strings.footer.backToTop}
          >
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform duration-200" />
            {strings.footer.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  )
}
