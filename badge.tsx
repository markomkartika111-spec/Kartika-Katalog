import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { getArticles } from "@/services/catalog.service";

export const metadata: Metadata = {
  title: "Artikel",
  description: "Tips memilih gadget, review, dan edukasi teknologi dari tim Kartika Catalog.",
};

export default async function ArtikelPage() {
  const articles = await getArticles();

  return (
    <Container className="py-8">
      <Breadcrumb items={[{ label: "Artikel" }]} />
      <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">Artikel & Tips Gadget</h1>
      <p className="mt-1 text-sm text-ink-soft">Panduan singkat sebelum Anda memutuskan membeli gadget.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Link key={article.slug} href={`/artikel/${article.slug}`} className="focus-ring group overflow-hidden rounded-2xl border border-line bg-base shadow-soft transition-shadow hover:shadow-soft-lg">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={article.coverImage} alt={article.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <Badge variant="soft">{article.category}</Badge>
              <h2 className="mt-2 line-clamp-2 font-display text-base font-semibold text-ink">{article.title}</h2>
              <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{article.excerpt}</p>
              <p className="spec-chip mt-3 text-xs text-ink-soft">
                {new Date(article.publishedAt).toLocaleDateString("id-ID")} · {article.readingMinutes} menit baca
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
