import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import ToastProvider from "@/providers/AppProvider";
import { AuthProvider } from "@/providers/AuthProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://innov-btp.com"),
  title: {
    default: "Innov BTP | Entreprise de Bâtiment et Travaux Publics au Cameroun",
    template: "%s | Innov BTP",
  },
  description: "Innov BTP Sarl est une entreprise de construction innovante en bâtiment et travaux publics (BTP) basée à Japoma, Douala, Cameroun. Nous intervenons du lundi au vendredi (7h30 - 17h30) pour tous vos chantiers de génie civil et outillage. Suivez-nous sur Facebook !",
  keywords: [
    "BTP",
    "Construction Cameroun",
    "Génie civil Douala",
    "Quincaillerie professionnelle",
    "Bâtiment",
    "Travaux publics",
    "Innov BTP",
    "Architecture Cameroun",
    "Rénovation Douala",
    "Promotion immobilière Douala",
    "Innov BTP Japoma",
    "BTP Japoma Douala",
    "Facebook Innov BTP",
    "Horaires Innov BTP"
  ],
  authors: [{ name: "Innov BTP Sarl" }],
  creator: "Innov BTP Sarl",
  publisher: "Innov BTP Sarl",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Innov BTP | Bâtiment et Travaux Publics au Cameroun",
    description: "Innov BTP Sarl à Japoma, Douala. Votre partenaire de confiance pour la construction, le génie civil et l'outillage professionnel au Cameroun.",
    url: "https://innov-btp.com",
    siteName: "Innov BTP",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/hero_acceuil.png",
        width: 1200,
        height: 630,
        alt: "Innov BTP Sarl - Japoma Douala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Innov BTP | Bâtiment et Travaux Publics au Cameroun",
    description: "Entreprise de construction BTP à Japoma, Douala, Cameroun. Ouvert du lundi au vendredi (7h30 - 17h30).",
    images: ["/images/hero_acceuil.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "name": "Innov BTP Sarl",
    "image": "https://innov-btp.com/images/hero_acceuil.png",
    "url": "https://innov-btp.com",
    "telephone": "+237673649658",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Japoma",
      "addressLocality": "Douala",
      "addressRegion": "Littoral",
      "addressCountry": "CM"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 4.015931,
      "longitude": 9.819577
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "07:30",
        "closes": "17:30"
      }
    ],
    "sameAs": [
      "https://web.facebook.com/p/Innov-BTP-100063584620892/",
      "https://www.instagram.com/innov_btp_2019/"
    ]
  };

  return (
    <html lang="fr">
      <head>
        <style>{`
          html {
            scroll-behavior: smooth;
          }
        `}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${poppins.variable} font-(family-name:--font-poppins) antialiased`}>
        <AuthProvider>
          {children}
          <ToastProvider />
        </AuthProvider>
      </body>
    </html>
  );
}