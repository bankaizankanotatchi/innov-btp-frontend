"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

// Données des questions / réponses
const FAQ_ITEMS = [
  {
    question: "Comment démarre un projet de construction avec vous ?",
    answer:
      "Nous commençons par une étude approfondie de votre besoin : type de projet, budget, contraintes techniques et délais. Ensuite, nous vous proposons une solution sur mesure avec un devis détaillé et un planning clair.",
  },
  {
    question: "Quels types de travaux réalisez-vous ?",
    answer:
      "Nous intervenons sur divers projets : construction de bâtiments, rénovation, travaux publics, génie civil et aménagements. Notre équipe s’adapte aux besoins des particuliers, entreprises et institutions.",
  },
  {
    question: "Combien de temps dure un chantier ?",
    answer:
      "La durée dépend de la complexité du projet. Un planning précis est défini dès le départ, avec des étapes claires pour garantir le respect des délais et une exécution maîtrisée.",
  },
  {
    question: "Comment garantissez-vous la qualité des travaux ?",
    answer:
      "Nous utilisons des matériaux certifiés et des équipes qualifiées. Chaque étape du chantier est contrôlée pour assurer la conformité aux normes et la durabilité des ouvrages.",
  },
  {
    question: "Proposez-vous un suivi après la livraison ?",
    answer:
      "Oui, nous assurons un service après livraison incluant des vérifications techniques et une assistance en cas de besoin, afin de garantir la pérennité de votre construction.",
  },
  {
    question: "Est-il possible d’avoir un devis gratuit ?",
    answer:
      "Absolument. Nous proposons une étude et un devis gratuits afin de vous donner une vision claire du coût et des solutions adaptées à votre projet.",
  },
];

const FaqSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  // État pour gérer l'accordéon : on peut ouvrir plusieurs éléments
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]); // premier ouvert par défaut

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

  const toggleItem = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-10 bg-white"
    >
      {/* On réutilise les mêmes animations que dans ProcessSection */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; }
        .faq-item {
          transition: all 0.3s ease;
        }
        .faq-item:hover {
          border-color: #D6AB23;
          box-shadow: 0 10px 30px rgba(214,171,35,0.1);
        }
        .gold-accent { color: #D6AB23; }
        .rotate-180 { transform: rotate(180deg); }
      `}</style>

      <div className="mx-auto max-w-[1000px] px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="fade-up text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
            style={{ letterSpacing: "-0.03em" }}
          >
            Foire aux <span className="gold-accent">questions</span>
          </h2>
          <p className="fade-up text-lg text-gray-600 max-w-2xl mx-auto">
            Retrouvez les réponses aux interrogations les plus courantes.
            Si vous ne trouvez pas la vôtre, contactez-nous directement.
          </p>
        </div>

        {/* Liste des questions */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <div
                key={index}
                className="faq-item fade-up bg-white rounded-lg border border-gray-200 overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Bouton question */}
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-[#D6AB23] focus:ring-opacity-50"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-[#164D86] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                {/* Réponse avec animation de hauteur */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;