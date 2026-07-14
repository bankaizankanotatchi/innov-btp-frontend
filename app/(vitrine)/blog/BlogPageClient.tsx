"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { articles } from "@/data/blog-data";

// Couleurs INNOV-BTP
const colors = {
  green: "#2EAA2E",
  greenDark: "#1F7A1F",
  gold: "#F5C518",
  navy: "#1A2B5F",
  white: "#FFFFFF",
  bgLight: "#F4F7F9",
  textDark: "#0F172A",
};

const astuces = articles.filter((a) => a.badge === "Astuce");
const connaissances = articles.filter((a) => a.badge === "Construction");

function useInView(ref: React.RefObject<Element | null>, threshold = 0.1) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function ArticleCard({
  article,
  index,
  visible,
  featured = false,
}: {
  article: (typeof articles)[0];
  index: number;
  visible: boolean;
  featured?: boolean;
}) {
  const isAstuce = article.badge === "Astuce";

  return (
    <Link
      href={`/blog/${article.slug}`}
      className={`group flex flex-col rounded-2xl overflow-hidden border bg-white
        transition-all duration-500 ease-out cursor-pointer
        hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(46,170,46,0.12)]
        border-[#2EAA2E]/10 shadow-[0_6px_24px_rgba(26,43,95,0.06)]
        ${featured ? "lg:flex-row lg:col-span-2" : ""}
      `}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.65s ease ${index * 0.1}s, transform 0.65s ease ${index * 0.1}s, box-shadow 0.4s ease, translate 0.4s ease`,
      }}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${featured ? "lg:w-1/2 h-56 lg:h-auto" : "h-48"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#1A2B5F]/55 via-transparent to-transparent" />

        {/* Badge */}
        <span
          className={`absolute top-4 left-4 text-[12px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full
            ${isAstuce ? "bg-[#F5C518] text-[#0F172A]" : "bg-[#2EAA2E] text-white"}`}
        >
          {article.badge}
        </span>

        {/* Read time chip */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="white"
            strokeWidth={1.5}
            className="w-3 h-3"
          >
            <circle cx="8" cy="8" r="6" />
            <path d="M8 5v3l2 1.5" strokeLinecap="round" />
          </svg>
          <span className="text-[12px] text-white font-medium">
            {article.readTime}
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className={`flex flex-col flex-1 p-6 ${featured ? "lg:p-8" : ""}`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[11px] text-[#F5C518] font-semibold uppercase tracking-wider">
            {article.date}
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="text-[11px] text-gray-400">{article.author}</span>
        </div>

        <h3
          className={`font-bold text-[#0F172A] leading-snug mb-3
            ${featured ? "text-lg lg:text-xl" : "text-sm"}`}
        >
          {article.title}
        </h3>

        <p className="text-xs text-gray-500 font-light leading-relaxed flex-1">
          {article.excerpt}
        </p>

        {/* Footer card */}
        <div className="mt-5 pt-4 border-t border-[#2EAA2E]/08 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#2EAA2E] uppercase tracking-wider">
            Lire l&apos;article
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1.5"
            >
              <path
                d="M3 8h10M8 3l5 5-5 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center
              ${isAstuce ? "bg-[#F5C518]/15" : "bg-[#2EAA2E]/10"}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke={isAstuce ? "#F5C518" : "#2EAA2E"}
              strokeWidth={1.8}
              className="w-3.5 h-3.5"
            >
              {isAstuce ? (
                <path
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPageClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const astucesRef = useRef<HTMLDivElement>(null);
  const connRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [heroVisible, setHeroVisible] = useState(false);
  const astucesVisible = useInView(astucesRef, 0.08);
  const connVisible = useInView(connRef, 0.08);
  const ctaVisible = useInView(ctaRef, 0.15);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes shimmerGold {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes lineExpand {
          from { width: 0; }
          to   { width: 64px; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes kenburns {
          0%   { transform: scale(1.06) translate(0%,0%); }
          50%  { transform: scale(1.11) translate(-1%,-0.8%); }
          100% { transform: scale(1.06) translate(0%,0%); }
        }

        .hero-img { animation: kenburns 20s ease-in-out infinite; }

        .hero-visible .h-anim-1 { animation: fadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .hero-visible .h-anim-2 { animation: fadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.3s  both; }
        .hero-visible .h-anim-3 { animation: fadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .hero-visible .h-anim-4 { animation: fadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.6s  both; }
        .hero-visible .line-anim { animation: lineExpand 1s cubic-bezier(0.22,1,0.36,1) 0.5s both; }
        .hero-visible .fade-anim { animation: fadeIn 1.4s ease 0.05s both; }

        .gold-shimmer {
          background: linear-gradient(90deg, #F5C518 0%, #FFE484 40%, #F5C518 60%, #D4A800 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerGold 4s linear infinite;
        }

        .float-icon { animation: float 6s ease-in-out infinite; }

        .section-line {
          height: 3px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #F5C518, #2EAA2E);
          width: 56px;
        }

        .group:hover .scale-108 { transform: scale(1.08); }
        .scale-108 { transform: scale(1); }

        .filter-btn {
          transition: all 0.3s ease;
        }
        .filter-btn:hover { transform: translateY(-2px); }
      `}</style>

      {/* ── HERO ── */}
      <div
        ref={heroRef}
        className={`relative w-full h-[60vh] md:h-[70vh] overflow-hidden ${heroVisible ? "hero-visible" : ""}`}
      >
        {/* BG */}
        <div className="absolute inset-0 fade-anim">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/blog_hero.png"
            alt="Blog INNOV-BTP"
            className="hero-img w-full h-full object-cover"
          />
        </div>
        {/* Gradient avec les couleurs INNOV-BTP */}
        <div className="absolute inset-0 bg-linear-to-br from-[#1A2B5F]/85 via-[#2EAA2E]/50 to-[#1A2B5F]/70" />

        {/* Pattern hexagonal décoratif */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 20V50L30 65L5 50V20z' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E\")",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Contenu hero */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          {/* Label */}
          <div className="h-anim-2 mt-8 flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#F5C518]" />
            <span className="gold-shimmer text-xs font-semibold uppercase tracking-[0.22em]">
              Construction & Expertise BTP
            </span>
            <div className="w-8 h-px bg-[#F5C518]" />
          </div>

          {/* Titre */}
          <h1
            className="h-anim-3 text-white font-bold leading-tight mb-4"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
            }}
          >
            Blog <span className="gold-shimmer">INNOV-BTP</span>
          </h1>

          {/* Sous-titre */}
          <p className="h-anim-4 text-white/90 text-md md:text-lg font-light max-w-lg leading-relaxed">
            Conseils techniques, innovations et bonnes pratiques pour réussir
            vos projets de construction, optimiser vos chantiers et garantir des
            ouvrages durables.
          </p>
        </div>
      </div>

      {/* ── CORPS ── */}
      <main className="relative bg-[#F4F7F9] pb-20 overflow-hidden">
        {/* Décorations fond */}
        <div className="absolute top-40 right-0 w-96 h-96 rounded-full bg-[#2EAA2E]/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-60 left-0 w-80 h-80 rounded-full bg-[#F5C518]/4 -translate-x-1/3 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          {/* ── SECTION ASTUCES ── */}
          <div ref={astucesRef} className="pt-16 md:pt-20">
            {/* En-tête section */}
            <div
              className="mb-10"
              style={{
                opacity: astucesVisible ? 1 : 0,
                transform: astucesVisible
                  ? "translateY(0)"
                  : "translateY(24px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5C518]/15 flex items-center justify-center float-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F5C518"
                    strokeWidth={1.7}
                    className="w-5 h-5"
                  >
                    <path
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] text-[#F5C518] font-bold uppercase tracking-[0.2em] mb-0.5">
                    {astuces.length} articles
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A]">
                    Astuces <span className="text-[#F5C518]">Pratiques</span>
                  </h2>
                </div>
              </div>
              <div className="section-line ml-14" />
              <p className="mt-3 ml-14 text-sm text-gray-500 font-light max-w-lg">
                Des conseils pratiques pour optimiser vos chantiers, améliorer
                la sécurité et adopter les bonnes méthodes.
              </p>
            </div>

            {/* Grille astuces */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <ArticleCard
                article={astuces[0]}
                index={0}
                visible={astucesVisible}
              />
              {astuces.slice(1).map((article, i) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={i + 1}
                  visible={astucesVisible}
                />
              ))}
            </div>
          </div>

          {/* Séparateur décoratif */}
          <div
            className="my-16 flex items-center gap-4"
            style={{
              opacity: connVisible ? 1 : 0,
              transition: "opacity 0.8s ease",
            }}
          >
            <div className="flex-1 h-px bg-linear-to-r from-transparent via-[#F5C518]/25 to-transparent" />
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#F5C518]/25 bg-white">
              <div className="w-1.5 h-1.5 rounded-full bg-[#F5C518]" />
              <span className="text-[12px] text-gray-400 uppercase tracking-widest font-semibold">
                Savoir-faire
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-[#2EAA2E]" />
            </div>
            <div className="flex-1 h-px bg-linear-to-r from-transparent via-[#2EAA2E]/25 to-transparent" />
          </div>

          {/* ── SECTION CONNAISSANCES BTP ── */}
          <div ref={connRef}>
            {/* En-tête section */}
            <div
              className="mb-10"
              style={{
                opacity: connVisible ? 1 : 0,
                transform: connVisible ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div
                  className="w-10 h-10 rounded-xl bg-[#2EAA2E]/10 flex items-center justify-center float-icon"
                  style={{ animationDelay: "1s" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2EAA2E"
                    strokeWidth={1.7}
                    className="w-5 h-5"
                  >
                    <path
                      d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] text-[#2EAA2E] font-bold uppercase tracking-[0.2em] mb-0.5">
                    {connaissances.length} articles
                  </p>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A]">
                    Savoir-faire{" "}
                    <span className="text-[#2EAA2E]">BTP</span>
                  </h2>
                </div>
              </div>
              <div className="w-14 h-0.5 rounded-full bg-linear-to-r from-[#2EAA2E] to-[#F5C518] ml-14" />
              <p className="mt-3 ml-14 text-sm text-gray-500 font-light max-w-lg">
                Tout ce qu&apos;il faut savoir sur les techniques de
                construction, la gestion de chantier, les normes et les
                innovations dans le BTP au Cameroun.
              </p>
            </div>

            {/* Grille connaissances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {connaissances.map((article, i) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={i}
                  visible={connVisible}
                />
              ))}
            </div>
          </div>

          {/* ── BANDEAU CTA ── */}
          <div
            ref={ctaRef}
            className="mt-16 rounded-2xl bg-[#1A2B5F] overflow-hidden"
            style={{
              opacity: ctaVisible ? 1 : 0,
              transform: ctaVisible ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
              boxShadow: "0 20px 60px rgba(26,43,95,0.25)",
            }}
          >
            {/* Pattern interne */}
            <div className="relative px-8 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 3L37 13V33L20 43L3 33V13z' fill='none' stroke='white' stroke-width='0.8'/%3E%3C/svg%3E\")",
                  backgroundSize: "40px 40px",
                }}
              />

              <div className="relative flex items-center gap-5">
                <div className="hidden shrink-0 w-14 h-14 rounded-2xl bg-[#F5C518]/20 md:flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F5C518"
                    strokeWidth={1.6}
                    className="w-7 h-7"
                  >
                    <path
                      d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-tight">
                    Votre projet de construction mérite le meilleur accompagnement.
                  </p>
                  <p className="text-white/60 text-sm mt-1 font-light max-w-md">
                    Chez INNOV-BTP, nous transformons ces connaissances en
                    actions concrètes pour sécuriser et valoriser vos ouvrages.
                  </p>
                </div>
              </div>

              <div className="relative shrink-0 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#F5C518] text-[#0F172A] text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#F5C518]/30 whitespace-nowrap"
                >
                  Nous contacter
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="w-3.5 h-3.5"
                  >
                    <path
                      d="M3 8h10M8 3l5 5-5 5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-white/25 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:bg-white/10 whitespace-nowrap"
                >
                  Nos services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
