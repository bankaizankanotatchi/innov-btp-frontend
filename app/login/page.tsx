/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'
import { toast } from "react-toastify";
import Image from 'next/image'

// Component that uses useSearchParams
const LoginForm = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/dashboard'
  const { login, user } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Si l'utilisateur est déjà connecté, le rediriger
  useEffect(() => {
    if (user) {
      router.push(redirect);
    }
  }, [user, router, redirect]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validation côté client
    if (!username.trim() || !password.trim()) {
      setError('Champs obligatoire')
      return
    }

    setIsLoading(true)
    try {
      await login(username, password)
      toast.success("Connexion réussie !");
      router.push(redirect)
    } catch (err: unknown) {
      let message = 'Identifiants incorrects. Veuillez réessayer.'

      // Si l'erreur vient d'axios et c'est un 401
      if (err instanceof Error && 'response' in err && (err as any).response?.status === 401) {
        message = 'Identifiant ou mot de passe incorrect'
      } 
      // Pour toutes les autres erreurs types network ou serveur
      else if (err instanceof Error) {
        message = err.message
      }

      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-md border border-slate-200">
        <div className="w-full mx-auto">
          <div className='flex items-center justify-center mb-4'>
            <Image src="/logo.svg" alt="logo" className='h-32 w-32' height={100} width={100} />
          </div>
        
          <p className="text-[1rem] font-light leading-none mb-6 text-center text-[#0f1e38]">
            Accédez à votre compte pour gérer votre plateforme
          </p>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-3 px-4 py-3 mb-6 bg-red-50 border border-red-200 border-l-[3px] border-l-red-500 rounded-md text-[13px] text-red-700 leading-snug animate-in slide-in-from-top-1 duration-200">
              <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-500" />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium tracking-widest uppercase text-slate-800">
                Identifiant
              </label>
              <input
                type="text"
                placeholder="Votre identifiant"
                value={username}
                autoComplete="username"
                required
                onChange={(e) => { setUsername(e.target.value); setError(null) }}
                className={`
                  w-full px-4 py-3 rounded-md text-sm text-black
                  bg-slate-50 border outline-none
                  placeholder:text-slate-400
                  transition-all duration-200
                  focus:bg-white focus:border-[#164D86] focus:ring-2 focus:ring-[#164D86]/10
                  ${error ? 'border-red-400 ring-2 ring-red-400/10' : 'border-slate-200'}
                `}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-medium tracking-widest uppercase text-slate-800">
                  Mot de passe
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  autoComplete="current-password"
                  required
                  onChange={(e) => { setPassword(e.target.value); setError(null) }}
                  className={`
                    w-full px-4 py-3 pr-11 rounded-md text-sm text-black
                    bg-slate-50 border outline-none
                    placeholder:text-slate-400
                    transition-all duration-200
                    focus:bg-white focus:border-[#164D86] focus:ring-2 focus:ring-[#164D86]/10
                    ${error ? 'border-red-400 ring-2 ring-red-400/10' : 'border-slate-200'}
                  `}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#164D86] transition-colors duration-150 p-0.5"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="
                relative w-full py-3.5 mt-2
                bg-[#164D86] hover:bg-[#0d3566]
                text-white text-[12px] font-semibold tracking-[0.12em] uppercase
                rounded-md overflow-hidden
                transition-all duration-200
                hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(22,77,134,0.3)] hover:cursor-pointer
                active:translate-y-0 active:shadow-none
                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none
                group
              "
            >
              {/* Gold left accent */}
              <span className="absolute left-0 top-0 w-0.75 h-full bg-[#D6AB23] group-hover:w-full group-hover:opacity-15 transition-all duration-300" />

              <span className="relative flex items-center justify-center gap-2">
                {isLoading && <Loader2 size={14} className="animate-spin" />}
                {isLoading ? 'Connexion…' : 'Se connecter'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

// Main page component with Suspense
const LoginPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-2 text-slate-600">
          <Loader2 className="animate-spin" size={24} />
          <span>Chargement...</span>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}

export default LoginPage