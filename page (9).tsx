import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { HeroBanner } from "@/components/shared/hero-banner";
import { SearchBar } from "@/components/shared/search-bar";
import { ProductCard } from "@/components/product/product-card";
import { CategoryCard } from "@/components/product/category-card";
import { BrandCard } from "@/components/product/brand-card";
import { Badge } from "@/components/ui/badge";
import { formatRupiah } from "@/lib/utils";
import { getBanners, getBrands, getCategories, getArticles, getPromotions } from "@/services/catalog.service";
import { getFeaturedProducts, getNewProducts, getPopularProducts } from "@/services/product.service";

export const revalidate = 3600; // ISR: refresh homepage content every hour

export const metadata: Metadata = {
  title: "Beranda",
  description: "Jelajahi katalog gadget dan aksesoris terbaru — smartphone, laptop, audio, wearable, dan lainnya dengan spesifikasi lengkap.",
};

export default async function HomePage() {
  const [banners, categories, brands, articles, promotions, featured, newest, popular] = await Promise.all([
    getBanners(),
    getCategories(),
    getBrands(),
    getArticles(),
    getPromotions(),
    getFeaturedProducts(8),
    getNewProducts(8),
    getPopularProducts(8),
  ]);

  return (
    <div className="pb-20">
      {/* Hero */}
      <Container className="pt-6 sm:pt-10">
        <HeroBanner banners={banners} />
        <div className="mx-auto -mt-7 max-w-xl px-4 sm:hidden">
          <SearchBar />
        </div>
      </Container>

      {/* Kategori */}
      <Container className="mt-14 sm:mt-20">
        <SectionHeading eyebrow="Jelajahi" title="Kategori Produk" href="/kategori" />
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </Container>

      {/* Produk Unggulan (featured) */}
      {featured.length > 0 && (
        <Container className="mt-14 sm:mt-20">
          <SectionHeading eyebrow="Pilihan Kami" title="Produk Unggulan" href="/produk" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        </Container>
      )}

      {/* Promo */}
      {promotions.length > 0 && (
        <Container className="mt-14 sm:mt-20">
          <SectionHeading eyebrow="Jangan Lewatkan" title="Promo Berlangsung" href="/promo" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {promotions.map((promo) => (
              <Link
                key={promo.slug}
                href={`/promo/${promo.slug}`}
                className="focus-ring group relative flex items-end overflow-hidden rounded-2xl border border-line shadow-soft"
              >
                <div className="relative aspect-[16/8] w-full">
                  <Image src={promo.bannerImage} alt={promo.title} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-5">
                  <Badge variant="accent">
                    {promo.discountType === "percent" ? `Diskon ${promo.discountValue}%` : `Potongan ${formatRupiah(promo.discountValue)}`}
                  </Badge>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{promo.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      )}

      {/* Produk Terbaru */}
      <Container className="mt-14 sm:mt-20">
        <SectionHeading eyebrow="Baru Datang" title="Produk Terbaru" href="/produk?sort=terbaru" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {newest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>

      {/* Produk Populer */}
      <Container className="mt-14 sm:mt-20">
        <SectionHeading eyebrow="Trending" title="Produk Populer" href="/produk?sort=terlaris" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>

      {/* Brand */}
      <Container className="mt-14 sm:mt-20">
        <SectionHeading eyebrow="Terpercaya" title="Brand Pilihan" href="/brand" />
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-7">
          {brands.map((b) => (
            <BrandCard key={b.slug} brand={b} />
          ))}
        </div>
      </Container>

      {/* Artikel */}
      <Container className="mt-14 sm:mt-20">
        <SectionHeading eyebrow="Baca Juga" title="Artikel & Tips Gadget" href="/artikel" />
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <Link key={article.slug} href={`/artikel/${article.slug}`} className="focus-ring group rounded-2xl border border-line bg-base shadow-soft transition-shadow hover:shadow-soft-lg">
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
                <Image src={article.coverImage} alt={article.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <Badge variant="soft">{article.category}</Badge>
                <h3 className="mt-2 line-clamp-2 font-display text-base font-semibold text-ink">{article.title}</h3>
                <p className="spec-chip mt-2 text-xs text-ink-soft">{article.readingMinutes} menit baca</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
