"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Données adaptées au BTP
const PILLARS = [
  {
    title: "Construction & Maîtrise d'œuvre",
    desc: "Réalisation de bâtiments résidentiels, commerciaux et industriels. Suivi technique rigoureux, respect des délais et des coûts.",
    icon: (
      <path d="M4 11.5l8-6 8 6V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-8.5z"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
    ),
  },
  {
    title: "Rénovation & Réhabilitation",
    desc: "Mise aux normes, extension, rénovation complète. Optimisation de la performance énergétique et de la durée de vie des ouvrages.",
    icon: (
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM9 22V12h6v10"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
    ),
  },
  {
    title: "Génie Civil & Infrastructures",
    desc: "Voiries, réseaux divers, ouvrages d'art, aménagements urbains. Une expertise terrain reconnue.",
    icon: (
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    ),
  },
  {
    title: "Conseil & Assistance technique",
    desc: "Études de faisabilité, assistance à maîtrise d'ouvrage, contrôle technique, optimisation budgétaire.",
    icon: (
      <path d="M3 3h18v4H3V3zm2 8h14M5 16h14M3 20l9-4 9 4"
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    ),
  },
];

const PROMISES = [
  "Respect strict des délais",
  "Qualité et durabilité",
  "Transparence totale",
  "Suivi personnalisé",
];

const STATS = [
  { value: "2019",   label: "Fondation", gold: false },
  { value: "98%",    label: "Clients satisfaits", gold: true  },
  { value: "6j/7",   label: "Disponibilité", gold: false },
  { value: "Clé en main", label: "Accompagnement", gold: true  },
];

const Mission = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeUpM {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeRightM {
          from { opacity: 0; transform: translateX(28px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmerGold {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes borderDraw {
          0%   { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }

        .mv .m-u1 { animation: fadeUpM 0.7s ease 0.05s both; }
        .mv .m-u2 { animation: fadeUpM 0.7s ease 0.18s both; }
        .mv .m-u3 { animation: fadeUpM 0.7s ease 0.32s both; }
        .mv .m-r1 { animation: fadeRightM 0.8s ease 0.25s both; }

        .shimmer-text {
          background: linear-gradient(90deg, #F5C518 0%, #FFE484 35%, #F5C518 55%, #D4A800 85%, #F5C518 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerGold 4s linear infinite;
        }

        /* Cartes services */
        .pillar-card {
          background: white;
          border-radius: 1.25rem;
          padding: 1.5rem;
          transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02);
          border: 1px solid rgba(46, 170, 46, 0.12);
          position: relative;
          overflow: hidden;
        }
        .pillar-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 35px -12px rgba(46, 170, 46, 0.2);
          border-color: rgba(46, 170, 46, 0.3);
        }
        /* Bordure animée au survol (SVG) */
        .pillar-card .border-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          border-radius: 1.25rem;
        }
        .pillar-card .border-svg rect {
          fill: none;
          stroke: #2EAA2E;
          stroke-width: 2;
          rx: 18;
          ry: 18;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          transition: stroke-dashoffset 0s;
        }
        .pillar-card:hover .border-svg rect {
          stroke-dashoffset: 0;
          transition: stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        /* Trait doré sous le titre */
        .title-bar {
          height: 2.5px;
          background: #F5C518;
          border-radius: 2px;
          width: 36px;
          margin: 0.75rem 0 1rem 0;
          transition: width 0.35s ease;
        }
        .pillar-card:hover .title-bar {
          width: 64px;
        }
        .icon-wrapper {
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 0.875rem;
          background: rgba(46, 170, 46, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2EAA2E;
          margin-bottom: 1.25rem;
        }

        /* Améliorations générales */
        .mission-h2 {
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }
        .stat-card {
          transition: all 0.2s ease;
        }
        .stat-card:hover {
          transform: translateY(-3px);
          background: white;
          box-shadow: 0 12px 20px -12px rgba(0, 0, 0, 0.1);
          border-color: #F5C518;
        }
      `}</style>

      <section
        ref={ref}
        className={`relative bg-gradient-to-br from-[#F8FAFE] to-white overflow-hidden py-12 md:py-16 lg:py-20 ${visible ? "mv" : ""}`}
      >
        {/* Éléments décoratifs de fond */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#2EAA2E]/5 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#F5C518]/5 blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

        <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">

          {/* En-tête de section */}
          <div className="m-u1 text-center md:text-left max-w-3xl mx-auto md:mx-0 mb-12 md:mb-16">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#F5C518] rounded-full" />
              <span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-[#F5C518]">
                Notre mission
              </span>
            </div>
            <h2 className="mission-h2 text-[#1A2B5F]">
              Construire avec qualité,<br />
              <span className="shimmer-text">innover durablement</span>
            </h2>
            <p className="mt-4 text-gray-500 text-sm md:text-base max-w-2xl leading-relaxed">
              INNOV-BTP accompagne les particuliers, promoteurs et collectivités dans la réalisation
              de leurs projets de construction, de la conception à la livraison, avec rigueur,
              transparence et un savoir‑faire technique reconnu.
            </p>
          </div>

          {/* Grille principale : services + bloc latéral */}
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px] xl:gap-12">

            {/* Colonne gauche : services */}
            <div className="flex flex-col gap-8">
              <div className="m-u2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {PILLARS.map((p, idx) => (
                  <article key={p.title} className="pillar-card group">
                    <svg className="border-svg" viewBox="0 0 100% 100%" preserveAspectRatio="none">
                      <rect x="1.5" y="1.5" width="calc(100% - 3px)" height="calc(100% - 3px)" rx="18" ry="18" />
                    </svg>
                    <div className="icon-wrapper">
                      <svg width="22" height="22" viewBox="0 0 24 24">{p.icon}</svg>
                    </div>
                    <h3 className="text-base font-bold text-[#1A2B5F] leading-tight">{p.title}</h3>
                    <div className="title-bar" />
                    <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                  </article>
                ))}
              </div>

              {/* Bloc des engagements */}
              <div className="m-u3 rounded-2xl bg-white/70 backdrop-blur-sm p-6 border border-[#2EAA2E]/10 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#2EAA2E]">
                    Nos engagements
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-[#2EAA2E]/30 to-transparent" />
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROMISES.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" fill="rgba(245,197,24,0.12)" />
                        <path d="M8 12l3 3 5-5" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Colonne droite : image + statistiques */}
            <div className="m-r1 flex flex-col gap-5">
              <div className="relative overflow-hidden rounded-2xl shadow-xl group">
                <div className="relative w-full h-72 md:h-80">
                  <Image
                    src="/images/vision.png"
                    alt="Chantier INNOV-BTP"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B5F]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-3">
                    <p className="text-white font-bold text-sm">Savoir-faire BTP</p>
                    <p className="text-white/70 text-xs">De la fondation à la livraison clé en main</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {STATS.map((s) => (
                  <div
                    key={s.label}
                    className="stat-card rounded-xl bg-white p-4 border border-gray-100 shadow-sm transition-all duration-200"
                  >
                    <div className="text-[11px] font-medium text-gray-400 uppercase tracking-wide">{s.label}</div>
                    <div className={`text-2xl font-extrabold tracking-tight mt-1 ${s.gold ? "text-[#F5C518]" : "text-[#2EAA2E]"}`}>
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Petit plus : lien vers devis (ergonomie) */}
              <div className="mt-2 text-center lg:text-left">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2EAA2E] hover:text-[#1F7A1F] transition-colors group/link"
                >
                  Demandez votre devis personnalisé
                  <svg className="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Mission;