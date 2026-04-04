import AboutDescription from "@/components/vitrine/about/Aboutdescription";
import HeroSection from "@/components/vitrine/about/HeroSection";
import Mission from "@/components/vitrine/about/Mission";
import Vision from "@/components/vitrine/about/Vision";
import Contact from "@/components/vitrine/Contact";
import SponsorsSection from "@/components/vitrine/Snopsor";
import Temoignages from "@/components/vitrine/Temoignages";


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
