import { Metadata } from 'next'
import HeroSection from "@/components/vitrine/galerie/HeroSection";
import GalerieGrid from "@/components/vitrine/galerie/GalerieGrid";

export const metadata: Metadata = {
  title: "Nos Projets & Réalisations",
  description: "Découvrez notre portfolio de chantiers de BTP et génie civil réalisés au Cameroun. Bâtiments modernes, infrastructures de transport, travaux publics et promotions immobilières.",
  openGraph: {
    title: "Nos Projets & Réalisations | Innov BTP",
    description: "Découvrez nos projets emblématiques de construction et travaux de génie civil réalisés avec professionnalisme et innovation.",
    url: "https://innov-btp.com/projet",
  }
};

const Galerie = () => {
  return (
    <>
      <HeroSection />
      <GalerieGrid />
    </>
  );
};

export default Galerie;
