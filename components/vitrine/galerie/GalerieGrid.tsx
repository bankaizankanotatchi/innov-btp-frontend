"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface GalerieImage {
  src: string;
  alt: string;
  category: string;
}

const CATEGORIES = [
  "Tous",
  "Bâtiments résidentiels",
  "Bâtiments commerciaux & industriels",
  "Rénovation & réhabilitation",
  "Voiries & réseaux divers",
  "Ouvrages d'art",
  "Aménagements extérieurs",
];
const images: GalerieImage[] = [
  { src: "/images/blog_hero.png", alt: "Galerie", category: "Bâtiments résidentiels" },
  { src: "/images/contact_hero.png", alt: "Galerie Immo", category: "Bâtiments résidentiels" },
  { src: "/images/engagement_hero.png", alt: "Galerie Immo 1", category: "Bâtiments commerciaux & industriels" },
  { src: "/images/hero_acceuil.png", alt: "Galerie Immo 2", category: "Bâtiments commerciaux & industriels" },
  { src: "/images/image_acceuil.png", alt: "Galerie Immo 3", category: "Bâtiments commerciaux & industriels" },

  { src: "/images/image_acceuil1.png", alt: "Immo 1", category: "Rénovation & réhabilitation" },
  { src: "/images/image_acceuil2.png", alt: "Immo 2", category: "Rénovation & réhabilitation" },
  { src: "/images/image_acceuil3.png", alt: "Immo 3", category: "Rénovation & réhabilitation" },
  { src: "/images/image_acceuil4.png", alt: "Immo 4", category: "Voiries & réseaux divers" },

  { src: "/images/projet_hero.png", alt: "Terrain 1", category: "Voiries & réseaux divers" },
  { src: "/images/projet.png", alt: "Terrain 2", category: "Voiries & réseaux divers" },
  { src: "/images/projet2.png", alt: "Terrain 3", category: "Voiries & réseaux divers" },

  { src: "/images/projet3.png", alt: "Engin 1", category: "Ouvrages d'art" },
  { src: "/images/projet4.png", alt: "Engin 2", category: "Ouvrages d'art" },
  { src: "/images/projet5.png", alt: "Engin 3", category: "Ouvrages d'art" },

  { src: "/images/projet6.png", alt: "Voiture 1", category: "Aménagements extérieurs" },
  { src: "/images/service_hero.png", alt: "Voiture 2", category: "Aménagements extérieurs" },
];

export default function GalerieGrid() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [lightbox, setLightbox] = useState<GalerieImage | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "Tous") return images;
    return images.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const count = (cat: string) => {
    if (cat === "Tous") return images.length;
    return images.filter((i) => i.category === cat).length;
  };

  return (
    <section className="bg-white min-h-screen">

      <div className="mx-auto max-w-450 p-4">

        {/* FILTRES */}

        <div className="flex flex-wrap justify-center gap-3 mb-8">

          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-[#164D86] text-white"
                  : "border border-gray-200 text-gray-500 hover:border-[#164D86]"
              }`}
            >
              {cat} ({count(cat)})
            </button>
          ))}

        </div>

        {/* GRID PINTEREST */}

        <AnimatePresence mode="wait">

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="
              columns-1
              sm:columns-2
              lg:columns-3
              xl:columns-4
              gap-4
            "
          >

            {filtered.map((image, index) => (

              <motion.div
                key={image.src}
                className="mb-4 cursor-pointer break-inside-avoid"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setLightbox(image)}
              >

                <div className="relative overflow-hidden rounded-lg shadow-xl group">

                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={900}
                    height={700}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* overlay */}

                  <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition">

                    <div className="absolute bottom-0 p-4">

                      <span className="text-xs text-yellow-400 uppercase">
                        {image.category}
                      </span>

                    </div>

                  </div>

                </div>

              </motion.div>

            ))}

          </motion.div>

        </AnimatePresence>

      </div>

      {/* LIGHTBOX FULLSCREEN */}

      <AnimatePresence>

        {lightbox && (

          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >

            <motion.div
              className="relative max-w-6xl w-full"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >

              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1600}
                height={1200}
                className="w-full h-auto rounded-lg"
              />

              <button
                className="absolute top-4 right-4 text-white text-3xl"
                onClick={() => setLightbox(null)}
              >
                ✕
              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}