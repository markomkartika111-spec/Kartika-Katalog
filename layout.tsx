import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { FilterSidebar } from "@/components/product/filter-sidebar";
import { MobileFilterTrigger } from "@/components/product/mobile-filter-trigger";
import { SortSelect } from "@/components/product/sort-select";
import { ProductListInfinite } from "@/components/product/product-list-infinite";
import { getCategories, getBrands } from "@/services/catalog.service";
import { getProducts } from "@/services/product.service";
import type { ProductCondition, ProductQueryParams } from "@/types";

export const metadata: Metadata = {
  title: "Semua Produk",
  description: "Jelajahi seluruh koleksi gadget di Kartika Catalog — filter berdasarkan kategori, brand, kondisi, dan rentang harga.",
};

interface ProdukPageProps {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function ProdukPage({ searchParams }: ProdukPageProps) {
  const sp = await searchParams;
  const queryParams = {
    q: sp.q,
    category: sp.category,
    brand: sp.brand,
    condition: sp.condition as ProductCondition | undefined,
    minPrice: sp.min ? Number(sp.min) : undefined,
    maxPrice: sp.max ? Number(sp.max) : undefined,
    sort: (sp.sort as ProductQueryParams["sort"]) ?? "terbaru",
    page: sp.page ? Number(sp.page) : 1,
    pageSize: 12,
  };

  const [categories, brands, result] = await Promise.all([getCategories(), getBrands(), getProducts(queryParams)]);

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Produk" }]} />
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">Semua Produk</h1>
          <p className="spec-chip mt-1 text-sm text-ink-soft">{result.total} produk ditemukan</p>
        </div>
        <div className="flex items-center gap-2">
          <MobileFilterTrigger categories={categories} brands={brands} />
          <SortSelect />
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
        <FilterSidebar categories={categories} brands={brands} className="hidden rounded-2xl border border-line bg-base p-5 shadow-soft lg:block lg:h-fit" />
        <div>
          <ProductListInfinite initialResult={result} queryParams={queryParams} />
        </div>
      </div>
    </Container>
  );
}
