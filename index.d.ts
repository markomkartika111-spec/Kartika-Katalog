import { products } from "@/lib/mock-data";
import type { PaginatedResult, Product, ProductQueryParams } from "@/types";

/**
 * Product service — data access layer.
 * During this frontend stage it reads from mock data; when the backend is
 * wired up, only the query implementation below changes to a Supabase call
 * (e.g. `supabase.from("products").select(...)`). Callers in `app/` never
 * need to change.
 */

function applySort(items: Product[], sort: ProductQueryParams["sort"]) {
  const list = [...items];
  switch (sort) {
    case "harga-terendah":
      return list.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    case "harga-tertinggi":
      return list.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    case "terlaris":
      return list.sort((a, b) => b.viewsCount - a.viewsCount);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating);
    case "terbaru":
    default:
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export async function getProducts(params: ProductQueryParams = {}): Promise<PaginatedResult<Product>> {
  const { q, category, brand, condition, minPrice, maxPrice, sort = "terbaru", page = 1, pageSize = 12 } = params;

  let filtered = products.filter((p) => p.status === "published");

  if (q) {
    const query = q.toLowerCase();
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(query) || p.shortDescription.toLowerCase().includes(query) || p.brandName.toLowerCase().includes(query)
    );
  }
  if (category) filtered = filtered.filter((p) => p.categorySlug === category);
  if (brand) filtered = filtered.filter((p) => p.brandSlug === brand);
  if (condition) filtered = filtered.filter((p) => p.condition === condition);
  if (minPrice !== undefined) filtered = filtered.filter((p) => (p.discountPrice ?? p.price) >= minPrice);
  if (maxPrice !== undefined) filtered = filtered.filter((p) => (p.discountPrice ?? p.price) <= maxPrice);

  filtered = applySort(filtered, sort);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return { items, total, page, pageSize, totalPages };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug && p.status === "published") ?? null;
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.isFeatured && p.status === "published").slice(0, limit);
}

export async function getNewProducts(limit = 8): Promise<Product[]> {
  return products
    .filter((p) => p.status === "published")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export async function getPopularProducts(limit = 8): Promise<Product[]> {
  return products
    .filter((p) => p.status === "published")
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  return products
    .filter((p) => p.id !== product.id && p.status === "published" && (p.categorySlug === product.categorySlug || p.brandSlug === product.brandSlug))
    .slice(0, limit);
}

export async function getAllProductSlugs(): Promise<string[]> {
  return products.filter((p) => p.status === "published").map((p) => p.slug);
}
