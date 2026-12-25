'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { User, Lock, Eye, EyeOff } from 'lucide-react'

export default function PortalLoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const openDemo = () => {
    localStorage.setItem('portal-auth', 'true')
    router.push('/portal/')
  }

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="font-heading font-bold text-2xl text-navy mb-2">
              Klantportaal
            </h1>
            <p className="text-concrete">
              Log in om uw projecten te bekijken
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <p id="demo-form-login" className="mb-4 text-sm font-medium">
              Dit formulier is een voorbeeld en verstuurt niets.
            </p>
            <fieldset disabled aria-describedby="demo-form-login" className="min-w-0 space-y-6 opacity-60">
            <div>
              <label className="block text-navy text-sm font-medium mb-2">E-mail</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-concrete" size={18} />
                <input
                  type="email"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pl-12 text-navy focus:ring-2 focus:ring-safety focus:border-transparent"
                  placeholder="uw@email.nl"
                />
              </div>
            </div>

            <div>
              <label className="block text-navy text-sm font-medium mb-2">Wachtwoord</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-concrete" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 pl-12 pr-12 text-navy focus:ring-2 focus:ring-safety focus:border-transparent"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-concrete"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-safety text-white font-heading font-bold py-4 rounded-xl hover:bg-safety-dark transition-colors disabled:opacity-50"
            >
              Inloggen
            </button>
            </fieldset>
          </form>
          <button
            type="button"
            onClick={openDemo}
            className="w-full mt-4 py-3 rounded-lg border-2 border-current font-semibold hover:opacity-80 transition-opacity"
          >
            Demo bekijken
          </button>

          <div className="mt-6 text-center">
            <a href="/" className="text-concrete hover:text-navy text-sm">
              ← Terug naar website
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
