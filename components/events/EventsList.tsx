'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import EventCard from './EventCard'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { events } from '@/lib/content'
import { strings } from '@/lib/strings'

type Tab = 'upcoming' | 'past'

const now = new Date()

const upcomingEvents = events
  .filter((e) => new Date(e.date) >= now)
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

const pastEvents = events
  .filter((e) => new Date(e.date) < now)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

export default function EventsList() {
  const [activeTab, setActiveTab] = useState<Tab>('upcoming')

  const displayed = activeTab === 'upcoming' ? upcomingEvents : pastEvents
  const isEmpty = displayed.length === 0
  const emptyMessage = activeTab === 'upcoming' ? strings.events.noUpcoming : strings.events.noPast

  return (
    <>
      {/* Tabs */}
      <div className="flex gap-8 mb-12 border-b border-cream-300 dark:border-charcoal-100">
        {((['upcoming', 'past'] as Tab[])).map((tab) => {
          const label = tab === 'upcoming' ? strings.events.tabUpcoming : strings.events.tabPast
          const count = tab === 'upcoming' ? upcomingEvents.length : pastEvents.length

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              role="tab"
              aria-selected={activeTab === tab}
              className={`
                relative pb-4 text-xs tracking-[0.2em] uppercase font-sans
                transition-colors duration-200
                ${activeTab === tab
                  ? 'text-charcoal dark:text-cream-100'
                  : 'text-charcoal-300 dark:text-cream-400 hover:text-charcoal dark:hover:text-cream-200'
                }
              `}
            >
              {label}
              {count > 0 && (
                <span className={`ml-1.5 text-[10px] ${activeTab === tab ? 'text-gold-300' : 'text-charcoal-300 dark:text-cream-400'}`}>
                  ({count})
                </span>
              )}
              {activeTab === tab && (
                <motion.span
                  layoutId="events-tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold-300"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Event list */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {isEmpty ? (
            <div className="py-16 text-center">
              <p className="text-charcoal-300 dark:text-cream-300 text-sm">{emptyMessage}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {displayed.map((event, i) => (
                <AnimatedSection key={event.id} delay={i * 0.07}>
                  <EventCard event={event} isPast={activeTab === 'past'} />
                </AnimatedSection>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
