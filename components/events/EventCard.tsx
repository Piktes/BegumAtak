import { ExternalLink, MapPin, Calendar } from 'lucide-react'
import Link from 'next/link'
import type { Event } from '@/lib/content'
import { strings } from '@/lib/strings'

interface EventCardProps {
  event: Event
  isPast?: boolean
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  })
}

function formatTime(dateStr: string): string {
  const time = new Date(dateStr).toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return time === '00:00' ? '' : time
}

function formatDay(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { day: '2-digit' })
}

function formatMonth(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { month: 'short' })
}

function formatYear(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { year: 'numeric' })
}

export default function EventCard({ event, isPast = false }: EventCardProps) {
  const time = formatTime(event.date)

  return (
    <article
      className={`
        flex gap-6 p-6 md:p-8 border transition-colors duration-300
        ${isPast
          ? 'border-cream-300 dark:border-charcoal-100 opacity-60 hover:opacity-80'
          : 'border-cream-300 dark:border-charcoal-100 hover:border-gold-300 dark:hover:border-gold-300'
        }
      `}
    >
      {/* Date column */}
      <div className="flex-shrink-0 text-center w-16 pt-1">
        <span className="block font-serif text-4xl font-bold text-charcoal dark:text-cream-100 leading-none">
          {formatDay(event.date)}
        </span>
        <span className="block text-[10px] tracking-widest uppercase text-gold-300 font-sans mt-1">
          {formatMonth(event.date)}
        </span>
        <span className="block text-[10px] text-charcoal-300 dark:text-cream-400 font-sans mt-0.5">
          {formatYear(event.date)}
        </span>
      </div>

      {/* Vertical separator */}
      <div className={`w-px flex-shrink-0 transition-colors duration-300
        ${isPast ? 'bg-cream-300 dark:bg-charcoal-100' : 'bg-gold-300/40'}`} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-charcoal dark:text-cream-100">
            {event.title}
          </h3>
          {isPast && (
            <span className="text-[10px] tracking-widest uppercase bg-charcoal-100 dark:bg-charcoal-50
              text-cream-300 font-sans px-2 py-1 flex-shrink-0">
              Geçmiş
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-gold-300" strokeWidth={1.5} />
            <span className="text-xs text-charcoal-300 dark:text-cream-300 font-sans">
              {formatDate(event.date)}
              {time && ` · ${time}`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-gold-300" strokeWidth={1.5} />
            <span className="text-xs text-charcoal-300 dark:text-cream-300 font-sans">
              {event.location}
            </span>
          </div>
        </div>

        <p className="text-sm text-charcoal-300 dark:text-cream-300 leading-relaxed">
          {event.description}
        </p>

        {event.link && !isPast && (
          <Link
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-4 text-xs tracking-widest uppercase
              text-gold-300 hover:text-gold-400 transition-colors duration-200"
          >
            {strings.events.ticketLink}
            <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
          </Link>
        )}
      </div>
    </article>
  )
}
