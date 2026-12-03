"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export interface GalerieItem {
  key: string;
  src: string;
  title: string;
  category: string;
  description?: string | null;
  project?: { id: number; name: string } | null;
}

const ALL = "Tous";

export default function GalerieGrid({
  items,
  showFilters = true,
  emptyMessage = "La galerie sera bientôt alimentée.",
}: {
  items: GalerieItem[];
  showFilters?: boolean;
  emptyMessage?: string;
}) {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of items) counts.set(it.category, (counts.get(it.category) ?? 0) + 1);
    return [[ALL, items.length] as const, ...Array.from(counts.entries())];
  }, [items]);

  const filtered = useMemo(
    () => (activeCategory === ALL ? items : items.filter((i) => i.category === activeCategory)),
    [items, activeCategory]
  );

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const step = useCallback(
    (dir: 1 | -1) =>
      setLightboxIndex((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, step]);

  if (items.length === 0) {
    return (
      <section className="bg-white py-24">
        <p className="text-center text-gray-500 text-sm max-w-md mx-auto px-6">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-450 p-4">
        {showFilters && categories.length > 2 && (
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map(([cat, count]) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  activeCategory === cat
                    ? "bg-[#164D86] text-white"
                    : "border border-gray-200 text-gray-500 hover:border-[#164D86]"
                }`}
              >
                {cat} ({count})
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4"
          >
            {filtered.map((item, index) => (
              <motion.div
                key={item.key}
                className="mb-4 break-inside-avoid"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 12) * 0.03 }}
              >
                <div className="relative overflow-hidden rounded-lg shadow-xl group">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="block w-full cursor-zoom-in"
                    aria-label={`Agrandir : ${item.title || item.category}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title || item.category}
                      width={900}
                      height={700}
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition">
                      <div className="absolute bottom-0 p-4 text-left">
                        <span className="block text-xs text-yellow-400 uppercase">{item.category}</span>
                        {item.title && <span className="block text-sm text-white font-semibold">{item.title}</span>}
                      </div>
                    </div>
                  </button>

                  {item.project && (
                    <Link
                      href={`/projet/${item.project.id}`}
                      className="absolute top-3 left-3 max-w-[85%] truncate text-[11px] font-bold uppercase tracking-wide bg-[#F5C22A] text-[#0D1B2A] px-2.5 py-1 rounded-full shadow hover:bg-white transition-colors"
                      title={`Voir le projet ${item.project.name}`}
                    >
                      {item.project.name}
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="relative max-w-6xl w-full"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.title || current.category}
                width={1600}
                height={1200}
                sizes="100vw"
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <div className="mt-3 text-white">
                {current.title && <p className="font-semibold">{current.title}</p>}
                {current.description && <p className="text-sm text-white/70">{current.description}</p>}
                {current.project && (
                  <Link href={`/projet/${current.project.id}`} className="text-sm text-[#F5C22A] underline underline-offset-4">
                    Voir le projet « {current.project.name} »
                  </Link>
                )}
              </div>

              <button className="absolute -top-2 right-0 text-white text-3xl p-2" onClick={() => setLightboxIndex(null)} aria-label="Fermer">
                ✕
              </button>
              {filtered.length > 1 && (
                <>
                  <button onClick={() => step(-1)} aria-label="Photo précédente"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl">
                    ‹
                  </button>
                  <button onClick={() => step(1)} aria-label="Photo suivante"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl">
                    ›
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
