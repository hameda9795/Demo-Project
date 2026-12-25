/**
 * Customer Portal Login Page
 * Dakwerken Van der Berg
 * 
 * @description Customer login for the "Mijn Dak" portal
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, User, Eye, EyeOff, Home } from "lucide-react";

export default function CustomerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const openDemo = () => router.push("/mijn-dak/dashboard/");

  return (
    <div className="min-h-screen bg-cloud-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-safety-orange rounded-2xl mb-4 shadow-xl">
            <Home className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-storm-gray mb-2">
            Mijn Dak
          </h1>
          <p className="text-storm-gray/60">Klantenportaal Dakwerken Van der Berg</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="font-heading text-2xl font-bold text-storm-gray mb-6 text-center">
            Inloggen
          </h2>

          <form onSubmit={(e) => e.preventDefault()}>
            <p id="demo-form-login" className="mb-4 text-sm font-medium">
              Dit formulier is een voorbeeld en verstuurt niets.
            </p>
            <fieldset disabled aria-describedby="demo-form-login" className="min-w-0 space-y-5 opacity-60">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-storm-gray mb-2">
                E-mailadres
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-storm-gray/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-storm-gray/10 rounded-xl focus:border-safety-orange focus:outline-none transition-colors"
                  placeholder="uw@email.nl"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-storm-gray mb-2">
                Wachtwoord
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-storm-gray/40" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 border-2 border-storm-gray/10 rounded-xl focus:border-safety-orange focus:outline-none transition-colors"
                  placeholder="Wachtwoord"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-storm-gray/40 hover:text-storm-gray transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 bg-safety-orange text-white font-heading font-bold rounded-xl hover:bg-safety-orange/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

          {/* Forgot Password */}
          <div className="mt-6 text-center">
            <a href="#" className="text-safety-orange hover:underline text-sm">
              Wachtwoord vergeten?
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-storm-gray/60 text-sm">
            Nog geen account?{" "}
            <a href="#" className="text-safety-orange hover:underline">
              Registreer hier
            </a>
          </p>
          <a href="/" className="text-storm-gray/40 hover:text-storm-gray text-sm transition-colors">
            ← Terug naar website
          </a>
        </div>
      </motion.div>
    </div>
  );
}
