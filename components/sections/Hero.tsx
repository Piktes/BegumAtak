'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Twitter, Youtube, ChevronDown } from 'lucide-react'
import { siteConfig } from '@/lib/content'
import { strings } from '@/lib/strings'

export default function Hero() {
  const { name, tagline, heroMedia, social } = siteConfig

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      {heroMedia.type === 'video' ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroMedia.poster}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroMedia.src} type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0">
          <Image
            src={heroMedia.src}
            alt={heroMedia.alt ?? name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      )}

      {/*
        Theme-aware overlay:
        Light mode → warmer, less dense veil — image breathes through more
        Dark mode  → deep charcoal/black veil — moody, cinematic
      */}
      <div className="
        absolute inset-0
        bg-gradient-to-b
        from-amber-950/30 via-stone-900/20 to-neutral-900/70
        dark:from-black/65 dark:via-black/45 dark:to-black/88
        transition-colors duration-700
      " />

      {/* Side vignette — stronger in dark mode */}
      <div className="
        absolute inset-0
        bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.25)_100%)]
        dark:bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]
        transition-colors duration-700
      " />

      {/* Bottom fade → blends seamlessly into the dark Showreel section below */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-charcoal to-transparent z-[5]" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold-300 text-xs md:text-sm tracking-[0.4em] uppercase font-sans mb-6"
        >
          {strings.hero.actress}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight
            leading-none text-shadow mb-6"
        >
          {name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="font-sans text-base md:text-lg text-white/70 tracking-wider mb-12 italic"
        >
          {tagline}
        </motion.p>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          aria-label={strings.aria.socialLinks}
          className="flex items-center justify-center gap-7"
        >
          {social.instagram && (
            <Link href={social.instagram} target="_blank" rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/60 hover:text-gold-300 transition-colors duration-200">
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          )}
          {social.twitter && (
            <Link href={social.twitter} target="_blank" rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="text-white/60 hover:text-gold-300 transition-colors duration-200">
              <Twitter className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          )}
          {social.youtube && (
            <Link href={social.youtube} target="_blank" rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-white/60 hover:text-gold-300 transition-colors duration-200">
              <Youtube className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          )}
          {social.imdb && (
            <Link href={social.imdb} target="_blank" rel="noopener noreferrer"
              aria-label="IMDb"
              className="text-xs font-bold tracking-wider text-white/60 hover:text-gold-300 transition-colors duration-200">
              IMDb
            </Link>
          )}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-white/40 text-[10px] tracking-[0.35em] uppercase font-sans">
          {strings.hero.scrollDown}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-white/40" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  )
}
