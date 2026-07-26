"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Banner } from "@/types";

export function HeroBanner({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % banners.length), 5500);
    return () => clearInterval(timer);
  }, [banners.length]);

  const banner = banners[index];

  return (
    <div className="circuit-trace relative overflow-hidden rounded-3xl border border-line">
      <div className="relative aspect-[16/9] sm:aspect-[21/9]">
        <AnimatePresence mode="wait">
          <motion.div key={banner.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
            <Image src={banner.imageUrl} alt={banner.title} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-xl p-6 sm:p-10">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="spec-chip mb-2 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white"
              >
                Kartika Catalog
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="font-display text-2xl font-bold text-white sm:text-4xl"
              >
                {banner.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-2 text-sm text-white/85 sm:text-base"
              >
                {banner.subtitle}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                <Link
                  href={banner.linkUrl}
                  className="focus-ring mt-4 inline-flex items-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white/90"
                >
                  {banner.ctaLabel}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={() => setIndex((i) => (i - 1 + banners.length) % banners.length)}
        aria-label="Banner sebelumnya"
        className="focus-ring absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-base/80 text-ink backdrop-blur hover:bg-base"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={() => setIndex((i) => (i + 1) % banners.length)}
        aria-label="Banner berikutnya"
        className="focus-ring absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-base/80 text-ink backdrop-blur hover:bg-base"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute bottom-3 right-4 flex gap-1.5">
        {banners.map((b, i) => (
          <button
            key={b.id}
            onClick={() => setIndex(i)}
            aria-label={`Ke banner ${i + 1}`}
            className={cn("h-1.5 rounded-full transition-all", i === index ? "w-6 bg-white" : "w-1.5 bg-white/50")}
          />
        ))}
      </div>
    </div>
  );
}
