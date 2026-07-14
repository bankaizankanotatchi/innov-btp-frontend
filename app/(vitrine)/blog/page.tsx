import type { Metadata } from "next";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: "Blog & Actualités BTP",
  description: "Retrouvez les conseils d'experts de l'équipe Innov BTP Sarl : astuces chantiers, techniques de construction, génie civil et éco-construction au Cameroun.",
  openGraph: {
    title: "Blog & Actualités BTP | Innov BTP",
    description: "Retrouvez nos articles conseils et techniques sur la construction durable et la gestion de chantier.",
    url: "https://innov-btp.com/blog",
  }
};

export default function Page() {
  return <BlogPageClient />;
}