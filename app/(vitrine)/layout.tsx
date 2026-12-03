/* eslint-disable prefer-const */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from 'next/image';
import Footer from "@/components/vitrine/Footer";

const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projets", href: "/projet" },
  { label: "Galerie", href: "/galerie" },
  { label: "Quincaillerie", href: "/quincaillerie" },
  { label: "Blog", href: "/blog" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [closing, setClosing] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const isProductDetailPage = pathname.startsWith("/quincaillerie/") && pathname !== "/quincaillerie";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(isProductDetailPage || y > 20);
      setShowScrollTop(y > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, isProductDetailPage]);

  useEffect(() => {
    if (!wasOpenRef.current) return;
    let t: ReturnType<typeof setTimeout>;
    setClosing(true);
    t = setTimeout(() => {
      setOpen(false);
      setClosing(false);
      wasOpenRef.current = false;
    }, 380);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleClose = () => {
    if (!open) return;
    wasOpenRef.current = true;
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
      wasOpenRef.current = false;
    }, 380);
  };

  const handleToggle = () => {
    if (open) handleClose();
    else { wasOpenRef.current = true; setOpen(true); }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <style>{`
        /* ── Navbar fixe avec transition ── */
        .navbar-wrapper {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          transition: all 0.5s cubic-bezier(0.22,1,0.36,1);
          background: transparent;
          backdrop-filter: none;
          box-shadow: none;
        }
        
        .navbar-wrapper.scrolled {
          background: white;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
        }

        .navbar-wrapper.no-shadow {
          box-shadow: none !important;
          border-bottom: 1px solid rgba(22, 77, 134, 0.06) !important;
        }

        /* ── Nav links état normal (sur fond transparent) ── */
        .nav-link {
          position: relative;
          transition: color 0.3s ease;
          color: white;
        }
        .scrolled .nav-link {
          color: #1e293b;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px; left: 0;
          width: 0; height: 1.5px;
          background: #D6AB23;
          transition: width 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link.active { color: #D6AB23; }
        .scrolled .nav-link.active { color: #D6AB23; }
        .nav-link:hover { color: #D6AB23 !important; }

        /* ── Logo ── */
        .logo-white { display: block; }
        .logo-dark { display: none; }
        .scrolled .logo-white { display: none; }
        .scrolled .logo-dark { display: block; }

        /* ── Bouton WhatsApp ── */
        .whatsapp-btn {
          background: #D6AB23;
          color: #0a1428;
          transition: all 0.3s ease;
        }
        .scrolled .whatsapp-btn {
          background: #164D86;
          color: white;
        }
        .whatsapp-btn:hover {
          opacity: 0.9;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(214,171,35,0.25);
        }
        .scrolled .whatsapp-btn:hover {
          box-shadow: 0 4px 20px rgba(22,77,134,0.25);
        }

        /* ── Hamburger ── */
        .burger-bar {
          display: block;
          width: 100%;
          height: 2px;
          border-radius: 2px;
          background: white;
          transform-origin: center;
          transition: transform 0.38s cubic-bezier(0.22,1,0.36,1),
                      opacity 0.25s ease,
                      background 0.3s ease;
        }
        .scrolled .burger-bar {
          background: #164D86;
        }
        .burger-open .bar-top { transform: translateY(8px) rotate(45deg); }
        .burger-open .bar-mid { opacity: 0; transform: scaleX(0); }
        .burger-open .bar-bot { transform: translateY(-8px) rotate(-45deg); }

        /* ── Mobile menu ── */
        .mobile-menu {
          animation: menuSlideIn 0.38s cubic-bezier(0.22,1,0.36,1) both;
        }
        .mobile-menu.closing {
          animation: menuSlideOut 0.38s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes menuSlideIn {
          from { opacity: 0; transform: translateX(100%); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes menuSlideOut {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(100%); }
        }
        .mobile-nav-item {
          opacity: 0;
          transform: translateX(24px);
          animation: mobileItemIn 0.4s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes mobileItemIn {
          to { opacity: 1; transform: translateX(0); }
        }

        /* ── Shimmer logo ── */
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .logo-dash-dark {
          background: linear-gradient(90deg, #b8921c 0%, #D6AB23 40%, #b8921c 60%, #8a6d10 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3.5s linear infinite;
        }

        /* ── Mobile links ── */
        .mobile-link-item {
          position: relative;
          transition: color 0.2s ease, padding-left 0.25s ease;
        }
        .mobile-link-item::before {
          content: '';
          position: absolute;
          left: 0; top: 50%;
          transform: translateY(-50%) scaleY(0);
          width: 3px; height: 55%;
          background: #D6AB23;
          border-radius: 2px;
          transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
        }
        .mobile-link-item:hover::before,
        .mobile-link-item.active-mobile::before { transform: translateY(-50%) scaleY(1); }
        .mobile-link-item:hover { color: #164D86 !important; padding-left: 14px; }
        .mobile-link-item.active-mobile { color: #164D86 !important; padding-left: 14px; }

        /* ── Scroll-to-top ── */
        .scroll-top-btn {
          position: fixed;
          bottom: 32px;
          right: 28px;
          z-index: 60;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #164D86;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 28px rgba(22,77,134,0.4);
          transition: opacity 0.35s ease,
                      transform 0.45s cubic-bezier(0.34,1.56,0.64,1),
                      box-shadow 0.3s ease,
                      background 0.3s ease;
        }
        .scroll-top-btn.btn-visible {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
        .scroll-top-btn.btn-hidden {
          opacity: 0;
          transform: scale(0.6) translateY(20px);
          pointer-events: none;
        }
        .scroll-top-btn:hover {
          background: #1a5fa0;
          transform: scale(1.1) translateY(-3px);
          box-shadow: 0 14px 36px rgba(22,77,134,0.5);
        }
        /* Anneau doré tournant */
        .scroll-top-btn::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: #D6AB23;
          border-right-color: rgba(214,171,35,0.3);
          animation: ringRotate 2s linear infinite;
        }
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <header className={`navbar-wrapper ${scrolled ? "scrolled" : ""} ${isProductDetailPage ? "no-shadow" : ""}`}>
        <div className="max-w-8xl mx-auto px-6 md:px-20">
          <div className="flex items-center justify-between">

           {/* Logo - alterne entre blanc et sombre */}
            <Link href="/" className="flex items-center select-none">
              {/* Logo blanc (visible sur fond transparent) */}
              <Image 
                src="/logo_white.svg" 
                alt="logo" 
                className="logo-white h-20 w-20 transition-all duration-300" 
                height={100} 
                width={100} 
              />
              {/* Logo sombre (visible sur fond blanc) */}
              <Image 
                src="/logo.svg" 
                alt="logo" 
                className="logo-dark h-20 w-20 transition-all duration-300" 
                height={100} 
                width={100} 
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-sm font-medium uppercase ${isActive(link.href) ? "active" : ""}`}
                  style={{ letterSpacing: "0.13em" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
             <a
              href="https://wa.me/237655118623?text=Salut%20je%20viens%20du%20site%20web%20innov-btp.com%20et%20j%27aimerai%20avoir%20plus%20d%27information"
              className="whatsapp-btn hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-semibold uppercase transition-all duration-300 hover:-translate-y-0.5"
              style={{ letterSpacing: "0.12em" }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
             655 11 86 23
            </a>

            {/* Hamburger */}
            <button
              onClick={handleToggle}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className={`lg:hidden flex flex-col justify-between w-7 h-5 focus:outline-none relative z-60 ${open ? "burger-open" : ""}`}
            >
              <span className="burger-bar bar-top" />
              <span className="burger-bar bar-mid" />
              <span className="burger-bar bar-bot" />
            </button>
          </div>
        </div>

        {/* Gold separator - s'estompe quand scrolled */}
        <div
          className="mx-6 md:mx-12 transition-opacity duration-300"
          style={{ 
            height: "1px", 
            background: "linear-gradient(90deg, transparent, rgba(214,171,35,0.35), transparent)",
            opacity: scrolled ? 0 : 0.5 
          }}
        />
      </header>

      {/* ── Backdrop mobile ── */}
      {open && (
        <div
          onClick={handleClose}
          className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${closing ? "opacity-0" : "opacity-100"}`}
          style={{ background: "rgba(10,20,45,0.4)", backdropFilter: "blur(3px)" }}
        />
      )}

      {/* ── Menu mobile — FOND BLANC ── */}
      {open && (
        <div
          ref={menuRef}
          className={`mobile-menu ${closing ? "closing" : ""} lg:hidden fixed top-0 right-0 bottom-0 z-50 flex flex-col bg-white`}
          style={{ width: "min(320px, 85vw)", borderLeft: "1px solid rgba(22,77,134,0.1)", boxShadow: "-8px 0 48px rgba(0,0,0,0.14)" }}
        >
          <div className="flex items-center justify-between px-7" style={{ borderBottom: "1px solid rgba(22,77,134,0.07)" }}>
            <Link href="/" onClick={handleClose} className="flex items-center justify-center select-none">
              <Image src="/logo.svg" alt="logo" className="h-28 w-28" height={100} width={100} />
            </Link>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-100"
              style={{ color: "#164D86" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="mx-7 mt-4 mb-5" style={{ height: "2px", background: "linear-gradient(90deg, #D6AB23, #D6AB23 60%, transparent)" }} />

          <nav className="flex-1 px-7 flex flex-col overflow-y-auto">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleClose}
                className={`mobile-nav-item mobile-link-item flex items-center justify-between py-4 text-sm font-medium border-b ${isActive(link.href) ? "active-mobile" : ""}`}
                style={{ borderColor: "rgba(22,77,134,0.07)", color: isActive(link.href) ? "#164D86" : "#4a5568", animationDelay: `${0.04 + i * 0.055}s` }}
              >
                {link.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0" style={{ color: isActive(link.href) ? "#D6AB23" : "#cbd5e0" }}>
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* ── SCROLL TO TOP ── */}
      <button
        onClick={scrollToTop}
        aria-label="Remonter en haut"
        className={`scroll-top-btn ${showScrollTop ? "btn-visible" : "btn-hidden"}`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 19V5M5 12l7-7 7 7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}

function VitrineLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default VitrineLayout;