import React from 'react';
import Link from 'next/link';
import { HardHat, ImageIcon, Images, MapPin } from 'lucide-react';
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

const BLUE = '#164D86';

/**
 * Carte projet façon carte de visite : texte à gauche, photo à droite.
 * Hauteur fixe, textes plafonnés.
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
    <article className="pcard group relative flex h-full flex-col overflow-hidden sm:grid sm:min-h-[17rem] sm:grid-cols-[1fr_44%] bg-white shadow-[0_18px_30px_-18px_rgba(13,27,42,0.35)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_26px_40px_-20px_rgba(13,27,42,0.45)]">
      {/* ── Texte ── */}
      <div className="relative z-20 flex min-w-0 flex-1 flex-col px-5 py-5 sm:py-6 sm:pl-7 sm:pr-3">
        {/* Marque */}
        <p className="flex items-center gap-1.5 text-[11px] sm:text-xs" style={{ color: BLUE }}>
          <HardHat className="pcard-spin h-4 w-4 shrink-0 text-[#D6AB23]" />
          <span className="font-light tracking-wide">innov</span>
          <span className="-ml-1 font-semibold italic">btp</span>
        </p>
        {/* Pastilles flottantes */}
        <span aria-hidden="true" className="pcard-float absolute left-[2.6rem] top-[2.6rem] sm:left-[3.2rem] sm:top-[2.9rem] h-3 w-3 rounded-full bg-[#FBC12A]/30" />
        <span aria-hidden="true" className="pcard-float-2 absolute left-[1.6rem] top-[3.3rem] sm:left-6 sm:top-[3.6rem] h-2 w-2 rounded-full bg-[#FBC12A]/30" />

        <h3 className="mt-8 sm:mt-9 font-serif text-lg sm:text-[1.35rem] leading-tight text-[#164D86] line-clamp-2 text-balance">
          {truncate(project.name, LIMITS.name)}
        </h3>
        <p className="mt-0.5 font-serif italic text-[13px] sm:text-sm text-[#0D1B2A]/70 truncate">
          {truncate(project.client_name, LIMITS.client) || 'Client privé'}
        </p>

        {project.description?.trim() && (
          <p className="mt-2 text-[11px] sm:text-[11.5px] leading-relaxed text-slate-500 line-clamp-2">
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
      <div className="relative order-first h-48 overflow-hidden bg-[#EAF1F8] sm:order-none sm:h-auto">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={project.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#164D86]/30">
            <ImageIcon className="h-10 w-10" strokeWidth={1.3} />
          </div>
        )}
        {badge && <div className="absolute right-3 top-3 z-10">{badge}</div>}
      </div>
    </article>
  );

  return (
    <>
      {href ? (
        <Link href={href} className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164D86]">
          {body}
        </Link>
      ) : body}
      <style href="pcard" precedence="default">{CARD_CSS}</style>
    </>
  );
}

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] text-slate-600">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ background: BLUE }}>
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </p>
  );
}

const CARD_CSS = `
@keyframes pcard-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
.pcard-float { animation: pcard-float 4.2s ease-in-out infinite; }
.pcard-float-2 { animation: pcard-float 5.4s ease-in-out -1.6s infinite; }
.pcard-spin { transition: transform 600ms cubic-bezier(0.23,1,0.32,1); }
@media (hover: hover) { .pcard:hover .pcard-spin { transform: rotate(-12deg); } }
@media (prefers-reduced-motion: reduce) {
  .pcard-float, .pcard-float-2 { animation: none; }
  .pcard, .pcard img, .pcard-spin { transition: none !important; }
}
`;
