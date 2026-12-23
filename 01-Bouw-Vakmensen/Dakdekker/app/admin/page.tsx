/**
 * Admin Login Page
 * Dakwerken Van der Berg
 * 
 * @description Admin login with demo credentials (demo/demo123)
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, User, Eye, EyeOff, Shield } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);

  const openDemo = () => router.push("/admin/dashboard/");

  return (
    <div className="min-h-screen bg-storm-gray flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.1) 40px,
              rgba(255,255,255,0.1) 80px
            )`,
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-safety-orange rounded-2xl mb-4 shadow-xl">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">
            Admin Portal
          </h1>
          <p className="text-white/60">Dakwerken Van der Berg</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="font-heading text-2xl font-bold text-storm-gray mb-6 text-center">
            Inloggen
          </h2>

          <form onSubmit={(e) => e.preventDefault()}>
            <p id="demo-form-login" className="mb-4 text-sm font-medium">
              Dit formulier is een voorbeeld en verstuurt niets.
            </p>
            <fieldset disabled aria-describedby="demo-form-login" className="min-w-0 space-y-5 opacity-60">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-storm-gray mb-2">
                Gebruikersnaam
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-storm-gray/40" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-storm-gray/10 rounded-xl focus:border-safety-orange focus:outline-none transition-colors"
                  placeholder="Gebruikersnaam"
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

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-storm-gray/5 rounded-xl">
            <p className="text-xs text-storm-gray/60 text-center">
              Demo inloggegevens:<br />
              <strong>Gebruikersnaam:</strong> demo<br />
              <strong>Wachtwoord:</strong> demo123
            </p>
          </div>
        </div>

        {/* Back to site */}
        <div className="text-center mt-6">
          <a href="/" className="text-white/60 hover:text-white text-sm transition-colors">
            ← Terug naar website
          </a>
        </div>
      </motion.div>
    </div>
  );
}
