import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { FloatingCTA } from '@/components/FloatingCTA'

export const metadata: Metadata = {
  robots: "noindex",
  title: 'Perfect Stucwerk | Professionele Stukadoor Amsterdam & Utrecht',
  description: 'Vloeiend perfectionisme in stucwerk. Specialist in gladde wanden, sierpleister en naadloze afwerking. 10 jaar garantie. Vraag nu een gratis offerte aan.',
  keywords: 'stukadoor, stucwerk, sierpleister, spachtelputz, granol, Amsterdam, Utrecht, wandafwerking',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body className="min-h-screen flex flex-col">
        <div className="bg-sand-50 pt-16 md:pt-20">
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-stone-800 text-white">
            Dit is een demowebsite van TechSolutionsUtrecht. Perfect Stucwerk is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
        </div>
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  )
}
