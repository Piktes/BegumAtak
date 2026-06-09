import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/sections/Hero'
import Showreel from '@/components/sections/Showreel'
import About from '@/components/sections/About'
import SelectedWork from '@/components/sections/SelectedWork'
import UpcomingEvents from '@/components/sections/UpcomingEvents'
import Newsletter from '@/components/sections/Newsletter'
import Contact from '@/components/sections/Contact'
import type { Metadata } from 'next'
import { siteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: siteConfig.name,
  description: `${siteConfig.name} — ${siteConfig.tagline}`,
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Showreel />
        <About />
        <SelectedWork />
        <UpcomingEvents />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
