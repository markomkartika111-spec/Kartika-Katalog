import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SearchBar } from "@/components/shared/search-bar";
import { ProductGrid } from "@/components/product/product-grid";
import { getProducts } from "@/services/product.service";

export const metadata: Metadata = { title: "Hasil Pencarian" };

export default async function CariPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const result = q ? await getProducts({ q, pageSize: 24 }) : null;

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Pencarian" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Cari Produk</h1>
      <div className="mt-4 max-w-xl">
        <SearchBar />
      </div>

      {q && (
        <p className="spec-chip mt-4 text-sm text-ink-soft">
          {result?.total ?? 0} hasil untuk &quot;{q}&quot;
        </p>
      )}

      <div className="mt-6">{result ? <ProductGrid products={result.items} /> : <p className="text-sm text-ink-soft">Masukkan kata kunci untuk mulai mencari produk.</p>}</div>
    </Container>
  );
}
