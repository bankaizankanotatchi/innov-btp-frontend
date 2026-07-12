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
  title: "Innov-btp Sarl",
  description: "Entreprise de construction innovante en batiments et travaux publics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <style>{`
          html {
            scroll-behavior: smooth;
          }
        `}</style>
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