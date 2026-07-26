"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Scale, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SearchBar } from "@/components/shared/search-bar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { navConfig, siteConfig } from "@/config/site.config";
import { useWishlist } from "@/hooks/use-wishlist";
import { useCompare } from "@/hooks/use-compare";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wishlist = useWishlist();
  const compare = useCompare();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base/90 backdrop-blur">
      <Container className="flex h-18 items-center gap-4 py-3">
        <button
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
          aria-label="Buka menu navigasi"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link href="/" className="focus-ring flex shrink-0 items-center gap-2 rounded-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-lg font-bold text-white">
            K
          </span>
          <span className="font-display text-lg font-bold text-ink">{siteConfig.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navConfig.main.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active ? "text-accent" : "text-ink-soft hover:text-ink"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden max-w-xs flex-1 md:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <Link href="/bandingkan" className="focus-ring relative inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-surface" aria-label="Bandingkan produk">
            <Scale className="h-4.5 w-4.5" />
            {compare.count > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                {compare.count}
              </span>
            )}
          </Link>
          <Link href="/wishlist" className="focus-ring relative inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-surface" aria-label="Wishlist saya">
            <Heart className="h-4.5 w-4.5" />
            {wishlist.count > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                {wishlist.count}
              </span>
            )}
          </Link>
          <ThemeToggle />
        </div>
      </Container>

      <div className="border-t border-line px-4 py-2.5 md:hidden">
        <SearchBar />
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              className="fixed inset-y-0 left-0 z-50 w-[82vw] max-w-xs bg-base p-5 shadow-soft-lg"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display text-lg font-bold">{siteConfig.shortName}</span>
                <button className="focus-ring rounded-lg p-1.5" aria-label="Tutup menu" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
                {navConfig.main.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-surface"
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
