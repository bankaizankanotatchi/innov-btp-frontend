import BlogPreview from '@/components/vitrine/BlogPreview'
import CTA from '@/components/vitrine/CTA'
import HeroSection from '@/components/vitrine/HeroSection'
import Mission from '@/components/vitrine/Mission'
import Projet from '@/components/vitrine/Projet'
import ServicesGridSection from '@/components/vitrine/ServicesGridSection'
import SponsorsSection from '@/components/vitrine/Snopsor'
import Temoignages from '@/components/vitrine/Temoignages'
import { getProjects } from '@/lib/public-api'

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