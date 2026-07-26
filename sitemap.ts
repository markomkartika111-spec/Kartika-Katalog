import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppLink } from "@/lib/utils";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Kartika Catalog melalui WhatsApp, email, atau kunjungi toko kami langsung.",
};

export default function KontakPage() {
  const waHref = buildWhatsAppLink(siteConfig.whatsappNumber, "Halo, saya ingin bertanya seputar produk di Kartika Catalog.");
  const mapsQuery = encodeURIComponent(siteConfig.contact.mapsEmbedQuery);

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Kontak" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Hubungi Kami</h1>
      <p className="mt-1 max-w-xl text-sm text-ink-soft">Tim kami siap membantu pertanyaan seputar produk, stok, maupun after-sales.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <div className="flex gap-3 rounded-2xl border border-line bg-base p-5 shadow-soft">
            <MapPin className="h-5 w-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-display text-sm font-semibold text-ink">Alamat Toko</h3>
              <p className="mt-1 text-sm text-ink-soft">{siteConfig.contact.address}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl border border-line bg-base p-5 shadow-soft">
            <Phone className="h-5 w-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-display text-sm font-semibold text-ink">Telepon</h3>
              <p className="mt-1 text-sm text-ink-soft">{siteConfig.contact.phone}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl border border-line bg-base p-5 shadow-soft">
            <Mail className="h-5 w-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-display text-sm font-semibold text-ink">Email</h3>
              <p className="mt-1 text-sm text-ink-soft">{siteConfig.contact.email}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl border border-line bg-base p-5 shadow-soft">
            <Clock className="h-5 w-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-display text-sm font-semibold text-ink">Jam Operasional</h3>
              <p className="mt-1 text-sm text-ink-soft">{siteConfig.contact.hours}</p>
            </div>
          </div>

          <Button asChild size="lg" className="w-full gap-2">
            <a href={waHref} target="_blank" rel="noreferrer">
              <MessageCircle className="h-5 w-5" /> Chat via WhatsApp
            </a>
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
          <iframe
            title="Lokasi Kartika Catalog"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            className="h-full min-h-[380px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Container>
  );
}
