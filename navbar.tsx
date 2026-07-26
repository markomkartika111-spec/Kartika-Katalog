import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { CategoryCard } from "@/components/product/category-card";
import { getCategories } from "@/services/catalog.service";

export const metadata: Metadata = {
  title: "Kategori",
  description: "Jelajahi produk gadget berdasarkan kategori: smartphone, laptop, audio, wearable, tablet, dan aksesoris.",
};

export default async function KategoriPage() {
  const categories = await getCategories();

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Kategori" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Semua Kategori</h1>
      <p className="mt-1 text-sm text-ink-soft">Pilih kategori untuk melihat produk yang tersedia.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>
    </Container>
  );
}
