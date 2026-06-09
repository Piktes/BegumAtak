'use client'

import { useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { PortfolioItem } from '@/lib/content'
import { strings } from '@/lib/strings'

interface LightboxProps {
  items: PortfolioItem[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Lightbox({ items, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  const item = items[currentIndex]
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < items.length - 1

  // Keyboard navigation
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    },
    [onClose, onPrev, onNext, hasPrev, hasNext],
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    // Lock body scroll
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  if (!item) return null

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-4"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label={strings.aria.lightbox}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label={strings.aria.closeDialog}
          className="absolute top-5 right-5 z-10 w-10 h-10 flex items-center justify-center
            text-cream-300 hover:text-gold-300 transition-colors duration-200"
        >
          <X className="w-6 h-6" strokeWidth={1} />
        </button>

        {/* Prev */}
        {hasPrev && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            aria-label={strings.aria.prevItem}
            className="absolute left-4 md:left-8 z-10 w-10 h-10 flex items-center justify-center
              text-cream-300 hover:text-gold-300 transition-colors duration-200"
          >
            <ChevronLeft className="w-7 h-7" strokeWidth={1} />
          </button>
        )}

        {/* Next */}
        {hasNext && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext() }}
            aria-label={strings.aria.nextItem}
            className="absolute right-4 md:right-8 z-10 w-10 h-10 flex items-center justify-center
              text-cream-300 hover:text-gold-300 transition-colors duration-200"
          >
            <ChevronRight className="w-7 h-7" strokeWidth={1} />
          </button>
        )}

        {/* Media content */}
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl w-full max-h-[85vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {item.type === 'video' && item.videoEmbedUrl ? (
            <div className="relative w-full aspect-video bg-charcoal-50">
              <iframe
                src={item.videoEmbedUrl}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          ) : (
            <div className="relative w-full max-h-[70vh]">
              <Image
                src={item.media}
                alt={`${item.title} — ${item.role}`}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[70vh] object-contain"
                priority
              />
            </div>
          )}

          {/* Caption */}
          <div className="mt-4 px-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg text-cream-100">{item.title}</h3>
                <p className="text-xs text-gold-300 font-sans tracking-wider mt-0.5">
                  {item.role} · {item.year}
                </p>
              </div>
              <span className="text-xs text-cream-400 font-sans whitespace-nowrap">
                {currentIndex + 1} / {items.length}
              </span>
            </div>
            {item.caption && (
              <p className="text-sm text-cream-300 mt-2 leading-relaxed">{item.caption}</p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
