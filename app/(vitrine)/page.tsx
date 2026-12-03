import { Metadata } from 'next'
import BlogPreview from '@/components/vitrine/BlogPreview'
import CTA from '@/components/vitrine/CTA'
import HeroSection from '@/components/vitrine/HeroSection'
import Mission from '@/components/vitrine/Mission'
import Projet from '@/components/vitrine/Projet'
import ServicesGridSection from '@/components/vitrine/ServicesGridSection'
import SponsorsSection from '@/components/vitrine/Snopsor'
import Temoignages from '@/components/vitrine/Temoignages'
import { getProjects } from '@/lib/public-api'

export const metadata: Metadata = {
  title: "Accueil - Construction & Génie Civil au Cameroun",
  description: "Découvrez Innov BTP Sarl, leader de la construction, du génie civil, de la rénovation et de la vente de matériel de quincaillerie professionnelle au Cameroun. Éco-construction et expertise de pointe.",
  openGraph: {
    title: "Innov BTP | Leader de la Construction et du Génie Civil au Cameroun",
    description: "Découvrez nos chantiers de génie civil, notre expertise en éco-construction et notre boutique de quincaillerie professionnelle à Douala.",
    url: "https://innov-btp.com",
  }
};

const HomePage = async () => {
  const projets = await getProjects(6)
  return (
    <>
      <HeroSection />
      <Mission />
      <ServicesGridSection />
      <BlogPreview />
      <Projet projets={projets} />
      <Temoignages /> 
      <SponsorsSection />
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 my-4 md:my-8 md:mb-20">
        <CTA />
      </div>
    </>
  )
}

export default HomePage