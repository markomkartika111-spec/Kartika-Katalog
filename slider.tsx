"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Scale, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/hooks/use-compare";
import { products } from "@/lib/mock-data";
import { formatRupiah } from "@/lib/utils";
import type { Product } from "@/types";

export default function BandingkanPage() {
  const compare = useCompare();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const compareProducts: Product[] = products.filter((p) => compare.slugs.includes(p.slug));
  const specKeys = Array.from(new Set(compareProducts.flatMap((p) => Object.keys(p.specs))));

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Bandingkan Produk" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Bandingkan Produk</h1>
      <p className="mt-1 text-sm text-ink-soft">Bandingkan spesifikasi hingga 3 produk sekaligus, sisi bersisi.</p>

      {!mounted ? null : compareProducts.length === 0 ? (
        <EmptyState
          icon={Scale}
          title="Belum ada produk untuk dibandingkan"
          description="Tekan ikon timbangan pada kartu produk untuk menambahkannya ke sini."
          className="mt-8"
          action={
            <Button asChild>
              <Link href="/produk">Jelajahi Produk</Link>
            </Button>
          }
        />
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-line">
            <thead>
              <tr>
                <th className="w-40 bg-surface p-4 text-left text-xs font-semibold uppercase tracking-wide text-ink-soft">Produk</th>
                {compareProducts.map((p) => (
                  <th key={p.id} className="bg-surface p-4 text-left align-top">
                    <button
                      onClick={() => compare.toggle(p.slug, p.name)}
                      aria-label={`Hapus ${p.name} dari perbandingan`}
                      className="focus-ring mb-2 flex items-center gap-1 text-xs text-ink-soft hover:text-accent"
                    >
                      <X className="h-3.5 w-3.5" /> Hapus
                    </button>
                    <div className="relative mb-2 aspect-square w-20 overflow-hidden rounded-xl bg-base">
                      <Image src={p.images[0]?.url} alt={p.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <Link href={`/produk/${p.slug}`} className="focus-ring line-clamp-2 text-sm font-semibold text-ink hover:text-accent">
                      {p.name}
                    </Link>
                    <p className="mt-1 text-sm font-bold text-accent">{formatRupiah(p.discountPrice ?? p.price)}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specKeys.map((key, i) => (
                <tr key={key} className={i % 2 === 0 ? "bg-base" : "bg-surface/50"}>
                  <td className="p-4 text-sm font-medium text-ink-soft">{key}</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="spec-chip p-4 text-sm text-ink">
                      {p.specs[key] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="bg-base">
                <td className="p-4 text-sm font-medium text-ink-soft">Rating</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-sm text-ink">
                    {p.rating} ({p.reviewCount} ulasan)
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}
