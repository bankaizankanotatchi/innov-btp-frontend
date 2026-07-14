import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/data/blog-data";
import ArticleDetailPageClient from "./ArticleDetailPageClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | Blog`,
      description: article.excerpt,
      url: `https://innov-btp.com/blog/${slug}`,
      type: "article",
      images: [
        {
          url: article.image,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return notFound();

  return <ArticleDetailPageClient slug={slug} />;
}