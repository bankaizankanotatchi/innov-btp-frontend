import type { Metadata } from "next";
import HeroSection from "@/components/vitrine/galerie/HeroSection";
import GalerieGrid, { GalerieItem } from "@/components/vitrine/galerie/GalerieGrid";
import { getGalleryPhotos, getProjects } from "@/lib/public-api";

export const metadata: Metadata = {
  title: "Galerie | Innov-BTP",
  description: "Photos de nos chantiers, de nos projets réalisés et de nos locaux.",
};

export default async function GaleriePage() {
  const [photos, projets] = await Promise.all([getGalleryPhotos(), getProjects()]);

  const items: GalerieItem[] = [
    ...photos.map((p) => ({
      key: `photo-${p.id}`,
      src: p.image_url,
      title: p.title,
      description: p.description,
      category: p.category?.name ?? "Divers",
    })),
    ...projets.flatMap((projet) =>
      projet.images.map((img, i) => ({
        key: `projet-${projet.id}-${img.id ?? i}`,
        src: img.image_url,
        title: img.caption || projet.name,
        description: projet.client_name ? `Client : ${projet.client_name}` : null,
        category: "Projets",
        project: { id: projet.id, name: projet.name },
      }))
    ),
  ];

  return (
    <>
      <HeroSection title="Notre" highlight="Galerie" subtitle="chantiers, projets et locaux." />
      <div className="py-8 md:py-12">
        <GalerieGrid items={items} emptyMessage="Notre galerie sera bientôt alimentée avec nos dernières photos." />
      </div>
    </>
  );
}
