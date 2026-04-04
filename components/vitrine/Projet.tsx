"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import img1 from "@/public/images/image_acceuil1.png";
import img2 from "@/public/images/image_acceuil2.png";
import img3 from "@/public/images/image_acceuil3.png";
import img4 from "@/public/images/image_acceuil4.png";
import img5 from "@/public/images/image_acceuil.png";
import img6 from "@/public/images/hero_acceuil.png";
import { StaticImageData } from "next/image";

const projets: {
  src: StaticImageData;
  categorie: string;
  titre: string;
}[] = [
  { src: img1, categorie: "Génie Civil", titre: "Immeuble Résidentiel Bonapriso" },
  { src: img2, categorie: "Construction", titre: "Complexe Bureaux Akwa" },
  { src: img3, categorie: "Réhabilitation", titre: "Rénovation Bâtiment Logpom" },
  { src: img4, categorie: "Aménagement", titre: "Centre Commercial Makepe" },
  { src: img5, categorie: "Conception", titre: "Villa Duplex Benoué" },
  { src: img6, categorie: "Travaux Publics", titre: "Route & VRD Bonabéri" },
];

function ProjetCard({
  src,
  categorie,
  titre,
}: {
  src: StaticImageData;
  categorie: string;
  titre: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href="/projet"
      className="relative overflow-hidden cursor-pointer group"
      style={{ aspectRatio: "4/3" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Image
        src={src}
        alt={titre}
        fill
        className="object-cover"
        style={{
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
        }}
      />

      {/* Overlay au survol */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(245,194,42,0.72)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Texte — toujours visible en bas gauche */}
      <div className="absolute bottom-0 left-0 p-5 z-10">
        <p
          className="text-[10.5px] font-semibold uppercase tracking-[0.2em] mb-1"
          style={{
            color: hovered ? "#0D1B2A" : "rgba(255,255,255,0.75)",
            transition: "color 0.3s ease",
          }}
        >
          {categorie}
        </p>
        <h3
          className="font-black uppercase leading-tight"
          style={{
            fontSize: "clamp(0.85rem, 1.4vw, 1.1rem)",
            color: hovered ? "#0D1B2A" : "white",
            transition: "color 0.3s ease",
          }}
        >
          {titre}
        </h3>
      </div>

      {/* Flèche au survol */}
      <div
        className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-[#0D1B2A] rounded-full"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0.7)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
    </Link>
  );
}

const Projet = () => {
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
        className={`bg-white overflow-hidden py-10 md:py-24 ${visible ? "pj-visible" : ""}`}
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
              <p className="text-[14px] text-gray-500 leading-relaxed">
                Nous réalisons des projets de construction sur mesure qui reflètent
                le savoir-faire et l&apos;innovation d&apos;INNOV-BTP SARL. Nos ingénieurs
                et architectes s&apos;engagent pour des résultats durables, des matériaux
                de qualité et des technologies adaptées à chaque défi.
              </p>
            </div>
          </div>

          {/* ── GRILLE 3×2 ── */}
          <div className="pj-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projets.map((p) => (
              <ProjetCard key={p.titre} {...p} />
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
