'use client'

import { Phone } from 'lucide-react'

/**
 * Mobile Emergency Button
 * Sticky circular button with pulsing ring animation
 * Only visible on mobile devices
 */
export function MobileEmergencyButton() {
  return (
    <div className="lg:hidden fixed bottom-6 right-6 z-40 pointer-events-none flex items-center gap-2 bg-white text-deep-navy rounded-full px-4 py-3 text-sm font-semibold shadow-xl">
      <Phone className="w-5 h-5 text-emergency-orange" />
      Hier komt jouw telefoonnummer
    </div>
  )
}
