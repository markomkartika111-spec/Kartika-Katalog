import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { ProductGrid } from "@/components/product/product-grid";
import { products } from "@/lib/mock-data";
import { getPromotionBySlug, getPromotions } from "@/services/catalog.service";
import { formatRupiah } from "@/lib/utils";

export async function generateStaticParams() {
  const promotions = await getPromotions();
  return promotions.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const promo = await getPromotionBySlug(slug);
  if (!promo) return { title: "Promo Tidak Ditemukan" };
  return { title: promo.title, description: promo.description };
}

export default async function PromoDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const promo = await getPromotionBySlug(slug);
  if (!promo) notFound();

  const promoProducts = products.filter((p) => promo.productSlugs.includes(p.slug) && p.status === "published");

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Promo", href: "/promo" }, { label: promo.title }]} />

      <div className="mt-6 overflow-hidden rounded-3xl border border-line">
        <div className="relative aspect-[16/7]">
          <Image src={promo.bannerImage} alt={promo.title} fill sizes="100vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-10">
            <Badge variant="accent">
              {promo.discountType === "percent" ? `Diskon ${promo.discountValue}%` : `Potongan ${formatRupiah(promo.discountValue)}`}
            </Badge>
            <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">{promo.title}</h1>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-soft">{promo.description}</p>
      <p className="spec-chip mt-2 text-xs text-ink-soft">
        Periode: {new Date(promo.startDate).toLocaleDateString("id-ID")} – {new Date(promo.endDate).toLocaleDateString("id-ID")}
      </p>

      <div className="mt-8">
        <h2 className="mb-4 font-display text-lg font-semibold text-ink">Produk dalam Promo Ini</h2>
        <ProductGrid products={promoProducts} />
      </div>
    </Container>
  );
}
