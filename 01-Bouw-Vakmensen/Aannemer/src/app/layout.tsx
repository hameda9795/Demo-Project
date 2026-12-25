import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { DeviceProvider } from '@/hooks/useDeviceToggle'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  robots: "noindex",
  title: 'Bouwbedrijf Van den Berg | Uw Aannemer in Utrecht',
  description: 'Al meer dan 25 jaar uw vertrouwde aannemer in Utrecht. Specialist in renovatie, nieuwbouw, dakwerk en timmerwerk. Vraag nu een offerte aan!',
  keywords: ['aannemer', 'bouwbedrijf', 'Utrecht', 'renovatie', 'nieuwbouw', 'dakwerk', 'timmerwerk'],
  authors: [{ name: 'Bouwbedrijf Van den Berg' }],
  openGraph: {
    title: 'Bouwbedrijf Van den Berg',
    description: 'Uw vertrouwde aannemer in Utrecht en omgeving',
    type: 'website',
    locale: 'nl_NL',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body antialiased bg-offwhite">
        <div className="relative z-10 bg-charcoal [body:has(header.fixed)_&]:pt-16 lg:[body:has(header.fixed)_&]:pl-20 xl:[body:has(header.fixed)_&]:pl-64 [body:has(aside.fixed:not(.hidden))_&]:pl-64">
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed [overflow-wrap:anywhere] text-white">
            Dit is een demowebsite van TechSolutionsUtrecht. Bouwbedrijf Van den Berg is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
        </div>
        <DeviceProvider>
          {children}
        </DeviceProvider>
      </body>
    </html>
  )
}
