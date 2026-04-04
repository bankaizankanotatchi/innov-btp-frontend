import BlogPreview from '@/components/vitrine/BlogPreview'
import CTA from '@/components/vitrine/CTA'
import HeroSection from '@/components/vitrine/HeroSection'
import Mission from '@/components/vitrine/Mission'
import Projet from '@/components/vitrine/Projet'
import ServicesGridSection from '@/components/vitrine/ServicesGridSection'
import SponsorsSection from '@/components/vitrine/Snopsor'
import Temoignages from '@/components/vitrine/Temoignages'
import React from 'react'

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <Mission />
      <ServicesGridSection />
      <BlogPreview />
      <Projet />
      <Temoignages /> 
      <SponsorsSection />
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 my-4 md:my-8 md:mb-20">
        <CTA />
      </div>
    </>
  )
}

export default HomePage