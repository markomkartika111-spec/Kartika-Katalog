# Kartika Catalog — Frontend Customer

Frontend customer-facing untuk Kartika Catalog, dibangun dengan Next.js 15 (App Router), TypeScript, TailwindCSS, Shadcn-style UI primitives, dan Framer Motion. Admin Dashboard **belum** dibuat (sesuai instruksi tahap ini) — hanya sisi customer.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Build production:
```bash
npm run build
npm run start
```

## Struktur penting

- `app/` — semua halaman (App Router), mengikuti sitemap blueprint tahap 1
- `components/ui/` — primitive UI (button, badge, dialog, select, dll — gaya shadcn)
- `components/shared/` — Navbar, Footer, SearchBar, ThemeToggle, dll
- `components/product/` — ProductCard, FilterSidebar, ProductGallery, SpecTable, dll
- `services/` — **data access layer**. Saat ini membaca dari `lib/mock-data.ts`.
  Saat backend Supabase siap, cukup ganti isi fungsi di `services/*.service.ts`
  menjadi query Supabase — halaman di `app/` tidak perlu diubah.
- `actions/` — Server Actions (dipakai untuk infinite scroll produk)
- `hooks/` — `use-wishlist`, `use-compare` (localStorage), `use-debounce`
- `types/` — kontrak tipe data (Product, Category, Brand, dst.)
- `config/site.config.ts` — nama toko, nomor WhatsApp, kontak, navigasi

## Data dummy → Supabase

Saat mulai integrasi backend:
1. Buat tabel sesuai `database/schema.sql` dari blueprint tahap 1
2. Ganti isi `services/product.service.ts` dan `services/catalog.service.ts`
   agar memanggil `supabase.from(...)` alih-alih membaca `lib/mock-data.ts`
3. Tipe di `types/index.d.ts` bisa disinkronkan dengan tipe hasil generate Supabase

## Font

Saat ini memakai font-stack sistem melalui CSS variable (`--font-display`,
`--font-body`, `--font-mono` di `app/globals.css`) agar build tidak bergantung
pada akses internet ke Google Fonts. Untuk memakai font asli (Plus Jakarta Sans,
Inter, JetBrains Mono), aktifkan kembali `next/font/google` di `app/layout.tsx`
(butuh akses internet saat build) atau `next/font/local` dengan file `.woff2`
yang di-hosting sendiri.

## Gambar produk

Gambar memakai Unsplash sebagai placeholder (`lib/mock-data.ts`). Ganti ke
Supabase Storage saat data produk asli sudah tersedia — domain sudah
disiapkan di `next.config.ts` (`**.supabase.co`).

## Catatan fitur

- **Infinite scroll + pagination**: halaman `/produk` memuat otomatis saat
  scroll ke bawah (infinite scroll), sekaligus tetap menampilkan nomor halaman
  yang bisa diklik/di-crawl mesin pencari (`components/product/pagination.tsx`).
- **Wishlist & Bandingkan**: disimpan di localStorage browser (belum terhubung
  ke akun/user — akan memakai tabel `favorites` + Supabase Auth di tahap backend).
- **WhatsApp CTA**: nomor & pesan default diatur di `config/site.config.ts`.
