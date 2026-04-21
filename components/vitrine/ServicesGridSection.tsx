'use client'

import Link from 'next/link'

// ── Data exports (utilisées dans d'autres composants) ─────────────────────────
export interface Service {
  id: number
  titre: string
  description: string
  icon: string
  photos: [string, string]
}

export const services: Service[] = [
  {
    id: 1,
    titre: 'Études de faisabilité',
    description: 'Études de faisabilité, rentabilité et conseils pour garantir la viabilité de vos projets de construction.',
    icon: 'document',
    photos: ['/images/image_acceuil1.png', '/images/image_acceuil2.png'],
  },
  {
    id: 2,
    titre: 'Conception et Dimensionnement',
    description: 'Conception architecturale et dimensionnement technique pour des structures solides et durables.',
    icon: 'building',
    photos: ['/images/image_acceuil2.png', '/images/image_acceuil3.png'],
  },
  {
    id: 3,
    titre: 'Réalisation Génie Civil',
    description: 'Réalisation de travaux de génie civil avec rigueur et respect des délais impartis.',
    icon: 'crane',
    photos: ['/images/image_acceuil3.png', '/images/image_acceuil4.png'],
  },
  {
    id: 4,
    titre: 'Réhabilitation & Rénovation',
    description: 'Réhabilitation, rénovation et travaux de restructuration pour redonner vie à vos bâtiments.',
    icon: 'tools',
    photos: ['/images/image_acceuil4.png', '/images/image_acceuil1.png'],
  },
  {
    id: 5,
    titre: "Appels d'Offres",
    description: "Montage des offres et dossiers d'appels d'offres pour maximiser vos chances de succès.",
    icon: 'document',
    photos: ['/images/image_acceuil1.png', '/images/image_acceuil2.png'],
  },
  {
    id: 6,
    titre: 'Aménagement & Équipement',
    description: 'Aménagement intérieur et extérieur, ameublement et équipement pour des espaces fonctionnels.',
    icon: 'home',
    photos: ['/images/image_acceuil2.png', '/images/image_acceuil3.png'],
  },
]

export const servicesM: Service[] = services.slice(0, 3)

// ── Composant principal ────────────────────────────────────────────────────────
export default function ServicesSection() {
  return (
    <section
      id="ServicesGridSection"
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* ── GAUCHE : texte ──────────────────────────────────────────────── */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-2 lg:py-12">

          {/* Titre */}
          <h2
            className="text-2xl md:text-5xl font-black leading-none mb-6 uppercase"
            style={{ color: '#1A2B5F', lineHeight: 1.05 }}
          >
            BÂTISSONS VOS RÊVES<br />
            AVEC UNE QUALITÉ<br />
            <span style={{ color: '#2EAA2E' }}>DURABLE</span>
          </h2>

          {/* Description */}
          <p className="text-gray-500 leading-relaxed mb-6 max-w-md">
            INNOV-BTP SARL est une entreprise de construction innovante en bâtiment
            et travaux publics. Nous façonnons chaque projet avec une planification
            rigoureuse, une exécution précise et une expertise dédiée pour créer
            des espaces qui favorisent une croissance durable en Afrique.
          </p>

          {/* Lien CTA */}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-black text-sm uppercase tracking-widest mb-10 group"
            style={{ color: '#1A2B5F', letterSpacing: '0.15em' }}
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <path d="M3 13L13 3M7 3h6v6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            DÉCOUVRIR NOS SERVICES
          </Link>

          {/* Séparateur */}
          <div className="h-px w-full mb-10" style={{ background: '#e5e7eb' }} />

          {/* Deux features */}
          <div className="grid grid-cols-2 gap-8">

            {/* Feature 1 */}
            <div>
              <div className="mb-4" style={{ color: '#F5C518' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-10 h-10">
                  <path
                    d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3
                className="font-black text-lg uppercase tracking-widest mb-2"
                style={{ color: '#1A2B5F', letterSpacing: '0.12em' }}
              >
                EXCELLENCE QUALITÉ
              </h3>
              <p className="text-md text-gray-500 leading-relaxed">
                Chaque projet respecte les plus hauts standards de qualité et de précision de manière constante.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="mb-4" style={{ color: '#F5C518' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-10 h-10">
                  <path
                    d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3
                className="font-black text-lg uppercase tracking-widest mb-2"
                style={{ color: '#1A2B5F', letterSpacing: '0.12em' }}
              >
                PARTENARIAT DE CONFIANCE
              </h3>
              <p className="text-md text-gray-500 leading-relaxed">
                Nous accompagnons nos clients avec un service fiable et une communication claire à chaque étape.
              </p>
            </div>

          
          </div>
        </div>

        {/* ── DROITE : image + carte stats ─────────────────────────────────── */}
        <div className="relative min-h-120 lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/image_acceuil.png"
            alt="Chantier INNOV-BTP"
            className="w-full h-full object-cover"
            style={{ minHeight: '480px' }}
          />

          {/* Overlay sombre léger */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(26,43,95,0.15) 0%, rgba(26,43,95,0.35) 100%)',
            }}
          />

          {/* Carte statistique */}
          <div
            className="absolute bottom-8 left-8 p-8"
            style={{ background: '#2EAA2E', width: '260px' }}
          >
            <div
              className="font-black text-white leading-none"
              style={{ fontSize: '4rem' }}
            >
              5+
            </div>
            <div
              className="font-black text-white text-lg uppercase tracking-widest mt-2"
              style={{ letterSpacing: '0.12em' }}
            >
              ANS D&apos;EXPÉRIENCE
            </div>
            <p className="text-white/80 text-md mt-3 leading-relaxed">
              Des années d&apos;expertise au service de la construction innovante en Afrique.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
