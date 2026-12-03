import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeroSection from "@/components/vitrine/galerie/HeroSection";
import GalerieGrid, { GalerieItem } from "@/components/vitrine/galerie/GalerieGrid";
import { getProject } from "@/lib/public-api";

type Props = { params: Promise<{ id: string }> };

async function load(params: Props["params"]) {
  const { id } = await params;
  const num = Number(id);
  if (!Number.isInteger(num) || num <= 0) return null;
  return getProject(num);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projet = await load(params);
  if (!projet) return { title: "Projet introuvable | Innov-BTP" };
  return {
    title: `${projet.name} | Projets Innov-BTP`,
    description: projet.description?.slice(0, 160) ?? `Projet ${projet.name} réalisé par INNOV-BTP SARL.`,
    openGraph: projet.images[0] ? { images: [projet.images[0].image_url] } : undefined,
  };
}

export default async function ProjetDetailPage({ params }: Props) {
  const projet = await load(params);
  if (!projet) notFound();

  const items: GalerieItem[] = projet.images.map((img, i) => ({
    key: `${img.id ?? i}`,
    src: img.image_url,
    title: img.caption || `${projet.name} — photo ${i + 1}`,
    category: projet.name,
  }));

  return (
    <>
      <HeroSection
        title="Projet"
        highlight={projet.name}
        subtitle={projet.client_name ? `pour ${projet.client_name}` : "réalisé par Innov-BTP"}
        image={projet.images[0]?.image_url ?? "/images/projet_hero.png"}
      />

      <section className="bg-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
          <div>
            <h2 className="font-black text-[#0D1B2A] uppercase text-2xl md:text-3xl mb-3">À propos du projet</h2>
            <div className="w-12 h-1 bg-[#F5C22A] mb-6" />
            <p className="text-[15px] text-gray-600 leading-relaxed whitespace-pre-line">
              {projet.description || "Description à venir."}
            </p>
          </div>
          <dl className="bg-[#0D1B2A] text-white rounded-xl p-6 space-y-4 self-start">
            {projet.client_name && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5C22A]">Client</dt>
                <dd className="font-semibold">{projet.client_name}</dd>
              </div>
            )}
            {projet.location && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5C22A]">Localisation</dt>
                <dd className="font-semibold">{projet.location}</dd>
              </div>
            )}
            <div>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5C22A]">Photos</dt>
              <dd className="font-semibold">{projet.images.length}</dd>
            </div>
            <Link href="/contact"
              className="block text-center mt-2 px-5 py-3 text-[11px] font-bold tracking-[0.14em] uppercase bg-[#F5C22A] text-[#0D1B2A] hover:bg-white transition-colors">
              Un projet similaire ?
            </Link>
          </dl>
        </div>
      </section>

      <section className="bg-white pb-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-6 flex items-end justify-between gap-4">
          <h2 className="font-black text-[#0D1B2A] uppercase text-2xl md:text-3xl">Catalogue photos</h2>
          <Link href="/projet" className="text-sm font-semibold text-[#164D86] hover:underline underline-offset-4">
            ← Tous les projets
          </Link>
        </div>
        <GalerieGrid items={items} showFilters={false} emptyMessage="Aucune photo pour ce projet." />
      </section>
    </>
  );
}
