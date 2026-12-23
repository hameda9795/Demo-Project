import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { DemoWatermark } from "@/components/DemoBadge";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
});

export const metadata: Metadata = {
  robots: "noindex",
  title: "Groen & Tuin Architectuur | Hovenier Amsterdam & Haarlem",
  description: "Professionele tuinontwerp, aanleg en onderhoud in de Amsterdam/Haarlem regio. Creëer uw droomtuin met onze expertise.",
  keywords: "hovenier, tuinarchitectuur, tuinontwerp, tuinaanleg, Amsterdam, Haarlem, tuinonderhoud",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
      <body className={`${inter.variable} ${dmSerif.variable} font-sans antialiased`}>
        <Navigation />
        <main className="pt-20">
          <div className="pt-11 lg:pt-0">
            <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-forest-900 text-white">
              Dit is een demowebsite van TechSolutionsUtrecht. Groen & Tuin Architectuur is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
            </p>
          </div>
          {children}
        </main>
        <Footer />
        <FloatingCTA />
        <DemoWatermark />
      </body>
    </html>
  );
}
