import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { siteConfig } from "@/config/site.config";
import { ShieldCheck, Truck, Headphones, BadgeCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kartika Catalog adalah toko gadget dan aksesoris tepercaya dengan produk 100% original dan garansi resmi.",
};

const values = [
  { icon: BadgeCheck, title: "100% Original", desc: "Seluruh produk bergaransi resmi distributor." },
  { icon: ShieldCheck, title: "Belanja Aman", desc: "Transaksi dan data pelanggan terlindungi." },
  { icon: Truck, title: "Pengiriman Cepat", desc: "Dikirim ke seluruh Indonesia dengan mitra logistik terpercaya." },
  { icon: Headphones, title: "Sales Responsif", desc: "Tim sales siap membantu via WhatsApp setiap hari." },
];

export default function TentangPage() {
  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Tentang Kami" }]} />

      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-4xl">Tentang {siteConfig.name}</h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {siteConfig.name} hadir sebagai katalog gadget dan aksesoris tepercaya, menghadirkan spesifikasi produk yang
            jelas dan harga yang transparan. Kami percaya proses belanja gadget seharusnya sederhana: cari produk,
            bandingkan spesifikasi, lalu konsultasikan langsung dengan tim sales kami via WhatsApp sebelum memutuskan.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Setiap produk yang kami tampilkan telah melalui kurasi tim internal, memastikan kondisi, garansi, dan
            ketersediaan stok selalu akurat.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
          <Image
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1000&h=750&fit=crop&q=80"
            alt="Tim Kartika Catalog"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div key={v.title} className="rounded-2xl border border-line bg-base p-5 shadow-soft">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft">
              <v.icon className="h-5 w-5 text-accent" />
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold text-ink">{v.title}</h3>
            <p className="mt-1 text-xs text-ink-soft">{v.desc}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
