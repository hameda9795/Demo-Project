import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FloatingCTA, FloatingCTAMobile } from '@/components/FloatingCTA'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  robots: "noindex",
  title: 'Kleur & Verf Meesters | Professioneel Schilderwerk Den Haag & Rotterdam',
  description: 'Professioneel schilderwerk in Den Haag, Rotterdam en omgeving. Binnen- en buitenschilderwerk, streeploze kwaliteit met 5 jaar garantie. Gratis offerte!',
  keywords: 'schilder, schilderwerk, den haag, rotterdam, binnenschilderwerk, buitenschilderwerk, verf',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-inter antialiased bg-white">
        <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-gray-900 text-white">
          Dit is een demowebsite van TechSolutionsUtrecht. Kleur & Verf Meesters is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
        </p>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingCTA />
        <FloatingCTAMobile />
      </body>
    </html>
  )
}
