import React from 'react';
import Link from 'next/link';
import { ImageIcon, Images, MapPin } from 'lucide-react';
import type { Project } from '@/services/project';

/** Coupe proprement au dernier mot pour que toutes les cartes gardent la même hauteur. */
export function truncate(text: string | null | undefined, max: number): string {
  const t = (text ?? '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–-]+$/, '')}…`;
}

export const LIMITS = { client: 40, name: 60, location: 36, description: 110 };

/** Fond pêche du modèle, à poser derrière la grille de cartes. */
export const CARD_BG = 'bg-[#F7D6B5]';
const BROWN = '#9A6A4B';

/**
 * Carte projet façon carte de visite : texte à gauche, photo à droite qui se fond
 * dans le blanc, feuillage beige sur la jonction. Hauteur fixe, textes plafonnés.
 */
export default function ProjectCoverCard({
  project,
  href,
  badge,
  children,
}: {
  project: Project;
  href?: string;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const cover = project.images[0]?.image_url;
  const photos = project.images.length;

  const body = (
    <article className="pcard group relative grid h-64 sm:h-[17rem] grid-cols-[1fr_44%] overflow-hidden bg-white shadow-[0_18px_30px_-18px_rgba(120,72,40,0.45)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_26px_40px_-20px_rgba(120,72,40,0.55)]">
      {/* ── Texte ── */}
      <div className="relative z-20 flex min-w-0 flex-col py-5 pl-5 pr-3 sm:py-6 sm:pl-7">
        {/* Marque */}
        <p className="flex items-center gap-1.5 text-[11px] sm:text-xs" style={{ color: BROWN }}>
          <Flower className="pcard-spin h-4 w-4 shrink-0" />
          <span className="font-light tracking-wide">innov</span>
          <span className="-ml-1 font-semibold italic">btp</span>
        </p>
        {/* Pastilles flottantes */}
        <span aria-hidden="true" className="pcard-float absolute left-[2.6rem] top-[2.6rem] sm:left-[3.2rem] sm:top-[2.9rem] h-3 w-3 rounded-full bg-[#F3DDC8]" />
        <span aria-hidden="true" className="pcard-float-2 absolute left-[1.6rem] top-[3.3rem] sm:left-6 sm:top-[3.6rem] h-2 w-2 rounded-full bg-[#F3DDC8]" />

        <h3 className="mt-8 sm:mt-9 font-serif text-lg sm:text-[1.35rem] leading-tight text-[#7A5A48] line-clamp-2 text-balance">
          {truncate(project.name, LIMITS.name)}
        </h3>
        <p className="mt-0.5 font-serif italic text-[13px] sm:text-sm text-[#8C6A55] truncate">
          {truncate(project.client_name, LIMITS.client) || 'Client privé'}
        </p>

        {project.description?.trim() && (
          <p className="mt-2 text-[11px] sm:text-[11.5px] leading-relaxed text-[#9C8576] line-clamp-2">
            {truncate(project.description, LIMITS.description)}
          </p>
        )}

        <div className="mt-auto space-y-1.5 pt-2">
          {project.location && (
            <Row icon={<MapPin className="h-3 w-3" />}>{truncate(project.location, LIMITS.location)}</Row>
          )}
          <Row icon={<Images className="h-3 w-3" />}>{photos} photo{photos > 1 ? 's' : ''}</Row>
          {children && <div className="pt-1.5">{children}</div>}
        </div>
      </div>

      {/* ── Photo ── */}
      <div className="relative h-full overflow-hidden bg-[#F3DDC8]">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={project.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#9A6A4B]/40">
            <ImageIcon className="h-10 w-10" strokeWidth={1.3} />
          </div>
        )}
        {/* Fondu vers le blanc : bas de la photo et bord gauche */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-white via-white/60 to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white/80 to-transparent" />
        {badge && <div className="absolute right-3 top-3 z-10">{badge}</div>}
      </div>

      {/* Feuillage sur la jonction texte / photo */}
      <Leaves className="pcard-sway pointer-events-none absolute right-[44%] top-1 z-10 h-28 w-20 translate-x-[30%] text-[#EFD5BD]" />
      <Leaves className="pointer-events-none absolute bottom-0 right-[44%] z-10 h-14 w-10 translate-x-1/2 rotate-180 text-[#EFD5BD]/70" />
    </article>
  );

  return (
    <>
      {href ? (
        <Link href={href} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6A4B]">
          {body}
        </Link>
      ) : body}
      <style href="pcard" precedence="default">{CARD_CSS}</style>
    </>
  );
}

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] text-[#8C6A55]">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ background: BROWN }}>
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </p>
  );
}

/** Fleur à 5 pétales (logo). */
function Flower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="50" cy="28" rx="14" ry="22" transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="9" fill="white" />
    </svg>
  );
}

/** Branche de feuilles qui part du bas vers le haut-droite. */
function Leaves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 110" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 104 C 20 70, 34 40, 60 6" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M44 28 C 50 10, 64 2, 78 2 C 74 16, 62 28, 44 28 Z" />
      <path d="M34 46 C 30 28, 36 14, 48 6 C 52 22, 46 36, 34 46 Z" />
      <path d="M30 56 C 44 46, 60 46, 74 52 C 62 64, 46 66, 30 56 Z" />
      <path d="M20 74 C 12 58, 14 44, 22 34 C 30 48, 30 62, 20 74 Z" />
      <path d="M16 84 C 30 78, 46 80, 58 88 C 44 98, 28 96, 16 84 Z" />
    </svg>
  );
}

const CARD_CSS = `
@keyframes pcard-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes pcard-sway { 0%,100% { transform: translateX(30%) rotate(0deg); } 50% { transform: translateX(30%) rotate(-4deg); } }
.pcard-float { animation: pcard-float 4.2s ease-in-out infinite; }
.pcard-float-2 { animation: pcard-float 5.4s ease-in-out -1.6s infinite; }
.pcard-sway { transform-origin: 10% 95%; animation: pcard-sway 6s ease-in-out infinite; }
.pcard-spin { transition: transform 600ms cubic-bezier(0.23,1,0.32,1); }
@media (hover: hover) { .pcard:hover .pcard-spin { transform: rotate(72deg); } }
@media (prefers-reduced-motion: reduce) {
  .pcard-float, .pcard-float-2, .pcard-sway { animation: none; }
  .pcard, .pcard img, .pcard-spin { transition: none !important; }
}
`;
