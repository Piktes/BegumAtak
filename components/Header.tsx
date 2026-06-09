'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { strings } from '@/lib/strings'
import { siteConfig } from '@/lib/content'

const navLinks = [
  { label: strings.nav.home, href: '/' },
  { label: strings.nav.portfolio, href: '/portfolio' },
  { label: strings.nav.events, href: '/etkinlikler' },
  { label: strings.nav.contact, href: '/#iletisim' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    handler() // run on mount
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  const isTransparent = isHome && !scrolled && !menuOpen

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500 ease-in-out
        ${isTransparent
          // On hero: fully transparent — text is always white over the image
          ? 'bg-transparent border-b border-transparent'
          // Scrolled / non-home: distinct light vs dark backgrounds
          : `bg-gradient-to-b from-cream-100 to-cream-100/95 border-b border-cream-300/60
             dark:from-charcoal dark:to-charcoal/95 dark:border-gold-300/10
             backdrop-blur-sm shadow-sm dark:shadow-gold-300/5`
        }
      `}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo / Name */}
          <Link
            href="/"
            className={`
              font-serif text-lg md:text-xl font-semibold tracking-wide
              transition-colors duration-300
              ${isTransparent
                ? 'text-white'
                : 'text-charcoal dark:text-cream-100'
              }
              hover:text-gold-300 dark:hover:text-gold-300
            `}
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Nav */}
          <nav aria-label={strings.aria.mainNav} className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  text-xs tracking-[0.2em] uppercase font-sans link-underline
                  transition-colors duration-200
                  ${isTransparent
                    ? 'text-white/75 hover:text-white'
                    : 'text-charcoal-300 dark:text-cream-300 hover:text-charcoal dark:hover:text-cream-100'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Theme toggle — override icon color when transparent */}
            <div className={isTransparent
              ? '[&_button]:text-white/75 [&_button:hover]:text-gold-300'
              : '[&_button]:text-charcoal dark:[&_button]:text-cream-200'
            }>
              <ThemeToggle />
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? strings.nav.closeMenu : strings.nav.openMenu}
              aria-expanded={menuOpen}
              className={`
                md:hidden w-8 h-8 flex items-center justify-center
                transition-colors duration-200
                ${isTransparent
                  ? 'text-white/75 hover:text-gold-300'
                  : 'text-charcoal dark:text-cream-100 hover:text-gold-300 dark:hover:text-gold-300'
                }
              `}
            >
              {menuOpen
                ? <X className="w-5 h-5" strokeWidth={1.5} />
                : <Menu className="w-5 h-5" strokeWidth={1.5} />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu — full-screen glass overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden fixed inset-0 top-16 z-[-1]
                bg-black/40 dark:bg-black/60 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Panel */}
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
              className="md:hidden overflow-hidden
                bg-white/70 dark:bg-charcoal/70
                backdrop-blur-xl
                border-t border-white/30 dark:border-gold-300/10
                shadow-lg shadow-black/10 dark:shadow-black/40"
            >
              <nav className="section-container py-7 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center justify-between
                        py-3 border-b border-black/5 dark:border-white/5
                        text-sm tracking-[0.2em] uppercase font-sans
                        text-charcoal/80 dark:text-cream-200/80
                        hover:text-gold-300 dark:hover:text-gold-300
                        transition-colors duration-200 group"
                    >
                      {link.label}
                      <span className="w-0 group-hover:w-4 h-px bg-gold-300 transition-all duration-300" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
