'use client'
import { useEffect, useRef, useState } from "react";
import { Search, FileText, CheckCircle, Handshake, Truck } from "lucide-react";

const STEPS = [
  {
    step: 1,
    title: "Diagnostic & Consultation",
    description: "Analyse de vos besoins, étude de faisabilité et évaluation du site pour définir le périmètre du projet.",
    icon: <Search size={24} strokeWidth={1.5} />,
  },
  {
    step: 2,
    title: "Conception & Dimensionnement",
    description: "Élaboration des plans, calculs de structure et dimensionnement technique adapté à vos contraintes.",
    icon: <FileText size={24} strokeWidth={1.5} />,
  },
  {
    step: 3,
    title: "Validation & Accord",
    description: "Présentation des devis détaillés, négociation et signature des contrats en toute transparence.",
    icon: <CheckCircle size={24} strokeWidth={1.5} />,
  },
  {
    step: 4,
    title: "Réalisation des Travaux",
    description: "Exécution rigoureuse des travaux par nos équipes qualifiées, dans le respect des délais et des normes.",
    icon: <Truck size={24} strokeWidth={1.5} />,
  },
  {
    step: 5,
    title: "Livraison & Suivi",
    description: "Réception du chantier, remise des clés et accompagnement post-livraison pour votre satisfaction totale.",
    icon: <Handshake size={24} strokeWidth={1.5} />,
  },
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeUpP {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pv .p-fade-up { animation: fadeUpP 0.75s cubic-bezier(0.22,1,0.36,1) both; }
        .pv .p-d1 { animation-delay: 0.05s; }
        .pv .p-d2 { animation-delay: 0.12s; }
        .pv .p-d3 { animation-delay: 0.20s; }
        .pv .p-d4 { animation-delay: 0.28s; }
        .pv .p-d5 { animation-delay: 0.36s; }
        .pv .p-d6 { animation-delay: 0.44s; }
        .pv .p-d7 { animation-delay: 0.52s; }

        .proc-card {
          transition: transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s ease;
        }
        .proc-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 52px rgba(45,122,45,0.15) !important;
        }
        .proc-card:hover .proc-icon-wrap {
          background: #2D7A2D !important;
          color: #fff !important;
        }
        .proc-card:hover .proc-bar {
          width: 52px !important;
        }
        .proc-border-rect {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          transition: stroke-dashoffset 0s;
        }
        .proc-card:hover .proc-border-rect {
          stroke-dashoffset: 0;
          transition: stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1);
        }
      `}</style>

      <section
        ref={sectionRef}
        className={`relative w-full py-16 md:py-24 bg-[#f5f7f5] overflow-hidden ${visible ? "pv" : ""}`}
      >
        {/* Décors fond */}
        <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
          style={{ background: "linear-gradient(to left, rgba(77,184,72,0.04), transparent)" }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 pointer-events-none rounded-full"
          style={{ background: "radial-gradient(circle, rgba(45,122,45,0.06) 0%, transparent 70%)" }} />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{ backgroundImage: "radial-gradient(circle, #4DB848 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-20">

          {/* ── En-tête ── */}
          <div className="mb-12 md:mb-16 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-end">
            <div>
              {/* Tag */}
              <div className="p-fade-up p-d1 mb-5">
                <span className="inline-block bg-[#F5C22A] text-[#0D1B2A] text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1">
                  {"// NOTRE PROCESSUS"}
                </span>
              </div>
              <h2
                className="p-fade-up p-d2 font-black text-[#0D1B2A] uppercase leading-[0.95] tracking-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Notre méthode<br />
                <span className="text-[#4DB848]">en 5 étapes</span>
              </h2>
              <div className="p-fade-up p-d3 mt-4 w-12 h-1 bg-[#4DB848]" />
            </div>

            <p className="p-fade-up p-d3 text-[14px] text-gray-500 leading-relaxed max-w-md">
              Un accompagnement rigoureux et transparent du diagnostic initial
              jusqu&apos;à la livraison de votre projet de construction.
            </p>
          </div>

          {/* ── Grille des étapes ── */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-4">
            {STEPS.map((step, idx) => (
              <div
                key={step.step}
                className={`proc-card p-fade-up p-d${idx + 3} relative flex flex-col h-full bg-white p-6`}
                style={{
                  border: "1px solid rgba(77,184,72,0.15)",
                  boxShadow: "0 4px 20px rgba(13,27,42,0.06)",
                }}
              >
                {/* Bordure SVG animée */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                  viewBox="0 0 100% 100%"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="1" y="1"
                    width="calc(100% - 2px)"
                    height="calc(100% - 2px)"
                    rx="0" ry="0"
                    fill="none"
                    stroke="#4DB848"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="proc-border-rect"
                  />
                </svg>

                {/* Numéro étape */}
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C22A] mb-3">
                  Étape {String(step.step).padStart(2, "0")}
                </p>

                {/* Icône */}
                <div
                  className="proc-icon-wrap w-11 h-11 flex items-center justify-center mb-4 shrink-0"
                  style={{
                    background: "rgba(77,184,72,0.1)",
                    color: "#2D7A2D",
                    transition: "background 0.3s ease, color 0.3s ease",
                  }}
                >
                  {step.icon}
                </div>

                {/* Titre */}
                <h3 className="font-black text-[14px] uppercase leading-snug text-[#0D1B2A] mb-2 tracking-tight">
                  {step.title}
                </h3>

                {/* Barre verte animée */}
                <div
                  className="proc-bar mb-3 bg-[#4DB848]"
                  style={{ height: "2px", width: "28px", transition: "width 0.4s cubic-bezier(0.22,1,0.36,1)" }}
                />

                {/* Description */}
                <p className="text-[12.5px] leading-relaxed text-gray-500 grow">
                  {step.description}
                </p>

                {/* Connecteur flèche (desktop) */}
                {idx < STEPS.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <div className="w-4 h-4 rotate-45 bg-[#F5C22A]"
                      style={{ boxShadow: "0 2px 8px rgba(245,194,42,0.5)" }} />
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default ProcessSection;
