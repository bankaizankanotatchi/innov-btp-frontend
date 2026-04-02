'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

export interface Service {
  id: number
  titre: string
  sousTitre: string
  description: string
  points: string[]
  icon: React.ReactNode
}

const services: Service[] = [
  {
    id: 1,
    titre: "Études de faisabilité",
    sousTitre: "Rentabilité & Conseils",
    description:
      "Avant de lancer tout projet, nous réalisons une analyse approfondie de la faisabilité technique et économique. Nos experts évaluent les contraintes du site, estiment les coûts, projettent la rentabilité et vous conseillent sur les meilleures options pour sécuriser votre investissement.",
    points: [
      "Analyse des contraintes techniques et réglementaires",
      "Estimation budgétaire détaillée",
      "Étude de rentabilité et retour sur investissement",
      "Conseils stratégiques et recommandations",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="w-7 h-7">
        <path d="M9 17v-2m3 2v-4m3 4v-6M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 2,
    titre: "Conception &",
    sousTitre: "Dimensionnement",
    description:
      "Notre bureau d'études conçoit des structures adaptées à vos besoins, en alliant esthétique et performance technique. Du plan architectural aux calculs de structure, nous dimensionnons chaque élément pour garantir solidité, durabilité et conformité aux normes en vigueur.",
    points: [
      "Plans architecturaux et techniques",
      "Calculs de structure et dimensionnement",
      "Respect des normes parasismiques et locales",
      "Coordination architecture / génie civil",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="w-7 h-7">
        <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 3,
    titre: "Réalisation de travaux",
    sousTitre: "Génie Civil",
    description:
      "Nous prenons en charge l'exécution complète de vos travaux de construction : fondations, gros œuvre, charpente, toiture et second œuvre. Nos équipes qualifiées interviennent avec rigueur, dans le respect des délais contractuels et des standards de qualité les plus exigeants.",
    points: [
      "Terrassement et fondations",
      "Gros œuvre béton armé et maçonnerie",
      "Charpente métallique ou bois",
      "Suivi de chantier et contrôle qualité",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="w-7 h-7">
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M12 3v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 4,
    titre: "Réhabilitation &",
    sousTitre: "Rénovation / Restructuration",
    description:
      "Nous redonnons vie à vos bâtiments existants grâce à des interventions ciblées : confortement structurel, mise aux normes, rénovation complète ou travaux de restructuration. Chaque projet est précédé d'un diagnostic technique rigoureux pour garantir la pérennité des interventions.",
    points: [
      "Diagnostic structurel et technique préalable",
      "Confortement de fondations et de structures",
      "Rénovation intérieure et extérieure",
      "Travaux de restructuration et extension",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="w-7 h-7">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 5,
    titre: "Montage des offres &",
    sousTitre: "Dossiers d'appels d'offres",
    description:
      "Nous vous accompagnons dans la préparation et le montage de vos dossiers d'appels d'offres publics ou privés. De l'analyse du DCE à la constitution du dossier administratif et technique, notre équipe maximise vos chances de remporter les marchés visés.",
    points: [
      "Analyse des dossiers de consultation (DCE)",
      "Rédaction des offres techniques et financières",
      "Constitution des dossiers administratifs",
      "Suivi et accompagnement jusqu'à l'attribution",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="w-7 h-7">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 6,
    titre: "Aménagement intérieur",
    sousTitre: "Extérieur & Équipement",
    description:
      "Nous créons des espaces de vie et de travail fonctionnels et esthétiques. De la conception des plans d'aménagement à la livraison clé en main, nous intégrons mobilier, équipements et finitions pour vous offrir un cadre parfaitement adapté à vos usages.",
    points: [
      "Conception et plans d'aménagement",
      "Travaux de second œuvre et finitions",
      "Fourniture et pose de mobilier",
      "Aménagements extérieurs et espaces verts",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="w-7 h-7">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

function useInView(ref: React.RefObject<Element | null>) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.08 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return inView
}

export default function ServicesDetailSection() {
  const [actif, setActif] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef)
  // Accordion mobile
  const [ouvert, setOuvert] = useState<number | null>(0)

  const service = services[actif]

  const choisir = (i: number) => {
    if (i === actif) return
    setActif(i)
    setAnimKey(k => k + 1)
  }

  return (
    <>
      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .panel-anim { animation: panelIn 0.38s cubic-bezier(0.22,1,0.36,1) both; }

        @keyframes sectionFadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .sd-visible { animation: sectionFadeUp 0.65s cubic-bezier(0.22,1,0.36,1) 0.05s both; }

        .nav-item {
          position: relative;
          transition: background 0.2s ease, padding-left 0.25s ease;
          cursor: pointer;
        }
        .nav-item::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: #2EAA2E;
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
        }
        .nav-item.active::before,
        .nav-item:hover::before { transform: scaleY(1); }
        .nav-item.active { background: rgba(46,170,46,0.06); }
        .nav-item:hover:not(.active) { background: rgba(26,43,95,0.04); }

        .point-item {
          opacity: 0;
          transform: translateX(12px);
        }
        .panel-anim .point-item {
          animation: panelIn 0.4s cubic-bezier(0.22,1,0.36,1) both;
        }
        .panel-anim .point-item:nth-child(1) { animation-delay: 0.12s; }
        .panel-anim .point-item:nth-child(2) { animation-delay: 0.2s; }
        .panel-anim .point-item:nth-child(3) { animation-delay: 0.28s; }
        .panel-anim .point-item:nth-child(4) { animation-delay: 0.36s; }

        /* Accordion mobile */
        .accord-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .accord-body.open { grid-template-rows: 1fr; }
        .accord-inner { overflow: hidden; }

        .cta-devis {
          transition: all 0.3s ease;
          position: relative; overflow: hidden;
        }
        .cta-devis::after {
          content: '';
          position: absolute; inset: 0;
          background: #1F7A1F;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-devis:hover::after { transform: scaleX(1); }
        .cta-devis:hover { box-shadow: 0 10px 32px rgba(46,170,46,0.35); }
        .cta-devis span { position: relative; z-index: 1; }
      `}</style>

      <section
        ref={sectionRef}
        id="ServicesGridSection"
        className="relative w-full overflow-hidden bg-white py-16 md:py-24"
      >
        {/* Fond décoratif */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(160deg, rgba(46,170,46,0.03) 0%, transparent 50%, rgba(26,43,95,0.03) 100%)" }} />

        <div className={`max-w-7xl mx-auto px-6 md:px-12 lg:px-20 ${inView ? 'sd-visible' : 'opacity-0'}`}>

          {/* ── En-tête ── */}
          <div className="mb-12 md:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10" style={{ background: "#2EAA2E" }} />
              <span className="text-[10px] font-black uppercase tracking-[0.28em]" style={{ color: "#2EAA2E" }}>
                Ce que nous faisons
              </span>
            </div>
            <h2 className="font-black uppercase leading-none text-[#0D1B2A]"
              style={{ fontSize: "clamp(1.8rem, 3.8vw, 3rem)" }}>
              Nos <span style={{ color: "#1A2B5F" }}>services</span>
            </h2>
            <div className="mt-4 h-1 w-16" style={{ background: "linear-gradient(90deg, #2EAA2E, #F5C518)" }} />
          </div>

          {/* ── Layout desktop : sidebar + panneau ── */}
          <div className="hidden md:grid md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr] gap-0 border border-[#1A2B5F]/10">

            {/* ── SIDEBAR navigation ── */}
            <nav className="border-r border-[#1A2B5F]/10 bg-[#fafafa]">
              {services.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => choisir(i)}
                  className={`nav-item w-full text-left px-6 py-5 border-b border-[#1A2B5F]/08 ${i === actif ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    {/* Numéro */}
                    <span
                      className="font-black text-xs shrink-0"
                      style={{ color: i === actif ? "#2EAA2E" : "#1A2B5F30" }}
                    >
                      {String(s.id).padStart(2, "0")}
                    </span>
                    {/* Icône */}
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        background: i === actif ? "rgba(46,170,46,0.12)" : "rgba(26,43,95,0.06)",
                        color: i === actif ? "#2EAA2E" : "#1A2B5F",
                      }}
                    >
                      {s.icon}
                    </div>
                    {/* Titre */}
                    <div className="min-w-0">
                      <p
                        className="font-black text-sm leading-tight"
                        style={{ color: i === actif ? "#0D1B2A" : "#64748b" }}
                      >
                        {s.titre}
                      </p>
                      <p className="text-[10px] mt-0.5 truncate" style={{ color: i === actif ? "#2EAA2E" : "#94a3b8" }}>
                        {s.sousTitre}
                      </p>
                    </div>
                    {/* Chevron actif */}
                    {i === actif && (
                      <svg viewBox="0 0 16 16" fill="none" stroke="#2EAA2E" strokeWidth={2.5} className="w-3.5 h-3.5 shrink-0 ml-auto">
                        <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </nav>

            {/* ── PANNEAU de détail ── */}
            <div key={animKey} className="panel-anim p-8 lg:p-12 flex flex-col">

              {/* Header panneau */}
              <div className="flex items-start gap-6 mb-8">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(46,170,46,0.1)", color: "#2EAA2E" }}
                >
                  {service.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-1" style={{ color: "#F5C518" }}>
                    Service {String(service.id).padStart(2, "0")}
                  </p>
                  <h3 className="font-black text-[#0D1B2A] leading-tight"
                    style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}>
                    {service.titre}<br />
                    <span style={{ color: "#1A2B5F" }}>{service.sousTitre}</span>
                  </h3>
                </div>
              </div>

              {/* Ligne verte */}
              <div className="h-px mb-8" style={{ background: "linear-gradient(90deg, #2EAA2E, transparent)" }} />

              {/* Description */}
              <p className="text-[14px] text-gray-500 leading-relaxed mb-8">
                {service.description}
              </p>

              {/* Points clés */}
              <div className="mb-10">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-4" style={{ color: "#1A2B5F" }}>
                  Points clés
                </p>
                <ul className="flex flex-col gap-3">
                  {service.points.map((pt, i) => (
                    <li key={i} className="point-item flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: "rgba(46,170,46,0.12)" }}>
                        <svg viewBox="0 0 12 12" fill="none" stroke="#2EAA2E" strokeWidth={2} className="w-3 h-3">
                          <path d="M2 6l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="text-sm text-[#0D1B2A]/75 leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-auto flex flex-wrap gap-4 items-center">
                <Link
                  href="/contact"
                  className="cta-devis inline-flex items-center gap-2.5 px-7 py-3.5 text-white text-[11px] font-black uppercase tracking-[0.16em]"
                  style={{ background: "#2EAA2E" }}
                >
                  <span>Demander un devis</span>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3.5 h-3.5 relative z-10">
                    <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <span className="text-[11px] text-gray-400">
                  {actif + 1} / {services.length} services
                </span>
              </div>

            </div>
          </div>

          {/* ── Mobile : Accordion ── */}
          <div className="md:hidden flex flex-col divide-y divide-[#1A2B5F]/10 border border-[#1A2B5F]/10">
            {services.map((s, i) => (
              <div key={s.id}>
                {/* Header accordion */}
                <button
                  className="w-full flex items-center gap-4 px-5 py-5 text-left"
                  onClick={() => setOuvert(ouvert === i ? null : i)}
                  style={{ background: ouvert === i ? "rgba(46,170,46,0.04)" : "white" }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: ouvert === i ? "rgba(46,170,46,0.12)" : "rgba(26,43,95,0.06)",
                      color: ouvert === i ? "#2EAA2E" : "#1A2B5F",
                    }}
                  >
                    {s.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-sm text-[#0D1B2A]">{s.titre}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: ouvert === i ? "#2EAA2E" : "#94a3b8" }}>
                      {s.sousTitre}
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5}
                    className="w-4 h-4 shrink-0 transition-transform duration-300"
                    style={{
                      color: ouvert === i ? "#2EAA2E" : "#94a3b8",
                      transform: ouvert === i ? "rotate(90deg)" : "rotate(0deg)",
                    }}
                  >
                    <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {/* Corps accordion */}
                <div className={`accord-body ${ouvert === i ? 'open' : ''}`}>
                  <div className="accord-inner">
                    <div className="px-5 pb-6 pt-2">
                      <p className="text-[13px] text-gray-500 leading-relaxed mb-5">{s.description}</p>
                      <ul className="flex flex-col gap-2.5 mb-5">
                        {s.points.map((pt, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                              style={{ background: "rgba(46,170,46,0.12)" }}>
                              <svg viewBox="0 0 12 12" fill="none" stroke="#2EAA2E" strokeWidth={2} className="w-2.5 h-2.5">
                                <path d="M2 6l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                            <span className="text-[12.5px] text-[#0D1B2A]/70 leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest"
                        style={{ color: "#2EAA2E" }}
                      >
                        Demander un devis
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3 h-3">
                          <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}
