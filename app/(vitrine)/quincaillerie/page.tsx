import type { Metadata } from "next";
import QuincailleriePageClient from "./QuincailleriePageClient";

export const metadata: Metadata = {
  title: "Quincaillerie Professionnelle - Matériel & Outillage BTP",
  description: "Achat et commande de matériel de quincaillerie professionnelle à Douala, Cameroun. Outillage BTP, équipements de sécurité, disques, électroportatif, peinture.",
  openGraph: {
    title: "Quincaillerie Professionnelle - Matériel & Outillage BTP | Innov BTP",
    description: "Commandez vos équipements BTP professionnels de haute qualité sur la plateforme Innov BTP.",
    url: "https://innov-btp.com/quincaillerie",
  }
};

export default function Page() {
  return <QuincailleriePageClient />;
}
