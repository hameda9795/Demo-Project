import type { Metadata } from "next"
import { Inter, Rajdhani } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import FloatingCTA from "@/components/FloatingCTA"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const rajdhani = Rajdhani({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
})

export const metadata: Metadata = {
  robots: "noindex",
  title: "Stroom & Veiligheid Elektro | Professionele Elektricien Eindhoven",
  description: "24/7 spoedhulp elektricien in Eindhoven en Rotterdam. Specialist in laadpalen, smart home, meterkasten en zonnepanelen aansluiten.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
      <body className={`${inter.variable} ${rajdhani.variable} font-body bg-circuit-dark text-white`}>
        <p id="demo-notice" className="relative z-10 py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-red-700 text-white">
          Dit is een demowebsite van TechSolutionsUtrecht. Stroom & Veiligheid Elektro is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
        </p>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  )
}
