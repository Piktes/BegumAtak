import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { siteConfig } from '@/lib/content'

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-playfair',
  display: 'swap',
  // latin-ext subset covers Turkish characters: ş, ğ, İ, ı, ç, ö, ü
})

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.tagline,
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: siteConfig.name,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`
          ${playfair.variable} ${inter.variable}
          font-sans antialiased
          bg-cream-100 text-charcoal
          dark:bg-charcoal dark:text-cream-100
          transition-colors duration-300
        `}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
