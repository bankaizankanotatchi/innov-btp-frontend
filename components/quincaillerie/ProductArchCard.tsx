import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { shownPrice, type Product } from '@/services/product';

/**
 * Carte produit « en arche » (site public et dashboard).
 * Haut arrondi en arche, visuel cadré par des repères, nom centré,
 * prix dans une pastille sombre. Les actions sont passées par l'appelant.
 */
export default function ProductArchCard({
  product,
  href,
  badge,
  cornerAction,
  onImageClick,
  children,
  muted = false,
}: {
  product: Product;
  /** Lien du nom du produit (page détail, ou rien dans le dashboard). */
  href?: string;
  /** Petite étiquette posée en haut de l'arche (ex. « Rupture », « Masqué »). */
  badge?: React.ReactNode;
  /** Bouton rond en haut à droite. */
  cornerAction?: React.ReactNode;
  onImageClick?: () => void;
  /** Actions en bas de carte. */
  children?: React.ReactNode;
  /** Atténue la carte (produit masqué). */
  muted?: boolean;
}) {
  const classification = [product.category?.name, product.subcategory?.name].filter(Boolean).join(' › ');
  const name = (
    <h3 className="text-center text-[15px] sm:text-lg font-bold leading-snug text-[#164D86] line-clamp-2 text-balance">
      {product.name}
    </h3>
  );

  return (
    <div className="@container h-full">
    <article
      className={`group relative flex h-full flex-col bg-white rounded-t-[50cqw] rounded-b-3xl border border-[#164D86]/10 shadow-[0_8px_24px_-12px_rgba(22,77,134,0.18)] transition-[box-shadow,border-color] duration-200 ease-out [@media(hover:hover)]:hover:border-[#164D86]/25 [@media(hover:hover)]:hover:shadow-[0_16px_36px_-14px_rgba(22,77,134,0.28)] ${muted ? 'opacity-70' : ''}`}
    >
      {/* Visuel en arche */}
      <div className="relative p-2.5">
        <div
          onClick={onImageClick}
          className={`relative aspect-[4/5] w-full overflow-hidden rounded-t-[calc(50cqw-10px)] rounded-b-2xl bg-gradient-to-b from-[#EAF1F8] to-[#F7FAFD] ${onImageClick ? 'z-10 cursor-zoom-in' : ''}`}
        >
          {product.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image_url}
              alt={product.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#164D86]/25">
              <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12" strokeWidth={1.2} />
              <span className="mt-1.5 text-[10px] sm:text-[11px] font-medium text-[#164D86]/40">Photo à venir</span>
            </div>
          )}

          {/* Repères de cadrage (seulement sans photo) */}
          {!product.image_url && <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[58%] aspect-square">
            <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-lg border-l-2 border-t-2 border-[#164D86]/35" />
            <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-lg border-r-2 border-t-2 border-[#164D86]/35" />
            <span className="absolute left-0 bottom-0 h-5 w-5 rounded-bl-lg border-l-2 border-b-2 border-[#164D86]/35" />
            <span className="absolute right-0 bottom-0 h-5 w-5 rounded-br-lg border-r-2 border-b-2 border-[#164D86]/35" />
          </div>}
        </div>

        {badge && (
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10">{badge}</div>
        )}
        {cornerAction && <div className="absolute right-3 top-[22%] z-10">{cornerAction}</div>}
      </div>

      {/* Infos */}
      <div className="flex flex-1 flex-col items-center px-3 sm:px-4 pb-4 pt-1 text-center">
        {href ? (
          // Lien « étiré » : toute la carte (zones blanches comprises) ouvre la fiche
          <Link href={href} className="hover:opacity-80 transition-opacity after:absolute after:inset-0 after:rounded-[inherit] after:content-['']">{name}</Link>
        ) : name}

        <p className="mt-2 inline-flex items-baseline gap-1 rounded-full bg-[#0D1B2A] px-3 py-1 text-white tabular-nums">
          <span className="text-sm sm:text-[15px] font-bold">{shownPrice(product).toLocaleString('fr-FR')}</span>
          <span className="text-[10px] font-medium text-[#FBC12A]">FCFA</span>
        </p>

        {classification && (
          <p className="mt-2 text-[11px] text-slate-500 line-clamp-1">{classification}</p>
        )}
        {product.description?.trim() && (
          <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-slate-400 line-clamp-2">{product.description}</p>
        )}

        {children && <div className="relative z-10 mt-auto w-full pt-3">{children}</div>}
      </div>
    </article>
    </div>
  );
}

/** Pastille d'état posée sur l'arche. */
export function ArchBadge({ tone, children }: { tone: 'ok' | 'warn' | 'muted' | 'brand'; children: React.ReactNode }) {
  const tones = {
    ok: 'bg-emerald-600 text-white',
    warn: 'bg-rose-600 text-white',
    muted: 'bg-slate-500 text-white',
    brand: 'bg-[#FBC12A] text-[#0D1B2A]',
  };
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-semibold shadow-sm ring-2 ring-white ${tones[tone]}`}>
      {children}
    </span>
  );
}
