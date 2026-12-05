"use client";

import { useEffect, useRef, useState } from "react";
import ProjectCoverCard from "@/components/projets/ProjectCoverCard";
import Link from "next/link";
import type { Project } from "@/services/project";

export function ProjetCard({ projet }: { projet: Project }) {
  return <ProjectCoverCard project={projet} href={`/projet/${projet.id}`} />;
}

const Projet = ({ projets }: { projets: Project[] }) => {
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

  if (projets.length === 0) return null;

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pj-visible .pj-1 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .pj-visible .pj-2 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .pj-visible .pj-3 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s both; }
      `}</style>

      <section
        ref={sectionRef}
        className={`bg-[#F7D6B5] overflow-hidden py-10 md:py-24 ${visible ? "pj-visible" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">

          {/* ── HEADER ── */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-start mb-12">

            {/* Gauche — titre */}
            <div className="pj-1">
              <h2
                className="font-black text-[#0D1B2A] uppercase leading-[0.95] tracking-tight mb-4"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)" }}
              >
                Nos derniers<br />projets
              </h2>
              {/* Ligne orange */}
              <div className="w-12 h-1 bg-[#F5C22A]" />
            </div>

            {/* Droite — description */}
            <div className="pj-2">
              <p className="text-[14px] text-[#7A5A48] leading-relaxed">
                Nous réalisons des projets de construction sur mesure qui reflètent
                le savoir-faire et l&apos;innovation d&apos;INNOV-BTP SARL. Nos ingénieurs
                et architectes s&apos;engagent pour des résultats durables, des matériaux
                de qualité et des technologies adaptées à chaque défi.
              </p>
            </div>
          </div>

          {/* ── GRILLE 3×2 ── */}
          <div className="pj-3 grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
            {projets.map((p) => (
              <ProjetCard key={p.id} projet={p} />
            ))}
          </div>

          {/* ── CTA ── */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/projet"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-[11px] font-bold tracking-[0.14em] uppercase bg-[#0D1B2A] text-white hover:bg-[#F5C22A] hover:text-[#0D1B2A] transition-colors duration-300"
            >
              Voir tous nos projets
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

        </div>
      </section>
    </>
  );
};

export default Projet;
