import { Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";
import Image from 'next/image';
import Link from "next/link";
import logo from "@/public/logo_white.svg";

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Footer = () => {

  const services = [
    "Études de faisabilité, rentabilité et conseils",
    "Conception et Dimensionnement",
    "Réalisation de travaux génie civil",
    "Réhabilitation et rénovation",
    "Travaux de restructuration",
    "Montage des offres et dossiers d'appels d'offres",
    "Aménagement intérieur et extérieur",
    "Ameublement / Équipement",
  ];

  const navLinks = [
    { label: "Accueil", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projets", href: "/projet" },
    { label: "Galerie", href: "/galerie" },
    { label: "Blog", href: "/blog" },
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
  ];

  const socials = [
    { label: "Facebook", icon: FacebookIcon, href: "https://web.facebook.com/p/Innov-BTP-100063584620892/" },
    { label: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/innov_btp_2019/" },
    { label: "WhatsApp", icon: MessageCircle, href: "https://wa.me/237655118623?text=Salut%20je%20viens%20du%20site%20web%20innov-btp.com%20et%20j%27aimerai%20avoir%20plus%20d%27information" },
  ];

  return (
    <>
      <style>{`
        .ftr-link { position: relative; transition: color 0.22s ease; }
        .ftr-link::after { content: ''; position: absolute; left: 0; bottom: -1px; width: 0; height: 1px; background: #4DB848; transition: width 0.25s ease; }
        .ftr-link:hover::after { width: 100%; }
        .social-btn { transition: background 0.25s, border-color 0.25s, color 0.25s, transform 0.25s; }
        .social-btn:hover { border-color: #4DB848 !important; color: #4DB848 !important; transform: translateY(-2px); background: rgba(77,184,72,0.08) !important; }
        .badge-item { transition: border-color 0.22s, color 0.22s; }
        .badge-item:hover { border-color: rgba(77,184,72,0.6) !important; color: #4DB848 !important; }
        .nav-line { transition: width 0.25s ease, background 0.25s ease; }
        a:hover .nav-line { width: 16px !important; background: #4DB848 !important; }
        .contact-icon-box { background: rgba(77,184,72,0.08); border: 1px solid rgba(77,184,72,0.18); color: rgba(77,184,72,0.8); }
        .dot-texture { background-image: radial-gradient(circle, rgba(77,184,72,1) 1px, transparent 1px); background-size: 28px 28px; }
      `}</style>

      <footer className="relative bg-[#0D1B2A] text-white overflow-hidden">

        {/* Top gradient border */}
        <div className="h-0.5 w-full bg-linear-to-r from-transparent via-[rgba(77,184,72,0.7)] to-transparent" />

        {/* Dot texture */}
        <div className="dot-texture absolute inset-0 pointer-events-none opacity-[0.025]" />

        {/* Hazes */}
        <div className="absolute left-0 top-0 h-100 w-100 pointer-events-none bg-[radial-gradient(circle,rgba(45,122,45,0.12)_0%,transparent_70%)]" />
        <div className="absolute right-0 bottom-0 h-87.5 w-87.5 pointer-events-none bg-[radial-gradient(circle,rgba(245,194,42,0.07)_0%,transparent_70%)]" />

        <div className="relative max-w-350 mx-auto px-4 lg:px-6 pt-12 pb-6">

          {/* ── MAIN GRID ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 mb-10">

            {/* Brand block */}
            <div className="lg:col-span-4">
              <div className="mb-4">
                <span className="text-[12px] tracking-[0.35em] uppercase font-medium text-[rgba(77,184,72,0.7)]">
                  Agence de construction
                </span>
              </div>

              <Image
                src={logo}
                alt="INNOV-BTP"
                className="h-24 w-24 object-contain rounded-xl mb-4"
                height={96}
                width={96}
              />

              {/* Separator */}
              <div className="mb-3 flex items-center gap-3">
                <div className="h-px w-10 bg-linear-to-r from-[#4DB848] to-transparent" />
                <div className="h-1 w-1 rounded-full bg-[#4DB848]" />
              </div>

              <p className="text-[13.5px] leading-[1.8] mb-5 max-w-xs text-white/80">
                Entreprise de construction innovante en bâtiment et travaux publics.
                Qualité, rigueur et innovation au service de vos projets.
              </p>

              {/* Socials */}
              <div className="flex gap-2.5">
                {socials.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="social-btn w-9 h-9 flex items-center justify-center rounded-[10px] border border-[rgba(255,255,255,0.08)] text-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.03)]"
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>


            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="text-[12px] tracking-[0.28em] uppercase font-semibold mb-3 text-[#4DB848]">
                Nos Services
              </h4>
              <ul className="space-y-2.5">
                {services.map((item) => (
                  <li key={item}>
                    <a href="/services" className="ftr-link flex items-center gap-2.5 text-[13px] text-white/80 hover:text-white">
                      <span className="nav-line inline-block h-px w-3 bg-[rgba(77,184,72,0.4)] shrink-0" />
                      <span className="transition-colors duration-200">{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h4 className="text-[12px] tracking-[0.28em] uppercase font-semibold mb-3 text-[#4DB848]">
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {navLinks.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="ftr-link flex items-center gap-2.5 text-[13px] text-white/80 hover:text-white">
                      <span className="nav-line inline-block h-px w-3 bg-[rgba(77,184,72,0.4)] shrink-0" />
                      <span className="transition-colors duration-200">{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-2">
              <h4 className="text-[12px] tracking-[0.28em] uppercase font-semibold mb-3 text-[#4DB848]">
                Nous contacter
              </h4>

              <ul className="space-y-3">
                {/* Téléphone */}
                <li className="flex items-start gap-3">
                  <div className="contact-icon-box mt-0.5 shrink-0 grid h-7 w-7 place-items-center rounded-lg">
                    <Phone size={13} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="block text-[12px] tracking-widest uppercase mb-0.5 text-white/25">
                      Téléphone
                    </span>
                    <a href="tel:+237673649658" className="ftr-link text-white/80 text-[13px] leading-[1.6] hover:text-[#4DB848] transition-colors duration-200">
                      +237 673 64 96 58
                    </a>
                  </div>
                </li>

                {/* WhatsApp */}
                <li className="flex items-start gap-3">
                  <div className="contact-icon-box mt-0.5 shrink-0 grid h-7 w-7 place-items-center rounded-lg">
                    <MessageCircle size={13} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="block text-[12px] tracking-widest uppercase mb-0.5 text-white/25">
                      WhatsApp
                    </span>
                    <a href="https://wa.me/237655118623?text=Salut%20je%20viens%20du%20site%20web%20innov-btp.com%20et%20j%27aimerai%20avoir%20plus%20d%27information"
                      className="ftr-link text-white/80 text-[13px] leading-[1.6] hover:text-[#4DB848] transition-colors duration-200">
                      +237 655 11 86 23
                    </a>
                  </div>
                </li>

                {/* Email */}
                <li className="flex items-start gap-3">
                  <div className="contact-icon-box mt-0.5 shrink-0 grid h-7 w-7 place-items-center rounded-lg">
                    <Mail size={13} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="block text-[12px] tracking-widest uppercase mb-0.5 text-white/25">
                      Email
                    </span>
                    <a href="mailto:contact@innov-btp.com" className="ftr-link text-white/80 text-[13px] leading-[1.6] hover:text-[#4DB848] transition-colors duration-200 break-all">
                      contact@innov-btp.com
                    </a>
                  </div>
                </li>

                {/* Horaires */}
                <li className="flex items-start gap-3">
                  <div className="contact-icon-box mt-0.5 shrink-0 grid h-7 w-7 place-items-center rounded-lg">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-[12px] tracking-widest uppercase mb-0.5 text-white/25">
                      Horaires
                    </span>
                    <span className="text-white/80 text-[13px] leading-[1.6]">
                      Lun – Sam : 7h30 – 17h30
                    </span>
                  </div>
                </li>
              </ul>

              {/* CTA */}
              <a
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 px-3 py-2.5 text-[11px] font-bold tracking-[0.12em] uppercase rounded-[10px] text-white bg-[#2D7A2D] hover:bg-[#4DB848] shadow-[0_4px_16px_rgba(77,184,72,0.2)] transition-colors duration-200"
              >
                Prendre contact
                <ArrowRight size={13} strokeWidth={2.2} />
              </a>
            </div>
          </div>

          {/* ── BOTTOM BAR ── */}
          <div className="border-t border-[rgba(77,184,72,0.2)] pt-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-3.5 w-[1.5px] rounded-full bg-[rgba(77,184,72,0.5)]" />
                <p className="text-[11.5px] text-white/50">
                  2025 INNOV-BTP SARL — Tous droits réservés.
                </p>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
