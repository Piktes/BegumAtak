'use client'

import { motion } from 'framer-motion'
import type { PortfolioCategory } from '@/lib/content'
import { strings } from '@/lib/strings'

type Filter = 'all' | PortfolioCategory

interface FilterTabsProps {
  active: Filter
  onChange: (filter: Filter) => void
  counts: Record<Filter, number>
}

const tabs: { value: Filter; label: string }[] = [
  { value: 'all', label: strings.portfolio.filterAll },
  { value: 'sinema', label: strings.portfolio.filterSinema },
  { value: 'dizi', label: strings.portfolio.filterDizi },
  { value: 'tiyatro', label: strings.portfolio.filterTiyatro },
  { value: 'editorial', label: strings.portfolio.filterEditorial },
]

export default function FilterTabs({ active, onChange, counts }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center mb-12" role="tablist" aria-label="Portfolyo filtresi">
      {tabs.map((tab) => {
        const isActive = tab.value === active
        const count = counts[tab.value] ?? 0
        if (count === 0 && tab.value !== 'all') return null

        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.value)}
            className={`
              relative px-5 py-2 text-xs tracking-[0.2em] uppercase font-sans
              transition-colors duration-200
              ${isActive
                ? 'text-charcoal dark:text-cream-100'
                : 'text-charcoal-300 dark:text-cream-400 hover:text-charcoal dark:hover:text-cream-200'
              }
            `}
          >
            {tab.label}
            {isActive && (
              <motion.span
                layoutId="filter-underline"
                className="absolute bottom-0 left-0 right-0 h-px bg-gold-300"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
