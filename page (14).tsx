import Link from "next/link";
import { Compass } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/shared/search-bar";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-soft">
        <Compass className="h-7 w-7 text-accent" />
      </div>
      <p className="spec-chip mt-6 text-sm uppercase tracking-wider text-accent">Error 404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Halaman Tidak Ditemukan</h1>
      <p className="mt-3 max-w-md text-sm text-ink-soft">
        Halaman yang Anda cari mungkin sudah dipindahkan atau tidak lagi tersedia. Coba cari produk yang Anda maksud, atau kembali ke beranda.
      </p>
      <div className="mt-6 w-full max-w-sm">
        <SearchBar />
      </div>
      <Button asChild className="mt-6">
        <Link href="/">Kembali ke Beranda</Link>
      </Button>
    </Container>
  );
}
