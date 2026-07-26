import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { ProductGallery } from "@/components/product/product-gallery";
import { SpecTable } from "@/components/product/spec-table";
import { ProductWhatsAppButton } from "@/components/product/product-whatsapp-button";
import { WishlistButton } from "@/components/product/wishlist-button";
import { ShareButtons } from "@/components/product/share-buttons";
import { ProductGrid } from "@/components/product/product-grid";
import { SectionHeading } from "@/components/layout/section-heading";
import { getAllProductSlugs, getProductBySlug, getRelatedProducts } from "@/services/product.service";
import { siteConfig } from "@/config/site.config";
import { cn, formatRupiah } from "@/lib/utils";
import { Star } from "lucide-react";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produk Tidak Ditemukan" };

  const price = product.discountPrice ?? product.price;
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0]?.url }],
      type: "website",
    },
    alternates: { canonical: `${siteConfig.url}/produk/${product.slug}` },
    other: { "product:price:amount": String(price) },
  };
}

export const revalidate = 1800; // ISR: refresh product detail every 30 minutes

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 4);
  const price = product.discountPrice ?? product.price;
  const discountPct = product.discountPrice ? Math.round(100 - (product.discountPrice / product.price) * 100) : 0;
  const productUrl = `${siteConfig.url}/produk/${product.slug}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: product.images.map((img) => img.url),
    brand: { "@type": "Brand", name: product.brandName },
    offers: {
      "@type": "Offer",
      priceCurrency: "IDR",
      price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: productUrl,
    },
    aggregateRating: product.reviewCount > 0 ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount } : undefined,
  };

  return (
    <Container className="py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <Breadcrumb
        items={[
          { label: product.categoryName, href: `/kategori/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} videos={product.videos} productName={product.name} />

        <div>
          <p className="text-sm font-medium text-accent">{product.brandName}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="flex items-center gap-1 text-sm text-ink-soft">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-ink">{product.rating}</span>
              <span>({product.reviewCount} ulasan)</span>
            </span>
            <span className="spec-chip text-xs text-ink-soft">{product.viewsCount} dilihat</span>
            <Badge variant={product.stock > 0 ? "success" : "default"}>{product.stock > 0 ? `Stok: ${product.stock}` : "Stok Habis"}</Badge>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            {product.discountPrice ? (
              <>
                <span className="font-display text-3xl font-bold text-accent">{formatRupiah(product.discountPrice)}</span>
                <span className="text-base text-ink-soft line-through">{formatRupiah(product.price)}</span>
                <Badge variant="soft">-{discountPct}%</Badge>
              </>
            ) : (
              <span className="font-display text-3xl font-bold text-ink">{formatRupiah(product.price)}</span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-soft">{product.shortDescription}</p>

          {product.variants.length > 1 && (
            <div className="mt-5">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-soft">Pilih Varian</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <span
                    key={v.id}
                    className={cn(
                      "spec-chip cursor-default rounded-xl border px-3 py-2 text-xs",
                      i === 0 ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-ink-soft"
                    )}
                  >
                    {v.variantName}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ProductWhatsAppButton product={product} />
            <WishlistButton product={product} />
          </div>

          <div className="mt-4">
            <ShareButtons url={productUrl} title={product.name} />
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <h2 className="mb-2 font-display text-lg font-semibold text-ink">Spesifikasi</h2>
            <SpecTable specifications={product.specifications} />
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <h2 className="mb-2 font-display text-lg font-semibold text-ink">Deskripsi</h2>
            <p className="text-sm leading-relaxed text-ink-soft">{product.description}</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <SectionHeading eyebrow="Rekomendasi" title="Produk Terkait" />
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </div>
      )}
    </Container>
  );
}
