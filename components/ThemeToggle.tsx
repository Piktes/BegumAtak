'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { strings } from '@/lib/strings'

export default function ThemeToggle() {
  // resolvedTheme handles the "system" case — theme can be "system" even when dark mode is active
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <div className="w-8 h-8" />
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? strings.theme.toggleLight : strings.theme.toggleDark}
      className="
        w-8 h-8 flex items-center justify-center
        text-charcoal dark:text-cream-200
        hover:text-gold-300 dark:hover:text-gold-300
        transition-colors duration-200
      "
    >
      {isDark ? <Sun className="w-4 h-4" strokeWidth={1.5} /> : <Moon className="w-4 h-4" strokeWidth={1.5} />}
    </button>
  )
}
