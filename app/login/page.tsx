'use client'

import React, { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'
import { toast } from "react-toastify";
import Image from 'next/image'

const LoginForm = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/dashboard'
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validation côté client
    if (!email.trim() || !password.trim()) {
      setError('Champs obligatoire')
      return
    }

    setIsLoading(true)
    try {
      await login(email.trim(), password)
      toast.success("Connexion réussie !");
      router.push(redirect)
    } catch (err: unknown) {
      let message = 'Identifiants incorrects. Veuillez réessayer.'

      if (err instanceof Error && err.message) {
        message = err.message
      }

      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full mx-auto">

      <div className='flex items-center justify-center'>
        <Image src="/logo.svg" alt="logo" className='h-32 w-32' height={100} width={100} />
      </div>

    
      <p className="text-[1rem]  font-light leading-none mb-6 text-center text-[#0f1e38]">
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
          <label className="block text-[11px] font-medium tracking-widest  text-slate-800">
            Email
          </label>
          <input
            type="email"
            placeholder="vous@exemple.com"
            value={email}
            autoComplete="email"
            required
            onChange={(e) => { setEmail(e.target.value); setError(null) }}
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
            <label className="block text-[11px] font-medium tracking-widest  text-slate-800">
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
          <span className="absolute left-0 top-0 w-0.75 h-full bg-[#FBC12A] group-hover:w-full group-hover:opacity-15 transition-all duration-300" />

          <span className="relative flex items-center justify-center gap-2">
            {isLoading && <Loader2 size={14} className="animate-spin" />}
            {isLoading ? 'Connexion…' : 'Se connecter'}
          </span>
        </button>

      </form>

    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  )
}