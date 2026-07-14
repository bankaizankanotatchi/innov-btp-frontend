
import { Metadata } from 'next'
import ContactP from '@/components/vitrine/contact/ContactP'
import HeroSection from '@/components/vitrine/contact/HeroSection'

export const metadata: Metadata = {
  title: "Contactez-nous - Devis & Bureau d'études",
  description: "Vous avez un projet de construction, de rénovation ou des besoins en matériel de quincaillerie professionnelle ? Contactez Innov BTP Sarl pour une consultation ou un devis gratuit.",
  openGraph: {
    title: "Contactez-nous - Devis & Bureau d'études | Innov BTP",
    description: "Contactez notre équipe de professionnels du BTP pour toutes vos demandes de devis et d'accompagnement sur vos chantiers au Cameroun.",
    url: "https://innov-btp.com/contact",
  }
};

const ContactPage = () => {
  return (
    <>
        <HeroSection/>
        <ContactP />
    </>
  )
}

export default ContactPage