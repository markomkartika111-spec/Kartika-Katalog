import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ProductGrid } from "@/components/product/product-grid";
import { SortSelect } from "@/components/product/sort-select";
import { getBrandBySlug, getBrands } from "@/services/catalog.service";
import { getProducts } from "@/services/product.service";
import type { ProductQueryParams } from "@/types";

export async function generateStaticParams() {
  const brands = await getBrands();
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);
  if (!brand) return { title: "Brand Tidak Ditemukan" };
  return { title: brand.name, description: brand.description ?? `Produk dari ${brand.name} di Kartika Catalog.` };
}

export default async function BrandDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}) {
  const { slug } = await params;
  const { sort } = await searchParams;
  const brand = await getBrandBySlug(slug);
  if (!brand) notFound();

  const result = await getProducts({ brand: slug, sort: (sort as ProductQueryParams["sort"]) ?? "terbaru", pageSize: 24 });

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Brand", href: "/brand" }, { label: brand.name }]} />
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="relative h-12 w-12 overflow-hidden rounded-full bg-surface">
            <Image src={brand.logoUrl} alt={brand.name} fill sizes="48px" className="object-cover" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{brand.name}</h1>
            <p className="spec-chip text-sm text-ink-soft">{result.total} produk</p>
          </div>
        </div>
        <SortSelect />
      </div>
      <div className="mt-8">
        <ProductGrid products={result.items} />
      </div>
    </Container>
  );
}
