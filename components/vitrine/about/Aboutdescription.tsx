"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const AboutDescription = () => {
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
        @keyframes fadeUpAD {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInAD {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .adv .ad-u1   { animation: fadeUpAD  0.75s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .adv .ad-u2   { animation: fadeUpAD  0.75s cubic-bezier(0.22,1,0.36,1) 0.20s both; }
        .adv .ad-logo { animation: fadeInAD  0.90s cubic-bezier(0.22,1,0.36,1) 0.30s both; }
      `}</style>

      <section
        ref={ref}
        className={`relative bg-white py-6 lg:py-12 ${visible ? "adv" : ""}`}
      >
        {/* Filet or haut (couleur INNOV-BTP) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#F5C518]/30 to-transparent"
        />

        <div className="mx-auto w-full max-w-300 px-6 md:px-10 lg:px-16 xl:px-20">

          {/* Label section */}
          <div className="ad-u1 flex items-center gap-3 mb-8">
            <div className="w-8 h-0.5 bg-[#F5C518] rounded-sm" />
            <span className="text-xs md:text-md lg:text-lg font-semibold uppercase tracking-[0.22em] text-[#F5C518]">
              À propos de nous
            </span>
          </div>

          {/* Intro pleine largeur */}
          <p className="ad-u1 text-[clamp(0.9rem,1.25vw,1.05rem)] font-medium text-[#1A2B5F] leading-relaxed text-justify mb-5">
            INNOV-BTP est une entreprise spécialisée dans le secteur de la construction et des travaux publics,
            offrant une gamme complète de services adaptés aux besoins des particuliers, des promoteurs
            et des collectivités. Forte d&apos;une expertise solide et d&apos;une approche innovante, INNOV-BTP
            accompagne ses clients à chaque étape de leurs projets de construction avec professionnalisme, rigueur et transparence.
          </p>

          {/* Logo + texte secondaire */}
          <div className="ad-u2 grid items-center gap-5 md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr]">

{/* Logo */}
<div className="ad-logo flex items-center justify-center">
  <div className="relative w-70 h-87 overflow-hidden">
    <Image
      src="/pdg.jpeg"
      alt="PDG INNOV-BTP SARL"
      fill
      className="object-contain w-full h-full"
      priority
    />
    {/* Ombre du bas vers le texte */}
    <div
      className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
      style={{
        background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)",
      }}
    />
    {/* Nom en bas à gauche */}
    <div className="absolute bottom-3 left-4 z-10">
      <p className="text-white font-black text-sm leading-tight drop-shadow-md">
        MOUAFFO KENGNE SERGES BLONDEL
      </p>
      <p className="text-white/90 text-[11px] font-medium mt-0.5">
        PDG, INNOV-BTP SARL
      </p>
    </div>
  </div>
</div>

            {/* Texte secondaire */}
            <p className="text-[clamp(0.88rem,1.2vw,1.02rem)] font-medium text-[#1A2B5F] leading-relaxed text-justify">
              Nous intervenons dans la construction de bâtiments (résidentiels, commerciaux, industriels),
              les travaux de rénovation et d&apos;entretien, ainsi que les infrastructures publiques.
              Notre approche est axée sur la qualité, la durabilité et le respect des délais et des budgets.
              De l&apos;étude de faisabilité à la livraison des ouvrages, en passant par la gestion de chantier
              et le suivi technique, nous accompagnons nos clients à chaque étape. Nous assurons également
              la fourniture de matériaux et l&apos;optimisation des ressources pour garantir des constructions
              performantes et économiquement viables.
            </p>
          </div>
        </div>

        {/* Filet or bas (couleur INNOV-BTP) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#F5C518]/20 to-transparent"
        />
      </section>
    </>
  );
};

export default AboutDescription;