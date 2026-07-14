import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productService } from "@/services/product";
import ProductDetailPageClient from "./ProductDetailPageClient";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const productId = Number(id);
  if (isNaN(productId)) return {};

  try {
    const product = await productService.getProduct(productId);
    if (!product) return {};

    return {
      title: product.name,
      description: product.description || `Acheter ${product.name} sur Innov BTP. Équipement professionnel de quincaillerie de haute qualité au Cameroun.`,
      openGraph: {
        title: `${product.name} | Quincaillerie`,
        description: product.description || `Matériel et outillage de construction : ${product.name}.`,
        url: `https://innov-btp.com/quincaillerie/${id}`,
        images: product.image_url ? [{ url: product.image_url, alt: product.name }] : [],
      },
      twitter: {
        card: "summary_large_image",
        title: product.name,
        description: product.description || `Matériel et outillage de construction : ${product.name}.`,
        images: product.image_url ? [product.image_url] : [],
      },
    };
  } catch (error) {
    console.error("Error generating metadata for product", id, error);
    return {};
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const productId = Number(id);
  if (isNaN(productId)) return notFound();

  try {
    const product = await productService.getProduct(productId);
    if (!product) return notFound();
  } catch (error) {
    return notFound();
  }

  return <ProductDetailPageClient id={productId} />;
}
