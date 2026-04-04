/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @keyframes kenburns {
          0%   { transform: scale(1.08) translate(0%, 0%); }
          50%  { transform: scale(1.14) translate(-1.5%, -1%); }
          100% { transform: scale(1.08) translate(0%, 0%); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes lineExpand {
          from { width: 0; }
          to   { width: 80px; }
        }
        @keyframes badgePop {
          0%   { opacity: 0; transform: scale(0.8) rotate(-3deg); }
          70%  { transform: scale(1.05) rotate(1deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50%       { transform: translateY(8px); opacity: 0.4; }
        }
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes particleDrift {
          0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
          33%  { transform: translateY(-30px) translateX(15px) scale(1.2); opacity: 1; }
          66%  { transform: translateY(-15px) translateX(-10px) scale(0.8); opacity: 0.4; }
          100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
        }
        @keyframes lineWidth {
          from { width: 0; }
          to { width: 80px; }
        }

        .bg-kenburns { animation: kenburns 18s ease-in-out infinite; }

        .text-animate-1 { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s both; }
        .text-animate-2 { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .text-animate-3 { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.65s both; }
        .text-animate-4 { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.85s both; }
        .text-animate-5 { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) 1.05s both; }

        .line-animate { animation: lineExpand 1s cubic-bezier(0.22,1,0.36,1) 0.9s both; }
        .badge-animate { animation: badgePop 0.8s cubic-bezier(0.34,1.56,0.64,1) 1.3s both; }
        .fade-animate  { animation: fadeIn 1.2s ease 0.1s both; }

        .shimmer-text {
          background: linear-gradient(90deg, #F5C518 0%, #fde68a 30%, #F5C518 50%, #E8B800 80%, #F5C518 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .float-badge { animation: float 5s ease-in-out infinite; }

        .scroll-indicator span { animation: scrollBounce 1.5s ease-in-out infinite; }

        .particle {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .particle-1 { width: 4px; height: 4px; background: #F5C518; top: 20%; left: 15%; animation: particleDrift 7s ease-in-out infinite; }
        .particle-2 { width: 3px; height: 3px; background: #2EAA2E; top: 60%; left: 75%; animation: particleDrift 9s ease-in-out 1s infinite; }
        .particle-3 { width: 5px; height: 5px; background: #F5C518; top: 80%; left: 30%; animation: particleDrift 8s ease-in-out 2s infinite; }
        .particle-4 { width: 2px; height: 2px; background: #2EAA2E; top: 35%; left: 85%; animation: particleDrift 6s ease-in-out 0.5s infinite; }
        .particle-5 { width: 3px; height: 3px; background: white; top: 50%; left: 50%; animation: particleDrift 10s ease-in-out 3s infinite; }

        .cta-btn {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #1F7A1F, #2EAA2E);
          transform: translateX(-100%);
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-btn:hover::before { transform: translateX(0); }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 20px 60px rgba(46,170,46,0.4); }
        .cta-btn span { position: relative; z-index: 1; }

        .btn-fill{
          position:relative;
          overflow:hidden;
        }
        .btn-fill::before{
          content:"";
          position:absolute;
          inset:0;
          background:rgba(245,194,42,0.72);
          transform:scaleX(0);
          transform-origin:left;
          transition:transform .35s ease;
          z-index:0;
        }
        .btn-fill:hover::before{
          transform:scaleX(1);
        }
        .btn-fill span{
          position:relative;
          z-index:1;
          transition:color .3s ease;
        }
        .btn-fill:hover span{
          color:white;
        }

        .cta-outline-btn {
          transition: all 0.4s cubic-bezier(0.22,1,0.36,1);
          position: relative;
          overflow: hidden;
        }
        .cta-outline-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.08);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-outline-btn:hover::after { transform: scaleX(1); }
        .cta-outline-btn:hover { transform: translateY(-2px); border-color: rgba(255,255,255,0.6); }

        .stat-card {
          backdrop-filter: blur(16px);
          transition: transform 0.3s ease, background 0.3s ease;
        }
        .stat-card:hover { transform: translateY(-4px); background: rgba(255,255,255,0.12); }

        .overlay-gradient {
          background: linear-gradient(
            105deg,
            rgba(26,43,95,0.88) 0%,
            rgba(31,122,31,0.45) 40%,
            rgba(10,20,40,0.25) 70%,
            rgba(26,43,95,0.55) 100%
          );
        }

        .noise-overlay {
          position: absolute; inset: 0; pointer-events: none; opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 256px 256px;
        }

        .gold-line {
          height: 2px;
          width: 80px;
          background: #2EAA2E;
        }
      `}</style>

      <section
        ref={heroRef}
        className="relative w-full h-screen overflow-hidden"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {/* BG Image with Ken Burns */}
        <div className="absolute inset-0 fade-animate">
          <img
            src="/images/service_hero.png"
            alt="INNOV-BTP services construction"
            className="w-full h-full object-cover bg-kenburns"
            style={{
              transformOrigin: "center center",
              filter: "brightness(0.88) saturate(1.1)",
            }}
          />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 overlay-gradient" />

        {/* Noise texture */}
        <div className="noise-overlay" />

        {/* Parallax vignette that follows mouse */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
          style={{
            background: `radial-gradient(ellipse 70% 70% at ${50 + mousePos.x * 10}% ${50 + mousePos.y * 10}%, transparent 30%, rgba(5,12,25,0.45) 100%)`,
          }}
        />

        {/* Floating particles */}
        <div className="particle particle-1" />
        <div className="particle particle-2" />
        <div className="particle particle-3" />
        <div className="particle particle-4" />
        <div className="particle particle-5" />

        {/* gradient navbar (comme dans le modèle) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-35"
          style={{
            background:
              "linear-gradient(180deg, rgba(26,43,95,0.95) 0%, rgba(26,43,95,0.6) 40%, rgba(26,43,95,0) 100%)",
          }}
        />

        {/* Main content */}
        <div className="absolute inset-0 flex items-center z-10">
          <div className="w-full pl-8 md:pl-20 lg:pl-32 pr-8 mt-16">
            <div className="max-w-4xl">

              <h1
                className="hero-font text-animate-2 text-white leading-none mb-4"
                style={{ fontSize: "clamp(2rem, 4.5vw, 4.5rem)", fontWeight: 300, lineHeight: 1.0 }}
              >
                Des solutions de construction
                <br />
                <span className="shimmer-text" style={{ fontWeight: 600 }}>
                  pensées pour vos projets.
                </span>
              </h1>

              {/* Ligne verte animée */}
              <div
                className="line-animate h-0.5 mb-7"
                style={{
                  background: "linear-gradient(90deg, #2EAA2E, transparent)",
                  width: "80px",
                }}
              />

              {/* Description */}
              <p
                className="text-animate-3 text-white text-sm md:text-lg lg:text-xl leading-relaxed mb-10 max-w-xl"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, letterSpacing: "0.02em" }}
              >
                De l&apos;étude de faisabilité à la livraison finale, INNOV-BTP SARL
                réunit toutes les expertises nécessaires pour réaliser vos projets
                de construction avec rigueur et innovation.
              </p>

              {/* CTA Buttons */}
              <div className="text-animate-4 flex flex-wrap items-center gap-4">
                <a
                  href="#ServicesGridSection"
                  className="cta-btn rounded-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white cursor-pointer"
                  style={{
                    background: "#2EAA2E",
                    boxShadow: "0 6px 22px rgba(46,170,46,0.4)",
                    letterSpacing: "0.15em",
                  }}
                >
                  <span>Découvrir nos services</span>
                </a>

                <Link
                  href="/contact"
                  className="btn-fill rounded-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                  style={{
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    background: "transparent",
                    letterSpacing: "0.15em",
                  }}
                >
                  <span>Demander un devis</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;