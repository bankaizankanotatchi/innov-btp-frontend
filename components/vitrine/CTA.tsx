'use client'

import Image from 'next/image'
import logo from '@/public/logo.jpeg'

const CTA = () => {
  return (
    <div className="relative overflow-hidden bg-[#0D1B2A] rounded-2xl">

      {/* Dot texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #4DB848 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      {/* Haze vert bas-droite */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(77,184,72,0.12) 0%, transparent 70%)" }}
      />
      {/* Haze jaune haut-gauche */}
      <div
        className="absolute top-0 left-0 w-72 h-72 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,194,42,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 px-6 py-10 md:px-16 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* ── GAUCHE ── */}
        <div className="flex flex-col gap-5 max-w-xl w-full">

          <h3
            className="font-black text-white uppercase leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 3.8vw, 3rem)" }}
          >
            Prêt à démarrer<br />
            <span className="text-[#4DB848]">votre projet ?</span>
          </h3>

          {/* Ligne verte */}
          <div className="w-12 h-1 bg-[#4DB848]" />

          <p className="text-[14px] text-white/60 leading-relaxed max-w-md">
            Nos ingénieurs et techniciens vous accompagnent à chaque étape —
            de l&apos;étude de faisabilité jusqu&apos;à la livraison finale.
            Contactez-nous dès aujourd&apos;hui pour un devis personnalisé.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div>
              <p className="text-xl md:text-2xl font-black text-[#F5C22A]">100%</p>
              <p className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Satisfaction client</p>
            </div>
            <div className="border-x border-white/10 px-4">
              <p className="text-xl md:text-2xl font-black text-[#F5C22A]">+50</p>
              <p className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Projets réalisés</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black text-[#F5C22A]">5+</p>
              <p className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Ans d&apos;expérience</p>
            </div>
          </div>
        </div>

        {/* ── DROITE ── */}
        <div className="shrink-0 flex flex-col items-center gap-4 w-full lg:w-auto">

          {/* Logo */}
          <Image
            src={logo}
            alt="INNOV-BTP"
            width={80}
            height={80}
            className="rounded-xl opacity-90 mb-2"
          />

          {/* Bouton principal */}
          <a
            href="/contact"
            className="w-full lg:w-auto justify-center inline-flex items-center gap-2.5 px-8 py-4 text-[11px] font-black tracking-[0.16em] uppercase bg-[#4DB848] text-white hover:bg-[#2D7A2D] transition-colors duration-300"
            style={{ boxShadow: "0 8px 32px rgba(77,184,72,0.3)" }}
          >
            Demander un devis
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          {/* Lien secondaire */}
          <a
            href="https://wa.me/237655118623"
            className="inline-flex items-center gap-2 text-[11px] text-white/50 hover:text-[#F5C22A] transition-colors duration-200 font-medium tracking-wider uppercase"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            ou via WhatsApp
          </a>
        </div>
      </div>

      {/* Bordure verte top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-[rgba(77,184,72,0.6)] to-transparent" />
    </div>
  )
}

export default CTA
