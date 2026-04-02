import React from "react";

type Testimonial = {
  name: string;
  city: string;
  rating: number;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Brice N.",
    city: "Douala",
    rating: 5,
    quote:
      "Service très professionnel. L’équipe a su sécuriser la transaction et nous accompagner dans chaque étape, avec une communication claire.",
  },
  {
    name: "Estelle M.",
    city: "Yaoundé",
    rating: 4,
    quote:
      "J’ai particulièrement apprécié la transparence et la réactivité. Les démarches administratives ont été prises en charge rapidement et proprement.",
  },
  {
    name: "Kévin T.",
    city: "Bafoussam",
    rating: 4,
    quote:
      "Une équipe fiable et organisée. De la visite à la signature, tout a été simple. Je recommande Innov‑Immo pour un accompagnement serein.",
  },
    {
    name: 'Pierre M.',
    city: 'Douala',
    rating: 4,
    quote:
      'Innov-Immo m\'a accompagné dans l\'acquisition de mon terrain à Japoma avec un professionnalisme remarquable. Toutes les démarches ont été gérées avec transparence et efficacité.',

  },
  {
    name: 'Marie-Claire',
    city: 'Douala',
    rating: 5,
    quote:
      'Un service de gestion locative impeccable. Mon bien est géré avec le plus grand soin et les revenus arrivent ponctuellement. Je recommande vivement Innov-Immo.',

  },
  {
    name: 'Patrice F.',
    city: 'Yaoundé',
    rating: 5,
    quote:
      'L\'équipe d\'Innov-Immo a une parfaite connaissance du marché immobilier de Douala. Leur expertise m\'a permis de faire un investissement rentable et sécurisé.',
  
  },
];

const Customer = () => {
  return (
    <section className="relative bg-white py-6 lg:py-12">
      <style>{`
        @keyframes testimonialsMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .testimonials-track {
          animation: testimonialsMarquee 12s linear infinite;
        }
        .testimonials-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      {/* Fine séparation dorée */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(214,171,35,0.25), transparent)",
        }}
      />

        <div className="mx-auto max-w-500 px-2">
          <div className="mx-auto max-w-3xl text-center">
            <p
              className="text-xs md:text-md lg:text-lg font-semibold uppercase tracking-[0.22em]"
              style={{ color: "#D6AB23" }}
            >
              Témoignages
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,3rem)] font-semibold tracking-[-0.02em] text-[#0d1b2e]">
              Ce que nos clients disent de nous
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-gray-600">
              Notre priorité: des transactions sécurisées, un accompagnement clair
              et des résultats concrets à chaque étape de votre projet immobilier.
            </p>
          </div>

          <div className="mt-12 overflow-x-hidden overflow-y-visible">
            <div className="testimonials-track flex gap-7">
              {[...Array(2)].map((_, loopIndex) =>
                TESTIMONIALS.map((t) => (
                  <article
                    key={`${t.name}-${loopIndex}`}
                    className="min-w-65 max-w-sm rounded-[22px] border bg-white p-6 transition-transform duration-300 hover:-translate-y-1.5"
                    style={{
                      borderColor: "rgba(22,77,134,0.10)",
                      boxShadow: "0 18px 55px rgba(10,20,45,0.06)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-white"
                          style={{
                            background:
                              "linear-gradient(135deg, #164D86, #1b5fa5)",
                            boxShadow: "0 12px 28px rgba(22,77,134,0.18)",
                          }}
                        >
                          {t.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#0d1b2e]">
                            {t.name}
                          </p>
                          <p className="text-xs text-gray-500">{t.city}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg
                            key={i}
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill={
                              i < t.rating ? "#D6AB23" : "rgba(214,171,35,0.20)"
                            }
                            aria-hidden="true"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <span
                        className="text-4xl font-bold leading-none"
                        style={{ color: "rgba(214,171,35,0.65)" }}
                      >
                        “
                      </span>
                      <p className="-mt-2 text-[13px] leading-relaxed text-gray-600">
                        {t.quote}
                      </p>
                    </div>
                  </article>
                ))
              )}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Customer;
