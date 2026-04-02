import FaqSection from '@/components/vitrine/service/FaqSection'
import HeroSection from '@/components/vitrine/service/HeroSection'
import ProcessSection from '@/components/vitrine/service/ProcessSection'
import WhyChooseUsSection from '@/components/vitrine/service/WhyChooseUsSection'
import ServicesDetailSection from '@/components/vitrine/service/ServicesDetails'
import Contact from '@/components/vitrine/Contact'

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
