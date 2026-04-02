"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { articles } from "@/data/blog-data";

export default function ArticleDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [visible, setVisible] = useState(false);

  const article = articles.find((a) => a.slug === slug);
  const others = articles.filter((a) => a.slug !== slug).slice(0, 3);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    window.scrollTo(0, 0);
    return () => clearTimeout(t);
  }, []);

  if (!article) return notFound();

  const isAstuce = article.badge === "Astuce";
  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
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
        @keyframes kenburns {
          0%   { transform: scale(1.05); }
          50%  { transform: scale(1.09) translate(-0.8%, -0.5%); }
          100% { transform: scale(1.05); }
        }
        @keyframes progressBar {
          from { width: 0; }
          to   { width: 100%; }
        }

        .hero-img  { animation: kenburns 18s ease-in-out infinite; }
        .fade-bg   { animation: fadeIn 1.2s ease both; }

        .art-visible .a1 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s both; }
        .art-visible .a2 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.25s both; }
        .art-visible .a3 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.4s both; }
        .art-visible .a4 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.55s both; }
        .art-visible .a5 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.7s both; }

        .gold-shimmer {
          background: linear-gradient(90deg, #D6AB23 0%, #f5d980 40%, #D6AB23 60%, #b8921c 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerGold 4s linear infinite;
        }

        /* Prose styles */
        .article-prose { 
          font-family: 'Georgia', serif; 
          color: #1a2640;
          line-height: 1.85;
        }
        .article-prose p {
          margin-bottom: 1.4rem;
          font-size: 0.975rem;
          font-weight: 300;
          color: #2d3748;
        }
        .article-prose h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #0d1b2e;
          margin-top: 2.4rem;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #D6AB23;
          font-family: 'Cormorant Garamond', Georgia, serif;
          letter-spacing: -0.01em;
        }
        .article-prose strong {
          color: #164D86;
          font-weight: 600;
        }

        .back-btn {
          transition: all 0.3s ease;
        }
        .back-btn:hover { transform: translateX(-4px); }

        .nav-card {
          transition: all 0.35s ease;
        }
        .nav-card:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(22,77,134,0.12); }

        .related-card {
          transition: all 0.35s ease;
        }
        .related-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(22,77,134,0.12); }
        .related-card:hover .related-img { transform: scale(1.06); }
        .related-img { transition: transform 0.5s ease; }
      `}</style>

      <article className={`min-h-screen bg-white ${visible ? "art-visible" : ""}`}>

        {/* ── HERO IMAGE ── */}
        <div className="relative w-full h-[60vh] overflow-hidden">
          <div className="absolute inset-0 fade-bg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={article.title}
              className="hero-img w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-b from-[#0a1428]/70 via-[#0a1428]/45 to-[#0a1428]/85" />

          {/* Contenu hero */}
          <div className="relative z-10 h-full flex flex-col justify-end pb-10 md:pb-14 px-6 md:px-12 lg:px-20 max-w-5xl mx-auto w-full">

            {/* Badge */}
            <div className="a2">
              <span
                className={`inline-block text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full mb-4
                  ${isAstuce ? "bg-[#D6AB23] text-[#0a1428]" : "bg-[#164D86] text-white"}`}
              >
                {article.badge}
              </span>
            </div>

            {/* Titre */}
            <h1
              className="a3 text-white font-bold leading-tight mb-4"
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.6rem)", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {article.title}
            </h1>

            {/* Meta */}
            <div className="a4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#D6AB23] flex items-center justify-center text-[#0a1428] text-[10px] font-bold">
                  II
                </div>
                <span className="text-white/70 text-xs">{article.author}</span>
              </div>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-white/60 text-xs">{article.date}</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <div className="flex items-center gap-1.5">
                <svg viewBox="0 0 16 16" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} className="w-3 h-3">
                  <circle cx="8" cy="8" r="6" />
                  <path d="M8 5v3l2 1.5" strokeLinecap="round" />
                </svg>
                <span className="text-white/60 text-xs">{article.readTime} de lecture</span>
              </div>
            </div>
          </div>

          {/* Ligne dorée bas */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#D6AB23]/40 to-transparent" />
        </div>

        {/* ── CORPS ARTICLE ── */}
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

            {/* ── COLONNE PRINCIPALE ── */}
            <div className="flex-1 min-w-0">

              {/* Retour */}
              <Link
                href="/blog"
                className="a1 back-btn inline-flex items-center gap-2 text-[#164D86] text-xs font-semibold uppercase tracking-wider mb-10 group"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                  <path d="M13 8H3M8 3L3 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Retour au blog
              </Link>

              {/* Excerpt mis en avant */}
              <div className="a2 mb-8 p-5 rounded-xl border-l-4 border-[#D6AB23] bg-[#fafbfd]">
                <p className="text-sm text-[#164D86] font-medium leading-relaxed italic">
                  {article.excerpt}
                </p>
              </div>

              {/* Contenu prose */}
              <div
                className="a3 article-prose"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Tags / signature */}
              <div className="a4 mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#164D86] to-[#2a7bc4] flex items-center justify-center text-white text-xs font-bold shrink-0">
                    II
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0d1b2e]">{article.author}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">Expert Innov-Immo SARL • Douala</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full
                    ${isAstuce ? "bg-[#D6AB23]/15 text-[#b8900f]" : "bg-[#164D86]/10 text-[#164D86]"}`}
                >
                  {article.badge}
                </span>
              </div>

              {/* Navigation prev/next */}
              <div className="a5 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prevArticle ? (
                  <Link
                    href={`/blog/${prevArticle.slug}`}
                    className="nav-card flex items-center gap-3 p-4 rounded-xl border border-[#164D86]/10 bg-white shadow-sm group"
                  >
                    <div className="shrink-0 w-8 h-8 rounded-full bg-[#f8f9fc] flex items-center justify-center">
                      <svg viewBox="0 0 16 16" fill="none" stroke="#164D86" strokeWidth={2} className="w-3.5 h-3.5">
                        <path d="M13 8H3M8 3L3 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Précédent</p>
                      <p className="text-xs font-semibold text-[#0a1428] leading-snug line-clamp-2 group-hover:text-[#164D86] transition-colors">
                        {prevArticle.title}
                      </p>
                    </div>
                  </Link>
                ) : <div />}

                {nextArticle && (
                  <Link
                    href={`/blog/${nextArticle.slug}`}
                    className="nav-card flex items-center gap-3 p-4 rounded-xl border border-[#164D86]/10 bg-white shadow-sm group text-right justify-end sm:col-start-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Suivant</p>
                      <p className="text-xs font-semibold text-[#0a1428] leading-snug line-clamp-2 group-hover:text-[#164D86] transition-colors">
                        {nextArticle.title}
                      </p>
                    </div>
                    <div className="shrink-0 w-8 h-8 rounded-full bg-[#f8f9fc] flex items-center justify-center">
                      <svg viewBox="0 0 16 16" fill="none" stroke="#164D86" strokeWidth={2} className="w-3.5 h-3.5">
                        <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                )}
              </div>
            </div>

            {/* ── SIDEBAR ── */}
            <aside className="lg:w-72 shrink-0 flex flex-col gap-6">

              {/* CTA Innov-Immo */}
              <div className="a2 rounded-2xl bg-[#164D86] p-6 shadow-[0_12px_40px_rgba(22,77,134,0.2)]">
                <div className="w-10 h-10 rounded-xl bg-[#D6AB23]/20 flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#D6AB23" strokeWidth={1.7} className="w-5 h-5">
                    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-sm mb-2 leading-snug">
                  Un projet immobilier en tête ?
                </h3>
                <p className="text-white/60 text-xs font-light leading-relaxed mb-5">
                  Innov-Immo SARL transforme vos connaissances en actions concrètes.
                  Notre équipe est disponible pour vous accompagner.
                </p>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[#D6AB23] text-[#0a1428] text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5"
                >
                  Nous contacter
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3">
                    <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>


              {/* Autres articles */}
              <div className="a4">
                <h4 className="text-xs font-bold text-[#0a1428] uppercase tracking-widest mb-4">
                  Autres articles
                </h4>
                <div className="flex flex-col gap-3">
                  {others.map((a) => (
                    <Link
                      key={a.id}
                      href={`/blog/${a.slug}`}
                      className="related-card flex gap-3 items-start p-3 rounded-xl bg-white border border-[#164D86]/08 shadow-sm"
                    >
                      <div className="shrink-0 w-14 h-14 rounded-lg overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={a.image}
                          alt={a.title}
                          className="related-img w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span
                          className={`text-[9px] font-bold uppercase tracking-wider
                            ${a.badge === "Astuce" ? "text-[#D6AB23]" : "text-[#164D86]"}`}
                        >
                          {a.badge}
                        </span>
                        <p className="text-[11px] font-semibold text-[#0a1428] leading-snug mt-0.5 line-clamp-2">
                          {a.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  href="/blog"
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#164D86] uppercase tracking-wider hover:underline underline-offset-4 transition-all"
                >
                  Voir tous les articles
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3">
                    <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

            </aside>
          </div>
        </div>

        {/* Ligne dorée bas page */}
        <div className="h-px bg-linear-to-r from-transparent via-[#D6AB23]/30 to-transparent" />
      </article>
    </>
  );
}