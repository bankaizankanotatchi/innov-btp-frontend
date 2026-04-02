"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import img1 from "@/public/images/image_acceuil1.png";
import img2 from "@/public/images/image_acceuil2.png";
import img3 from "@/public/images/image_acceuil3.png";
import img4 from "@/public/images/image_acceuil4.png";
import { StaticImageData } from "next/image";

const cards: { src: StaticImageData; titre: string; desc: string }[] = [
  {
    src: img1,
    titre: "Réalisation de Travaux",
    desc: "Génie civil et bâtiments réalisés avec rigueur et précision.",
  },
  {
    src: img3,
    titre: "Conception & Dimensionnement",
    desc: "Des structures pensées pour durer et répondre à vos besoins.",
  },
  {
    src: img2,
    titre: "Réhabilitation & Rénovation",
    desc: "Redonner vie à vos bâtiments grâce à notre expertise.",
  },
  {
    src: img4,
    titre: "Aménagement & Équipement",
    desc: "Des espaces intérieurs et extérieurs pensés pour le confort.",
  },
];

function MosaicCard({
  src,
  titre,
  desc,
  className = "",
}: {
  src: StaticImageData;
  titre: string;
  desc: string;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`mosaic-card relative cursor-pointer ${className}`}
      style={{ height: "260px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Image
        src={src}
        alt={titre}
        fill
        className="w-full h-full object-cover"
        style={{
          transition: "filter 0.4s ease, transform 0.4s ease",
          filter: hovered ? "blur(3px) brightness(0.55)" : "brightness(1)",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      />

      {/* Overlay texte */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
        style={{
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.35s ease",
          pointerEvents: "none",
        }}
      >
        {/* Ligne verte */}
        <div
          className="mb-3"
          style={{
            width: hovered ? "40px" : "0px",
            height: "2px",
            background: "#2EAA2E",
            transition: "width 0.4s ease 0.1s",
          }}
        />
        <h3
          className="font-black uppercase text-white leading-tight mb-2"
          style={{
            fontSize: "clamp(0.9rem, 1.6vw, 1.15rem)",
            letterSpacing: "0.06em",
            transform: hovered ? "translateY(0)" : "translateY(12px)",
            transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.05s",
          }}
        >
          {titre}
        </h3>
        <p
          className="text-white/80 leading-relaxed"
          style={{
            fontSize: "clamp(0.7rem, 1.1vw, 0.8rem)",
            transform: hovered ? "translateY(0)" : "translateY(12px)",
            transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.12s",
          }}
        >
          {desc}
        </p>
      </div>

      {/* Bordure verte au survol */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          boxShadow: hovered ? "inset 0 0 0 2px #2EAA2E" : "inset 0 0 0 0px #2EAA2E",
          transition: "box-shadow 0.35s ease",
        }}
      />
    </div>
  );
}

const Mission = () => {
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
        .ms-visible .anim-1 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .ms-visible .anim-2 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .ms-visible .anim-3 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.25s both; }
        .ms-visible .anim-4 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .ms-visible .anim-5 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .ms-visible .anim-6 { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.55s both; }

        .cta-join {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: #0D1B2A;
          transition: gap 0.25s ease;
        }
        .cta-join:hover { gap: 10px; }

        .mosaic-card { overflow: hidden; border-radius: 12px; }
      `}</style>

      <section
        ref={sectionRef}
        className={`bg-white overflow-hidden pb-16 md:pb-24 ${visible ? "ms-visible" : ""}`}
      >
        {/* ── HEADER ── */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-12">
          <div className="flex flex-col gap-8">
            <h2
              className="anim-2 font-black text-[#0D1B2A] uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(1.8rem, 3.8vw, 3.2rem)" }}
            >
              Des espaces fiables<br />construits avec expertise

            </h2>

            <div className="anim-3 max-w-sm">
              <p className="text-[13.5px] text-gray-500 leading-relaxed mb-5">
                INNOV-BTP SARL propose des solutions de construction innovantes et durables,
                alliant équipes qualifiées et technologies modernes pour livrer des projets d&apos;excellence.
              </p>
              <Link href="/contact" className="cta-join">
                <span className="text-[#F5C22A]">↗</span>
                <span>Rejoignez-nous maintenant</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── MOSAIC GRID ── */}
        <div className="max-w-8xl mx-auto px-6 md:px-12 lg:px-16 anim-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" style={{ height: undefined }}>
            <MosaicCard {...cards[0]} />
            <MosaicCard {...cards[1]} />
            <MosaicCard {...cards[2]} className="hidden lg:block" />
            <MosaicCard {...cards[3]} className="hidden lg:block" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Mission;
