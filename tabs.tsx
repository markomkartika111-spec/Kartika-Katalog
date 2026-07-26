import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { getPromotions } from "@/services/catalog.service";
import { formatRupiah } from "@/lib/utils";
import { Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Promo",
  description: "Semua promo dan diskon gadget yang sedang berlangsung di Kartika Catalog.",
};

export default async function PromoPage() {
  const promotions = await getPromotions();

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Promo" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Promo Berlangsung</h1>
      <p className="mt-1 text-sm text-ink-soft">Nikmati penawaran spesial selama periode promo masih berlaku.</p>

      {promotions.length === 0 ? (
        <EmptyState icon={Tag} title="Belum ada promo aktif" description="Pantau terus halaman ini untuk penawaran terbaru." className="mt-8" />
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {promotions.map((promo) => (
            <Link key={promo.slug} href={`/promo/${promo.slug}`} className="focus-ring group overflow-hidden rounded-2xl border border-line bg-base shadow-soft transition-shadow hover:shadow-soft-lg">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={promo.bannerImage} alt={promo.title} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <Badge variant="accent">
                  {promo.discountType === "percent" ? `Diskon ${promo.discountValue}%` : `Potongan ${formatRupiah(promo.discountValue)}`}
                </Badge>
                <h2 className="mt-2 font-display text-lg font-bold text-ink">{promo.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{promo.description}</p>
                <p className="spec-chip mt-3 text-xs text-ink-soft">
                  Berlaku {new Date(promo.startDate).toLocaleDateString("id-ID")} – {new Date(promo.endDate).toLocaleDateString("id-ID")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Container>
  );
}
