"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { articles } from "@/data/blog-data";

const posts = articles.slice(0, 3);

export default function BlogPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const [featured, ...side] = posts;

  return (
    <>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .bp-visible .bp-a1 { animation: slideIn 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .bp-visible .bp-a2 { animation: fadeUp  0.7s cubic-bezier(0.22,1,0.36,1) 0.18s both; }
        .bp-visible .bp-a3 { animation: fadeUp  0.7s cubic-bezier(0.22,1,0.36,1) 0.30s both; }
        .bp-visible .bp-a4 { animation: fadeUp  0.7s cubic-bezier(0.22,1,0.36,1) 0.42s both; }

        /* Featured card */
        .feat-card { position: relative; overflow: hidden; cursor: pointer; }
        .feat-card .feat-img {
          transition: transform 0.6s cubic-bezier(0.22,1,0.36,1);
        }
        .feat-card:hover .feat-img { transform: scale(1.05); }
        .feat-card .feat-bar {
          position: absolute; bottom: 0; left: 0;
          height: 3px; width: 0;
          background: #2EAA2E;
          transition: width 0.45s cubic-bezier(0.22,1,0.36,1);
        }
        .feat-card:hover .feat-bar { width: 100%; }

        /* Side cards */
        .side-card {
          transition: background 0.25s ease;
          position: relative;
        }
        .side-card::before {
          content: '';
          position: absolute; left: 0; top: 0; bottom: 0;
          width: 3px;
          background: #2EAA2E;
          transform: scaleY(0);
          transform-origin: bottom;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .side-card:hover::before { transform: scaleY(1); }
        .side-card:hover { background: rgba(255,255,255,0.05) !important; }

        .side-card .side-arrow {
          transition: transform 0.25s ease, opacity 0.25s ease;
          opacity: 0;
        }
        .side-card:hover .side-arrow { transform: translateX(5px); opacity: 1; }

        /* CTA */
        .blog-cta {
          transition: all 0.3s cubic-bezier(0.22,1,0.36,1);
          position: relative; overflow: hidden;
        }
        .blog-cta::after {
          content: '';
          position: absolute; inset: 0;
          background: #1F7A1F;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .blog-cta:hover::after { transform: scaleX(1); }
        .blog-cta:hover { box-shadow: 0 12px 40px rgba(46,170,46,0.35); }
        .blog-cta span { position: relative; z-index: 1; }

        /* Badge */
        .badge-green { background: #2EAA2E; color: white; }
        .badge-yellow { background: #F5C518; color: #0D1B2A; }
      `}</style>

      <section
        ref={sectionRef}
        className={`relative w-full overflow-hidden ${visible ? "bp-visible" : ""}`}
        style={{ background: "#f4f6f5" }}
      >
        {/* Texture subtile */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg, transparent, transparent 39px,
              rgba(0,0,0,0.6) 39px, rgba(0,0,0,0.6) 40px
            )`,
          }}
        />

        {/* Accent vert top */}
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "#2EAA2E" }} />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">

          {/* ── En-tête ── */}
          <div className="bp-a1 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10" style={{ background: "#2EAA2E" }} />
                <span
                  className="text-[10px] font-black uppercase tracking-[0.3em]"
                  style={{ color: "#2EAA2E" }}
                >
                  Blog & Actualités
                </span>
              </div>
              <h2
                className="font-black uppercase leading-none text-[#0D1B2A]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.01em" }}
              >
                Nos conseils &<br />
                <span style={{ color: "#2EAA2E" }}>expertises BTP</span>
              </h2>
            </div>

            <Link
              href="/blog"
              className="blog-cta shrink-0 hidden sm:inline-flex items-center gap-3 px-6 py-3 text-white text-[11px] font-black uppercase tracking-[0.18em]"
              style={{ background: "#2EAA2E", letterSpacing: "0.18em" }}
            >
              <span>Tous les articles</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3.5 h-3.5 relative z-10">
                <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* ── Layout magazine ── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 border border-[#1A2B5F]/12 bg-white">

            {/* ── Featured (grande carte) ── */}
            <Link
              href={`/blog/${featured.slug}`}
              className="bp-a2 feat-card lg:col-span-3 block border-r border-[#1A2B5F]/12"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: "280px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="feat-img w-full h-full object-cover"
                />
                {/* Gradient */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(13,27,62,0.85) 0%, transparent 55%)" }}
                />
                {/* Numéro */}
                <div
                  className="absolute top-5 left-5 font-black text-[#0D1B2A]/20 leading-none select-none"
                  style={{ fontSize: "5rem" }}
                >
                  01
                </div>
                {/* Badge */}
                <span
                  className={`absolute bottom-5 left-5 text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 ${
                    featured.badge === "Astuce" ? "badge-green" : "badge-yellow"
                  }`}
                >
                  {featured.badge}
                </span>
              </div>

              {/* Contenu */}
              <div className="p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#2EAA2E" }}>
                    {featured.date}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#1A2B5F]/15" />
                  <span className="text-[10px] text-[#0D1B2A]/40">{featured.readTime} de lecture</span>
                </div>

                <h3
                  className="font-black text-[#0D1B2A] leading-tight mb-4"
                  style={{ fontSize: "clamp(1.1rem, 2vw, 1.45rem)" }}
                >
                  {featured.title}
                </h3>

                <p className="text-[12.5px] text-[#0D1B2A]/50 leading-relaxed line-clamp-3 mb-6">
                  {featured.excerpt}
                </p>

                <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest" style={{ color: "#2EAA2E" }}>
                  <span>Lire l&apos;article</span>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3 h-3">
                    <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Barre verte hover bottom */}
              <div className="feat-bar" />
            </Link>

            {/* ── Side cards ── */}
            <div className="lg:col-span-2 flex flex-col">
              {side.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className={`side-card bp-a${i + 3} flex flex-col flex-1 p-6 md:p-8 pl-8 ${
                    i === 0 ? "border-b border-[#1A2B5F]/12" : ""
                  }`}
                >
                  {/* Numéro + badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="font-black text-[#0D1B2A]/10 leading-none select-none"
                      style={{ fontSize: "2.5rem" }}
                    >
                      0{i + 2}
                    </span>
                    <span
                      className={`text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 ${
                        post.badge === "Astuce" ? "badge-green" : "badge-yellow"
                      }`}
                    >
                      {post.badge}
                    </span>
                  </div>

                  {/* Image miniature */}
                  <div className="relative overflow-hidden mb-5" style={{ height: "110px" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      style={{ transition: "transform 0.4s ease" }}
                    />
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase" style={{ color: "#2EAA2E" }}>
                      {post.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#1A2B5F]/15" />
                    <span className="text-[10px] text-[#0D1B2A]/40">{post.readTime}</span>
                  </div>

                  <h3
                    className="font-black text-[#0D1B2A] leading-tight flex-1 mb-4"
                    style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)" }}
                  >
                    {post.title}
                  </h3>

                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest" style={{ color: "#2EAA2E" }}>
                    <span>Lire</span>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-2.5 h-2.5 side-arrow">
                      <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA mobile */}
          <div className="mt-8 flex justify-center sm:hidden">
            <Link
              href="/blog"
              className="blog-cta inline-flex items-center gap-3 px-8 py-4 text-white text-[11px] font-black uppercase tracking-[0.18em]"
              style={{ background: "#2EAA2E" }}
            >
              <span>Tous les articles</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3.5 h-3.5 relative z-10">
                <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}
