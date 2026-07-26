export type ProductCondition = "new" | "second" | "refurbished";
export type ProductStatus = "draft" | "published" | "archived";

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconUrl?: string;
  description?: string;
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  description?: string;
  productCount: number;
}

export interface ProductVariant {
  id: string;
  variantName: string; // e.g. "256GB · Titanium Hitam"
  price: number;
  stock: number;
  sku: string;
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string;
}

export interface ProductVideo {
  id: string;
  url: string;
  title: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  categoryName: string;
  brandSlug: string;
  brandName: string;
  price: number;
  discountPrice?: number;
  stock: number;
  condition: ProductCondition;
  status: ProductStatus;
  rating: number;
  reviewCount: number;
  viewsCount: number;
  isFeatured: boolean;
  isNew: boolean;
  specs: Record<string, string>; // key spec chips shown on cards, e.g. { RAM: "8GB", Storage: "256GB" }
  specifications: { group: string; items: { label: string; value: string }[] }[];
  images: ProductImage[];
  videos: ProductVideo[];
  variants: ProductVariant[];
  createdAt: string;
}

export interface Promotion {
  id: string;
  title: string;
  slug: string;
  description: string;
  discountType: "percent" | "nominal";
  discountValue: number;
  startDate: string;
  endDate: string;
  bannerImage: string;
  productSlugs: string[];
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
  ctaLabel: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
}

export interface ProductQueryParams {
  q?: string;
  category?: string;
  brand?: string;
  condition?: ProductCondition;
  minPrice?: number;
  maxPrice?: number;
  sort?: "terbaru" | "terlaris" | "harga-terendah" | "harga-tertinggi" | "rating";
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
