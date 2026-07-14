import { Metadata } from 'next'
import FaqSection from '@/components/vitrine/service/FaqSection'
import HeroSection from '@/components/vitrine/service/HeroSection'
import ProcessSection from '@/components/vitrine/service/ProcessSection'
import WhyChooseUsSection from '@/components/vitrine/service/WhyChooseUsSection'
import ServicesDetailSection from '@/components/vitrine/service/ServicesDetails'
import Contact from '@/components/vitrine/Contact'

export const metadata: Metadata = {
  title: "Nos Services BTP & Génie Civil",
  description: "Découvrez notre gamme complète de services dans le BTP au Cameroun : gros œuvre, second œuvre, travaux de génie civil, promotion immobilière, rénovations et études techniques.",
  openGraph: {
    title: "Nos Services BTP & Génie Civil | Innov BTP",
    description: "Innov BTP vous accompagne dans tous vos projets : études de sol, construction de bâtiments résidentiels, industriels et commerciaux.",
    url: "https://innov-btp.com/services",
  }
};

const ServicePage = () => {
  return (
    <>
      <HeroSection  />
      <ServicesDetailSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <FaqSection />
      <Contact />
    </>
  )
}

export default ServicePage
