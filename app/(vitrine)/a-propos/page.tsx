import { Metadata } from 'next'
import AboutDescription from "@/components/vitrine/about/Aboutdescription";
import HeroSection from "@/components/vitrine/about/HeroSection";
import Mission from "@/components/vitrine/about/Mission";
import Vision from "@/components/vitrine/about/Vision";
import Contact from "@/components/vitrine/Contact";
import SponsorsSection from "@/components/vitrine/Snopsor";
import Temoignages from "@/components/vitrine/Temoignages";

export const metadata: Metadata = {
  title: "À propos de nous - Expertise, Mission & Valeurs",
  description: "Apprenez-en plus sur Innov BTP Sarl, notre histoire, nos valeurs d'excellence et d'innovation, et notre équipe dévouée à transformer le paysage urbain en Afrique centrale.",
  openGraph: {
    title: "À propos de nous - Expertise, Mission & Valeurs | Innov BTP",
    description: "Découvrez notre histoire, notre vision pour l'éco-construction et notre mission pour bâtir durablement en Afrique.",
    url: "https://innov-btp.com/a-propos",
  }
};


const Apropos = () => {
  return (
    <>
      <HeroSection />
      <AboutDescription />
      <Mission />
      <Vision />
      <Temoignages />
       <SponsorsSection />
      <Contact />
    </>
  );
};

export default Apropos;
