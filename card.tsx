"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductCardSkeleton } from "@/components/product/product-card-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/hooks/use-wishlist";
import { products } from "@/lib/mock-data";
import type { Product } from "@/types";
import Link from "next/link";

export default function WishlistPage() {
  const wishlist = useWishlist();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const wishlistProducts: Product[] = products.filter((p) => wishlist.slugs.includes(p.slug));

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Wishlist" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Wishlist Saya</h1>
      <p className="mt-1 text-sm text-ink-soft">Produk yang Anda simpan untuk dipertimbangkan nanti.</p>

      <div className="mt-8">
        {!mounted ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : wishlistProducts.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Wishlist masih kosong"
            description="Tekan ikon hati pada produk untuk menyimpannya di sini."
            action={
              <Button asChild>
                <Link href="/produk">Jelajahi Produk</Link>
              </Button>
            }
          />
        ) : (
          <ProductGrid products={wishlistProducts} />
        )}
      </div>
    </Container>
  );
}
