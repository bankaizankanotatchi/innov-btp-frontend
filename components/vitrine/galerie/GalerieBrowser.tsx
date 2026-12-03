"use client";

import React, { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import GalerieGrid, { GalerieItem } from "@/components/vitrine/galerie/GalerieGrid";
import GalleryWatermark from "@/components/ui/GalleryWatermark";
import Pagination from "@/components/ui/Pagination";

export interface GalerieFilter {
  value: string;
  label: string;
  count: number;
}

export default function GalerieBrowser({
  items,
  filters,
  category,
  page,
  pages,
  total,
}: {
  items: GalerieItem[];
  filters: GalerieFilter[];
  category: string;
  page: number;
  pages: number;
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const navigate = (next: { page?: number; categorie?: string }) => {
    const sp = new URLSearchParams();
    const cat = next.categorie === undefined ? category : next.categorie;
    const p = next.page ?? 1;
    if (cat) sp.set("categorie", cat);
    if (p > 1) sp.set("page", String(p));
    const qs = sp.toString();
    startTransition(() => router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  const active = category ? filters.find((f) => f.value === category) : undefined;
  // La catégorie demandée peut ne plus exister (lien ancien) : on l'affiche quand même dans la liste.
  const options = category && !active ? [...filters, { value: category, label: "Catégorie introuvable", count: 0 }] : filters;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-450 px-4 pb-16">
        {filters.length > 1 && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between mb-8">
            <div className="flex items-center gap-3">
              <label htmlFor="galerie-filtre" className="text-sm font-medium text-gray-600 shrink-0">Catégorie</label>
              <div className="relative">
                <select
                  id="galerie-filtre"
                  value={category}
                  disabled={isPending}
                  onChange={(e) => navigate({ categorie: e.target.value })}
                  className="appearance-none bg-white border border-gray-200 hover:border-[#164D86] focus:border-[#164D86] focus:ring-2 focus:ring-[#164D86]/15 rounded-full py-2.5 pl-5 pr-11 text-sm font-medium text-[#0D1B2A] outline-none transition min-w-56 cursor-pointer disabled:opacity-60"
                >
                  {options.map((f) => (
                    <option key={f.value || "all"} value={f.value}>{f.label} ({f.count})</option>
                  ))}
                </select>
                <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 text-[#164D86] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <p className="text-sm text-gray-500 tabular-nums" aria-live="polite">
              {total} photo{total > 1 ? "s" : ""}{active?.value ? ` · ${active.label}` : ""}
              {pages > 1 ? ` · page ${page} / ${pages}` : ""}
            </p>
          </div>
        )}

        {isPending ? (
          <GalleryWatermark variant="loading" tiles={Math.max(items.length, 6)} title="Chargement des photos…" />
        ) : items.length === 0 ? (
          <GalleryWatermark
            variant="empty"
            title={category ? `Pas encore de photo dans « ${active?.label ?? "cette catégorie"} »` : "Notre galerie arrive bientôt"}
            description={category
              ? "Choisissez une autre catégorie pour découvrir nos chantiers et réalisations."
              : "Nous préparons les photos de nos chantiers, projets et locaux. Revenez très vite."}
            action={category ? (
              <button onClick={() => navigate({ categorie: "" })}
                className="rounded-full bg-[#164D86] hover:bg-[#0d3566] text-white text-sm font-semibold px-6 py-2.5 transition-colors cursor-pointer">
                Voir toutes les photos
              </button>
            ) : undefined}
          />
        ) : (
          <GalerieGrid items={items} showFilters={false} />
        )}

        <div className="mt-10">
          <Pagination page={page} pages={pages} tone="site" onChange={(p) => navigate({ page: p })} />
        </div>
      </div>
    </section>
  );
}
