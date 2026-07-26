import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { BrandCard } from "@/components/product/brand-card";
import { getBrands } from "@/services/catalog.service";

export const metadata: Metadata = {
  title: "Brand",
  description: "Daftar brand gadget resmi yang tersedia di Kartika Catalog.",
};

export default async function BrandPage() {
  const brands = await getBrands();

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Brand" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Semua Brand</h1>
      <p className="mt-1 text-sm text-ink-soft">Temukan produk dari brand kepercayaan Anda.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {brands.map((b) => (
          <BrandCard key={b.slug} brand={b} />
        ))}
      </div>
    </Container>
  );
}
