"use client";
import { toast } from "react-toastify";
import React, { useState, useEffect } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    number: "",
    ville: "",
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const productParam = params.get('product');
      if (productParam) {
        setFormData(prev => ({
          ...prev,
          message: `Bonjour, je souhaite obtenir un devis et plus d'informations concernant le produit suivant : "${productParam}".\n\nMerci de me recontacter.`
        }));
      }
    }
  }, []);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
    number: "",
    ville: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation des champs
  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      message: "",
      number: "",
      ville: "",
    };

    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Le nom est requis";
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères";
      isValid = false;
    }

    const phoneRegex = /^[0-9+\-\s()]{8,}$/;
    if (!formData.number.trim()) {
      newErrors.number = "Le numéro de téléphone est requis";
      isValid = false;
    } else if (!phoneRegex.test(formData.number.trim())) {
      newErrors.number = "Numéro de téléphone invalide";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
      isValid = false;
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Adresse email invalide";
      isValid = false;
    }

    if (!formData.ville.trim()) {
      newErrors.ville = "La ville est requise";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis";
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Le message doit contenir au moins 10 caractères";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Veuillez corriger les erreurs dans le formulaire", {
        position: "top-right",
        autoClose: 5000,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi');
      }

      toast.success("Message envoyé avec succès !", {
        position: "top-right",
        autoClose: 5000,
        style: {
          background: "#10b981",
          color: "white",
        },
      });

      setFormData({
        name: "",
        email: "",
        message: "",
        number: "",
        ville: "",
      });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer plus tard.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fonction pour déterminer si le label doit être en position haute
  const isLabelFloating = (fieldName: string) => {
    return focusedField === fieldName || formData[fieldName as keyof typeof formData] !== "";
  };

  return (
    <section className="relative bg-[#f8f7f4] overflow-hidden py-6 lg:py-12">
      {/* Éléments de décor */}
      <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-120 h-120 rounded-full bg-[radial-gradient(circle_at_80%_20%,rgba(46,170,46,0.05),transparent_65%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-90 h-90 rounded-full bg-[radial-gradient(circle,rgba(245,197,24,0.06),transparent_65%)]" />

      <div className="container relative z-10 mx-auto px-4 md:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#2EAA2E] rounded-sm" />
            <span className="text-xs md:text-md lg:text-lg md:text-sm font-semibold uppercase tracking-[0.22em] text-[#2EAA2E]">
              Contactez-nous
            </span>
            <div className="w-8 h-0.5 bg-[#2EAA2E] rounded-sm" />
          </div>
          <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0d1b2e] max-w-3xl mx-auto">
            Discutons de votre{" "}
            <span className="bg-linear-to-r from-[#2EAA2E] to-[#1F7A1F] bg-clip-text text-transparent">
              projet de construction
            </span>
          </h2>
          <p className="text-sm leading-[1.6] text-gray-500 max-w-2xl mx-auto mt-4">
            Que ce soit pour une étude de faisabilité, la réalisation de travaux ou un aménagement,
            notre équipe est là pour vous accompagner avec professionnalisme et rigueur.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          
          {/* Formulaire */}
          <div className="relative rounded-2xl bg-white p-4 md:p-6 border border-[#2EAA2E]/10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_24px_60px_rgba(10,20,45,0.12)]">
            <form onSubmit={handleSubmit} className="space-y-2 md:space-y-4">
              {/* Nom */}
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={handleBlur}
                  className={`w-full rounded-xl px-4 pt-6 pb-2 text-gray-700 text-base border transition-all duration-300 focus:outline-none focus:border-[#2EAA2E] focus:ring-2 focus:ring-[#2EAA2E]/20 hover:border-[#2EAA2E] ${
                    errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-[#2EAA2E]/15'
                  }`}
                />
                <label 
                  htmlFor="name" 
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    isLabelFloating('name')
                      ? 'top-2 text-xs text-[#2EAA2E] font-medium'
                      : 'top-1/2 -translate-y-1/2 text-sm text-gray-500'
                  }`}
                >
                  Nom complet <span className="text-[#2EAA2E]">*</span>
                </label>
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Téléphone */}
              <div className="relative">
                <input
                  type="tel"
                  id="number"
                  name="number"
                  value={formData.number}
                  onChange={handleChange}
                  onFocus={() => handleFocus('number')}
                  onBlur={handleBlur}
                  className={`w-full rounded-xl px-4 pt-6 pb-2 text-gray-700 text-base border transition-all duration-300 focus:outline-none focus:border-[#2EAA2E] focus:ring-2 focus:ring-[#2EAA2E]/20 hover:border-[#2EAA2E] ${
                    errors.number ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-[#2EAA2E]/15'
                  }`}
                />
                <label 
                  htmlFor="number" 
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    isLabelFloating('number')
                      ? 'top-2 text-xs text-[#2EAA2E] font-medium'
                      : 'top-1/2 -translate-y-1/2 text-sm text-gray-500'
                  }`}
                >
                  Numéro téléphone <span className="text-[#2EAA2E]">*</span>
                </label>
                {errors.number && (
                  <p className="text-red-500 text-xs mt-1">{errors.number}</p>
                )}
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={handleBlur}
                  className={`w-full rounded-xl px-4 pt-6 pb-2 text-gray-700 text-base border transition-all duration-300 focus:outline-none focus:border-[#2EAA2E] focus:ring-2 focus:ring-[#2EAA2E]/20 hover:border-[#2EAA2E] ${
                    errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-[#2EAA2E]/15'
                  }`}
                />
                <label 
                  htmlFor="email" 
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    isLabelFloating('email')
                      ? 'top-2 text-xs text-[#2EAA2E] font-medium'
                      : 'top-1/2 -translate-y-1/2 text-sm text-gray-500'
                  }`}
                >
                  Email <span className="text-[#2EAA2E]">*</span>
                </label>
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Ville */}
              <div className="relative">
                <input
                  type="text"
                  id="ville"
                  name="ville"
                  value={formData.ville}
                  onChange={handleChange}
                  onFocus={() => handleFocus('ville')}
                  onBlur={handleBlur}
                  className={`w-full rounded-xl px-4 pt-6 pb-2 text-gray-700 text-base border transition-all duration-300 focus:outline-none focus:border-[#2EAA2E] focus:ring-2 focus:ring-[#2EAA2E]/20 hover:border-[#2EAA2E] ${
                    errors.ville ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-[#2EAA2E]/15'
                  }`}
                />
                <label 
                  htmlFor="ville" 
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    isLabelFloating('ville')
                      ? 'top-2 text-xs text-[#2EAA2E] font-medium'
                      : 'top-1/2 -translate-y-1/2 text-sm text-gray-500'
                  }`}
                >
                  Ville <span className="text-[#2EAA2E]">*</span>
                </label>
                {errors.ville && (
                  <p className="text-red-500 text-xs mt-1">{errors.ville}</p>
                )}
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={handleBlur}
                  rows={5}
                  className={`w-full rounded-xl px-4 pt-6 pb-2 text-gray-700 text-base border transition-all duration-300 focus:outline-none focus:border-[#2EAA2E] focus:ring-2 focus:ring-[#2EAA2E]/20 hover:border-[#2EAA2E] resize-none ${
                    errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-[#2EAA2E]/15'
                  }`}
                />
                <label 
                  htmlFor="message" 
                  className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                    isLabelFloating('message')
                      ? 'top-2 text-xs text-[#2EAA2E] font-medium'
                      : 'top-6 text-sm text-gray-500'
                  }`}
                >
                  Votre message <span className="text-[#2EAA2E]">*</span>
                </label>
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {/* Bouton submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#2EAA2E] py-4 px-6 text-white font-semibold text-base transition-all duration-300 hover:bg-[#1F7A1F] hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none cursor-pointer shadow-[0_10px_25px_rgba(46,170,46,0.3)]"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Envoi en cours...
                  </span>
                ) : (
                  "Envoyer le message"
                )}
              </button>
            </form>
          </div>

          {/* Informations de contact */}
          <div className="space-y-6">
            {/* Carte des horaires */}
            <div className="relative rounded-2xl bg-white p-6 md:p-8 border border-[#2EAA2E]/10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_24px_60px_rgba(10,20,45,0.12)]">
              <h3 className="text-lg font-semibold text-[#0d1b2e] mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-[#2EAA2E] rounded-full" />
                Horaires d&apos;ouverture
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#2EAA2E]/10 flex items-center justify-center text-[#2EAA2E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2EAA2E] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Lundi - Vendredi</p>
                    <p className="text-base font-semibold text-[#0d1b2e]">7h30 - 17h30</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#2EAA2E]/10 flex items-center justify-center text-[#2EAA2E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2EAA2E] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Samedi - Dimanche</p>
                    <p className="text-base font-semibold text-[#0d1b2e]">Fermé</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte des coordonnées */}
            <div className="relative rounded-2xl bg-white p-6 md:p-8 border border-[#2EAA2E]/10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_24px_60px_rgba(10,20,45,0.12)]">
              <h3 className="text-lg font-semibold text-[#0d1b2e] mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-[#2EAA2E] rounded-full" />
                Nos coordonnées
              </h3>
              <div className="space-y-2 md:space-y-4">
                <div className="flex items-center gap-4 group">
                  <a
                   href="https://wa.me/237655118623?text=Salut%20je%20viens%20du%20site%20web%20innov-btp.com%20et%20j%27aimerai%20avoir%20plus%20d%27information"
              target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 w-full group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#164D86]/10 flex items-center justify-center text-[#164D86] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#25D366] group-hover:text-white">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19.077 4.928C17.191 3.041 14.683 2 12.006 2c-5.35 0-9.71 4.34-9.716 9.69-.002 1.708.445 3.374 1.29 4.852L2.5 21.5l5.066-1.324c1.416.767 3.01 1.173 4.648 1.174h.004c5.35 0 9.71-4.34 9.716-9.69.003-2.587-1.003-5.019-2.89-6.906zM12.012 19.86h-.003c-1.446 0-2.86-.389-4.075-1.12l-.292-.174-3.013.788.804-2.937-.19-.302a7.96 7.96 0 0 1-1.224-4.25c.005-4.39 3.575-7.96 7.972-7.96 2.13 0 4.13.83 5.635 2.337a7.933 7.933 0 0 1 2.335 5.648c-.005 4.39-3.574 7.96-7.96 7.96zm4.36-5.952c-.24-.12-1.418-.7-1.638-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.012-.373-1.928-1.19-.712-.635-1.193-1.42-1.333-1.66-.14-.24-.015-.37.105-.49.108-.108.24-.282.36-.422.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.302-.74-1.782-.194-.47-.392-.4-.54-.41-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.66 2.62 4.1 3.56.57.22.995.35 1.335.44.56.15 1.07.13 1.475.08.45-.06 1.38-.56 1.575-1.1.195-.54.195-1 .137-1.1-.058-.1-.22-.16-.46-.28z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">WhatsApp</p>
                      <p className="text-base font-semibold text-[#0d1b2e] group-hover:text-[#25D366] transition-colors duration-300">+237 655 11 86 23</p>
                    </div>
                  </a>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#2EAA2E]/10 flex items-center justify-center text-[#2EAA2E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2EAA2E] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Téléphone</p>
                    <p className="text-base font-semibold text-[#0d1b2e]">+237 670 35 92 59</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#2EAA2E]/10 flex items-center justify-center text-[#2EAA2E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2EAA2E] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-base font-semibold text-[#0d1b2e]">contact@innov-btp.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#2EAA2E]/10 flex items-center justify-center text-[#2EAA2E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2EAA2E] group-hover:text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Adresse</p>
                    <p className="text-base font-semibold text-[#0d1b2e]">Douala-Japoma</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

         {/* ── CARTE GOOGLE MAPS ────────────────────────────────── */}
        <div className="max-w-6xl mx-auto mt-8 lg:mt-10">
          <div className="overflow-hidden rounded-2xl border border-[#164D86]/10 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">

            {/* Bandeau supérieur */}
            <div className="flex items-center justify-between bg-white px-5 py-4"
              style={{ borderBottom: "1px solid rgba(22,77,134,0.07)" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#164D86]/10 flex items-center justify-center text-[#164D86]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0d1b2e]">Innov‑Btp SARL</p>
                  <p className="text-xs text-gray-400">Douala — Japoma, Cameroun</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Japoma,Douala,Cameroun"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#164D86] hover:text-[#0e3560] transition-colors duration-200"
              >
                Ouvrir dans Maps
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                </svg>
              </a>
            </div>

            {/* Google Maps embed — Japoma, Douala */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15919.5!2d9.7900!3d4.0300!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1061128b9d7b2b2f%3A0x0!2sJapoma%2C+Douala%2C+Cameroon!5e0!3m2!1sfr!2sfr!4v1"
              width="100%"
              height="400"
              style={{ border: "none", display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;