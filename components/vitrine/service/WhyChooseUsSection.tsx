"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MapPin,
  FileCheck,
  Users,
  Globe,
} from "lucide-react";

const REASONS = [
  {
    title: "Expertise locale",
    description:
      "Une connaissance approfondie du marché immobilier régional pour vous conseiller au mieux.",
    icon: <MapPin size={32} strokeWidth={1.5} />,
  },
  {
    title: "Transparence totale",
    description:
      "Des honoraires clairs et un accompagnement sans aucune mauvaise surprise.",
    icon: <FileCheck size={32} strokeWidth={1.5} />,
  },
  {
    title: "Accompagnement sur mesure",
    description:
      "Un suivi personnalisé à chaque étape, de la recherche à la signature.",
    icon: <Users size={32} strokeWidth={1.5} />,
  },
  {
    title: "Réseau exclusif",
    description:
      "Accès à des biens et opportunités uniques grâce à notre carnet d'adresses.",
    icon: <Globe size={32} strokeWidth={1.5} />,
  },
];

const WhyChooseUsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white"
    >
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; }
        .reason-card {
          transition: all 0.3s ease;
        }
        .reason-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(22,77,134,0.15);
          border-color: #D6AB23;
        }
        .gold-accent { color: #D6AB23; }
        .icon-blue { color: #164D86; }
      `}</style>

      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="fade-up text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
            style={{ letterSpacing: "-0.03em" }}
          >
            Pourquoi nous <span className="gold-accent">choisir ?</span>
          </h2>
          <p className="fade-up text-lg text-gray-600 max-w-2xl mx-auto">
            Notre engagement : vous offrir un service d&apos;exception, transparent
            et parfaitement adapté à vos objectifs immobiliers.
          </p>
        </div>

        {/* Grille des raisons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {REASONS.map((reason, idx) => (
            <div
              key={idx}
              className="reason-card fade-up bg-white rounded-lg border border-gray-200 p-6 text-center h-full flex flex-col"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Icône */}
              <div className="mb-4 flex justify-center icon-blue">
                {reason.icon}
              </div>

              {/* Titre */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;