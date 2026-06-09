'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Play } from 'lucide-react'
import FilterTabs from './FilterTabs'
import Lightbox from './Lightbox'
import { portfolioItems, type PortfolioCategory } from '@/lib/content'
import { strings } from '@/lib/strings'

type Filter = 'all' | PortfolioCategory

export default function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredItems = useMemo(
    () => activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter),
    [activeFilter],
  )

  const counts = useMemo(() => {
    const all = portfolioItems.length
    const sinema = portfolioItems.filter((i) => i.category === 'sinema').length
    const dizi = portfolioItems.filter((i) => i.category === 'dizi').length
    const tiyatro = portfolioItems.filter((i) => i.category === 'tiyatro').length
    const editorial = portfolioItems.filter((i) => i.category === 'editorial').length
    return { all, sinema, dizi, tiyatro, editorial } as Record<Filter, number>
  }, [])

  return (
    <>
      <FilterTabs active={activeFilter} onChange={setActiveFilter} counts={counts} />

      {filteredItems.length === 0 ? (
        <p className="text-center py-16 text-charcoal-300 dark:text-cream-300 text-sm">
          {strings.portfolio.noItems}
        </p>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group relative cursor-pointer overflow-hidden bg-cream-200 dark:bg-charcoal-50"
                onClick={() => setLightboxIndex(idx)}
                tabIndex={0}
                role="button"
                aria-label={`${item.title} — ${item.role} (${item.year})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxIndex(idx)
                }}
              >
                {/* Thumbnail */}
                <div className="relative aspect-portrait overflow-hidden">
                  <Image
                    src={item.thumbnail}
                    alt={`${item.title} — ${item.role}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/60
                    transition-colors duration-400 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      flex flex-col items-center gap-2">
                      {item.type === 'video' && (
                        <Play className="w-10 h-10 text-white fill-white" />
                      )}
                    </div>
                  </div>

                  {/* Category badge */}
                  <span className="absolute top-3 left-3 text-[10px] tracking-widest uppercase
                    bg-charcoal/70 text-gold-300 font-sans px-2 py-1">
                    {strings.selectedWork.categories[item.category]}
                  </span>
                </div>

                {/* Card info */}
                <div className="p-4">
                  <p className="text-[10px] tracking-widest uppercase text-gold-300 font-sans mb-1">
                    {item.year}
                  </p>
                  <h3 className="font-serif text-base font-semibold text-charcoal dark:text-cream-100 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal-300 dark:text-cream-300 mt-0.5 font-sans">
                    {strings.portfolio.role}: {item.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => Math.max(0, (i ?? 0) - 1))}
          onNext={() => setLightboxIndex((i) => Math.min(filteredItems.length - 1, (i ?? 0) + 1))}
        />
      )}
    </>
  )
}
