"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

/** Search bar that navigates to /cari?q=... on submit. Used in Navbar and Home hero. */
export function SearchBar({ className, placeholder = "Cari produk, brand, atau kategori..." }: { className?: string; placeholder?: string }) {
  const router = useRouter();
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    router.push(`/cari?q=${encodeURIComponent(value.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} role="search" className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="Cari produk"
        className="focus-ring h-12 w-full rounded-full border border-line bg-base pl-11 pr-4 text-sm text-ink placeholder:text-ink-soft"
      />
    </form>
  );
}
