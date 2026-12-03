import type { Metadata } from "next";
import HeroSection from "@/components/vitrine/galerie/HeroSection";
import { ProjetCard } from "@/components/vitrine/Projet";
import { getProjects } from "@/lib/public-api";

export const metadata: Metadata = {
  title: "Nos projets réalisés | Innov-BTP",
  description: "Découvrez les projets de construction et de génie civil réalisés par INNOV-BTP SARL pour ses clients.",
  openGraph: {
    title: "Nos Projets & Réalisations | Innov BTP",
    description: "Découvrez nos projets de construction et travaux de génie civil réalisés au Cameroun.",
    url: "https://innov-btp.com/projet",
  },
};

export default async function ProjetsPage() {
  const projets = await getProjects();

  return (
    <>
      <HeroSection title="Nos" highlight="Projets" subtitle="réalisés pour nos clients." />
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          {projets.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[#0D1B2A] font-bold text-lg">Nos réalisations arrivent bientôt.</p>
              <p className="text-gray-500 text-sm mt-2">
                Nous publions actuellement nos projets. Revenez prochainement ou contactez-nous pour en savoir plus.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projets.map((p) => (
                <ProjetCard key={p.id} projet={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
