import React from 'react';
import Link from 'next/link';
import { Building2, ImageIcon, MapPin } from 'lucide-react';
import type { Project } from '@/services/project';

/** Coupe proprement au dernier mot pour que toutes les cartes gardent la même hauteur. */
export function truncate(text: string | null | undefined, max: number): string {
  const t = (text ?? '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–-]+$/, '')}…`;
}

export const LIMITS = { client: 40, name: 60, location: 36, description: 130 };

/**
 * Carte projet horizontale : photo de couverture à gauche, texte à droite.
 * Hauteur fixe et textes plafonnés : la grille reste alignée quelle que soit la description.
 */
export default function ProjectCoverCard({
  project,
  href,
  badge,
  children,
}: {
  project: Project;
  /** Lien de toute la carte (site public). Dans le dashboard, les actions passent par `children`. */
  href?: string;
  /** Pastille posée sur la photo (ex. « Publié », « Masqué »). */
  badge?: React.ReactNode;
  /** Actions en bas du texte (dashboard). */
  children?: React.ReactNode;
}) {
  const cover = project.images[0]?.image_url;
  const photos = project.images.length;

  const body = (
    <article className="group relative grid h-60 sm:h-64 grid-cols-[42%_1fr] overflow-hidden bg-white shadow-[0_12px_32px_-14px_rgba(13,27,42,0.30)] transition-shadow duration-200 ease-out [@media(hover:hover)]:hover:shadow-[0_20px_44px_-16px_rgba(13,27,42,0.42)]">
      {/* Couverture */}
      <div className="relative h-full overflow-hidden bg-[#EAF1F8]">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={project.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.05]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#164D86]/30">
            <ImageIcon className="h-10 w-10" strokeWidth={1.3} />
          </div>
        )}
        {badge && <div className="absolute left-3 top-3 z-10">{badge}</div>}
        {photos > 1 && (
          <span className="absolute bottom-3 left-3 z-10 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">
            {photos} photos
          </span>
        )}
      </div>

      {/* Motif en pétales à cheval sur la séparation photo / texte */}
      <Petals className="pointer-events-none absolute left-[42%] top-[30%] z-10 h-28 w-28 -translate-x-1/2 -translate-y-1/2 text-[#FBC12A]/35" />
      <Petals className="pointer-events-none absolute left-[42%] bottom-2 z-10 h-12 w-12 -translate-x-[15%] text-[#FBC12A]/25" />

      {/* Texte */}
      <div className="relative z-20 flex min-w-0 flex-col py-4 pl-8 pr-4 sm:py-5 sm:pl-10 sm:pr-5">
        <p className="relative flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8860B]">
          <Building2 className="h-3 w-3 shrink-0" />
          <span className="truncate">{truncate(project.client_name, LIMITS.client) || 'Client privé'}</span>
        </p>

        <h3 className="relative mt-1.5 text-[15px] sm:text-lg font-black leading-snug text-[#0D1B2A] line-clamp-2 text-balance">
          {truncate(project.name, LIMITS.name)}
        </h3>
        <span aria-hidden="true" className="relative mt-2 block h-0.5 w-8 shrink-0 rounded-full bg-[#FBC12A]" />

        {project.description?.trim() && (
          <p className="relative mt-2 text-[11.5px] sm:text-xs leading-relaxed text-slate-500 line-clamp-3">
            {truncate(project.description, LIMITS.description)}
          </p>
        )}

        <div className="relative mt-auto pt-2">
          {project.location && (
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#164D86] text-white">
                <MapPin className="h-3 w-3" />
              </span>
              <span className="truncate">{truncate(project.location, LIMITS.location)}</span>
            </p>
          )}
          {children && <div className="mt-2.5">{children}</div>}
        </div>
      </div>
    </article>
  );

  return href ? (
    <Link href={href} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164D86]">
      {body}
    </Link>
  ) : body;
}

/** Fleur décorative à 5 pétales (couleur via `currentColor`). */
function Petals({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="50" cy="27" rx="13" ry="24" transform={`rotate(${a} 50 50)`} />
      ))}
    </svg>
  );
}
