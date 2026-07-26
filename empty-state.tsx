import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ProductGrid } from "@/components/product/product-grid";
import { SortSelect } from "@/components/product/sort-select";
import { getCategoryBySlug, getCategories } from "@/services/catalog.service";
import { getProducts } from "@/services/product.service";
import type { ProductQueryParams } from "@/types";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Kategori Tidak Ditemukan" };
  return { title: category.name, description: category.description };
}

export default async function KategoriDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}) {
  const { slug } = await params;
  const { sort } = await searchParams;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const result = await getProducts({ category: slug, sort: (sort as ProductQueryParams["sort"]) ?? "terbaru", pageSize: 24 });

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Kategori", href: "/kategori" }, { label: category.name }]} />
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{category.name}</h1>
          <p className="spec-chip mt-1 text-sm text-ink-soft">{result.total} produk</p>
        </div>
        <SortSelect />
      </div>
      <div className="mt-8">
        <ProductGrid products={result.items} />
      </div>
    </Container>
  );
}
