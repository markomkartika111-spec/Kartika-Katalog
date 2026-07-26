import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { getProducts } from "@/services/product.service";
import { getArticles, getBrands, getCategories, getPromotions } from "@/services/catalog.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ items: products }, categories, brands, articles, promotions] = await Promise.all([
    getProducts({ pageSize: 1000 }),
    getCategories(),
    getBrands(),
    getArticles(),
    getPromotions(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/produk`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/kategori`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteConfig.url}/brand`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteConfig.url}/promo`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/artikel`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteConfig.url}/tentang`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${siteConfig.url}/kontak`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${siteConfig.url}/produk/${p.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${siteConfig.url}/kategori/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const brandRoutes: MetadataRoute.Sitemap = brands.map((b) => ({
    url: `${siteConfig.url}/brand/${b.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${siteConfig.url}/artikel/${a.slug}`,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const promoRoutes: MetadataRoute.Sitemap = promotions.map((p) => ({
    url: `${siteConfig.url}/promo/${p.slug}`,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes, ...brandRoutes, ...articleRoutes, ...promoRoutes];
}
