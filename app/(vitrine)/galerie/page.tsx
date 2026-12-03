import type { Metadata } from "next";
import HeroSection from "@/components/vitrine/galerie/HeroSection";
import type { GalerieItem } from "@/components/vitrine/galerie/GalerieGrid";
import GalerieBrowser from "@/components/vitrine/galerie/GalerieBrowser";
import { getGalleryFeed } from "@/lib/public-api";

export const metadata: Metadata = {
  title: "Galerie | Innov-BTP",
  description: "Photos de nos chantiers, de nos projets réalisés et de nos locaux.",
};

type SearchParams = Promise<{ page?: string; categorie?: string }>;

export default async function GaleriePage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const category = sp.categorie ?? "";

  const feed = await getGalleryFeed({ page, category });

  const items: GalerieItem[] = feed.items.map((it) => ({
    key: it.key,
    src: it.image_url,
    title: it.title ?? "",
    description: it.description,
    category: it.category,
    project: it.project,
  }));

  return (
    <>
      <HeroSection title="Notre" highlight="Galerie" subtitle="chantiers, projets et locaux." />
      <div className="pt-8 md:pt-12">
        <GalerieBrowser
          items={items}
          filters={feed.filters}
          category={category}
          page={feed.page}
          pages={feed.pages}
          total={feed.total}
        />
      </div>
    </>
  );
}
