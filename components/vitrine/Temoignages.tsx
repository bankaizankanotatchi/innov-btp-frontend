"use client";

import { useEffect, useRef, useState } from "react";

const avis = [
  {
    nom: "Jean-Pierre Mbarga",
    poste: "Directeur, Groupe Mbarga & Fils",
    texte:
      "INNOV-BTP a réalisé notre immeuble de bureaux à Akwa dans les délais convenus et avec une qualité de finition irréprochable. Leur équipe est professionnelle, réactive et à l'écoute. Je recommande sans hésiter.",
    note: 5,
    initiales: "JM",
    couleur: "#2EAA2E",
  },
  {
    nom: "Christelle Ngo Bassa",
    poste: "Promotrice immobilière, Douala",
    texte:
      "J'ai confié la réhabilitation de mon immeuble de 12 logements à INNOV-BTP. Résultat impeccable, respect du budget et suivi régulier du chantier. Une équipe en qui on peut avoir pleinement confiance.",
    note: 4,
    initiales: "CN",
    couleur: "#1A2B5F",
  },
  {
    nom: "Samuel Fotso",
    poste: "Chef de projet, Mairie de Bonabéri",
    texte:
      "INNOV-BTP a assuré la maîtrise d'œuvre de notre projet de voirie. Leur expertise en travaux publics et leur rigueur dans le montage du dossier d'appel d'offres ont été décisifs. Un partenaire de confiance.",
    note: 4,
    initiales: "SF",
    couleur: "#2EAA2E",
  },
  {
    nom: "Aurore Tchamba",
    poste: "Architecte indépendante",
    texte:
      "Je collabore régulièrement avec INNOV-BTP sur des projets de conception et dimensionnement. Leur approche technique est solide, leurs ingénieurs maîtrisent leur métier et la communication est fluide. Excellent partenaire.",
    note: 3,
    initiales: "AT",
    couleur: "#1A2B5F",
  },
  {
    nom: "Martin Etoundi",
    poste: "PDG, Étoundi Constructions",
    texte:
      "Nous avons sous-traité nos travaux de fondation à INNOV-BTP sur un complexe résidentiel à Makepe. Résultats conformes aux plans, délais respectés, équipes sérieuses sur le terrain. Très satisfait.",
    note: 5,
    initiales: "ME",
    couleur: "#2EAA2E",
  },
];

function Etoile({ remplie }: { remplie: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4" fill={remplie ? "#F5C518" : "#e5e7eb"}>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Temoignages() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [actif, setActif] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const featuredCardRef = useRef<HTMLDivElement>(null);
  const listColRef = useRef<HTMLDivElement>(null);

  // Intersection observer (visibilité pour les animations)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-défilement
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActif((prev) => (prev + 1) % avis.length);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  // Synchroniser la hauteur de la liste avec la carte featured
  useEffect(() => {
    const syncHeight = () => {
      if (featuredCardRef.current && listColRef.current) {
        listColRef.current.style.height = `${featuredCardRef.current.offsetHeight}px`;
      }
    };
    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    if (featuredCardRef.current) observer.observe(featuredCardRef.current);
    return () => observer.disconnect();
  }, [actif]);

  const goTo = (i: number) => {
    setActif(i);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActif((prev) => (prev + 1) % avis.length);
    }, 5000);
  };

  const avisActif = avis[actif];

  return (
    <>
      <style>{`
        @keyframes fadeUpAvis {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .av-visible .av-1 { animation: fadeUpAvis 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .av-visible .av-2 { animation: fadeUpAvis 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s both; }

        @keyframes slideAvis {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .avis-slide { animation: slideAvis 0.45s cubic-bezier(0.22,1,0.36,1) both; }

        .dot-btn {
          transition: width 0.35s cubic-bezier(0.22,1,0.36,1), background 0.35s ease;
        }
        .card-avis {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-avis:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(26,43,95,0.12);
        }
        .list-col {
          overflow-y: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .list-col::-webkit-scrollbar { display: none; }
      `}</style>

      <section
        ref={sectionRef}
        className={`relative w-full bg-white overflow-hidden py-8 md:py-12 ${visible ? "av-visible" : ""}`}
      >
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(46,170,46,0.06) 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(26,43,95,0.05) 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          {/* ── En-tête ── */}
          <div className="av-1 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10" style={{ background: "#2EAA2E" }} />
                <span className="text-[12px] font-black uppercase tracking-[0.28em]" style={{ color: "#2EAA2E" }}>
                  Témoignages clients
                </span>
              </div>
              <h2
                className="font-black uppercase leading-none text-[#0D1B2A]"
                style={{ fontSize: "clamp(1.8rem, 3.8vw, 3rem)" }}
              >
                Ce que disent<br />
                <span style={{ color: "#1A2B5F" }}>nos clients</span>
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-2 text-[#0D1B2A]/30 font-black" style={{ fontSize: "1.1rem" }}>
              <span style={{ color: "#2EAA2E", fontSize: "1.8rem" }}>
                {String(actif + 1).padStart(2, "0")}
              </span>
              <span>/</span>
              <span>{String(avis.length).padStart(2, "0")}</span>
            </div>
          </div>

          {/* ── Layout principal ── */}
          <div className="av-2 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

            {/* ── Avis featured ── */}
            <div className="lg:col-span-3 flex flex-col">
              <div
                ref={featuredCardRef}
                key={actif}
                className="avis-slide relative bg-white border border-[#1A2B5F]/10 p-8 md:p-10"
                style={{ boxShadow: "0 8px 40px rgba(26,43,95,0.08)" }}
              >
                <div
                  className="absolute top-6 right-8 font-black leading-none select-none pointer-events-none"
                  style={{ fontSize: "7rem", color: "#2EAA2E", opacity: 0.07, lineHeight: 1 }}
                >
                  &ldquo;
                </div>

                <div className="flex gap-0.5 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Etoile key={i} remplie={i < avisActif.note} />
                  ))}
                </div>

                <p className="text-[15px] text-[#0D1B2A]/75 leading-relaxed mb-8 relative z-10">
                  &ldquo;{avisActif.texte}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-black text-white text-sm shrink-0"
                    style={{ background: avisActif.couleur }}
                  >
                    {avisActif.initiales}
                  </div>
                  <div>
                    <p className="font-black text-[#0D1B2A] text-sm">{avisActif.nom}</p>
                    <p className="text-[11px] text-[#0D1B2A]/50 mt-0.5">{avisActif.poste}</p>
                  </div>
                  <div className="ml-auto w-8 h-8 flex items-center justify-center rounded-full" style={{ background: "#2EAA2E" }}>
                    <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Dots navigation */}
              <div className="flex items-center gap-2 mt-6">
                {avis.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Avis ${i + 1}`}
                    className="dot-btn h-1.5 rounded-full"
                    style={{
                      width: i === actif ? "32px" : "8px",
                      background: i === actif ? "#2EAA2E" : "#1A2B5F20",
                    }}
                  />
                ))}
                <div className="flex gap-2 ml-auto">
                  <button
                    onClick={() => goTo((actif - 1 + avis.length) % avis.length)}
                    className="w-9 h-9 border border-[#1A2B5F]/15 flex items-center justify-center hover:border-[#2EAA2E] hover:text-[#2EAA2E] transition-colors"
                    aria-label="Précédent"
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                      <path d="M10 3L5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    onClick={() => goTo((actif + 1) % avis.length)}
                    className="w-9 h-9 flex items-center justify-center text-white transition-colors"
                    style={{ background: "#2EAA2E" }}
                    aria-label="Suivant"
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                      <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* ── Liste des avis ── */}
            <div
              ref={listColRef}
              className="lg:col-span-2 list-col flex flex-col gap-3"
            >
              {avis.map((a, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="card-avis text-left w-full p-5 border transition-colors duration-200"
                  style={{
                    border: i === actif ? "1.5px solid #2EAA2E" : "1.5px solid rgba(26,43,95,0.1)",
                    background: i === actif ? "rgba(46,170,46,0.04)" : "white",
                    flexShrink: 0,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-black text-white text-xs shrink-0"
                      style={{ background: a.couleur, opacity: i === actif ? 1 : 0.6 }}
                    >
                      {a.initiales}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-[#0D1B2A] text-sm truncate">{a.nom}</p>
                      <p className="text-[12px] text-[#0D1B2A]/45 truncate mt-0.5">{a.poste}</p>
                    </div>
                    {i === actif && (
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ background: "#2EAA2E" }} />
                    )}
                  </div>
                  {i === actif && (
                    <p className="text-[11.5px] text-[#0D1B2A]/60 leading-relaxed mt-3 line-clamp-2">
                      {a.texte}
                    </p>
                  )}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}