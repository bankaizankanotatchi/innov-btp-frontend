import type { MetadataRoute } from "next";
import { articles } from "@/data/blog-data";
import { productService } from "@/services/product";
import { getProjects } from "@/lib/public-api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://innov-btp.com";

  // 1. Routes statiques
  const staticRoutes = [
    "",
    "/services",
    "/projet",
    "/galerie",
    "/quincaillerie",
    "/blog",
    "/a-propos",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // 2. Routes des articles de blog
  const blogRoutes = articles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // 3. Routes des produits de quincaillerie
  let productRoutes: MetadataRoute.Sitemap = [];
  try {
    const response = await productService.getProducts({ size: 100 });
    if (response && response.items) {
      productRoutes = response.items.map((product) => ({
        url: `${baseUrl}/quincaillerie/${product.id}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
    }
  } catch (error) {
    console.error("Erreur lors de la génération du sitemap des produits:", error);
  }

  // 4. Routes des projets réalisés
  const projectRoutes: MetadataRoute.Sitemap = (await getProjects()).map((project) => ({
    url: `${baseUrl}/projet/${project.id}`,
    lastModified: new Date(project.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...productRoutes, ...projectRoutes];
}
