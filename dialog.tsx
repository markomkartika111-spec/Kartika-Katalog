import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { getArticleBySlug, getArticles, getRelatedArticles } from "@/services/catalog.service";
import { siteConfig } from "@/config/site.config";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, images: [{ url: article.coverImage }], type: "article" },
    alternates: { canonical: `${siteConfig.url}/artikel/${article.slug}` },
  };
}

export default async function ArtikelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    image: [article.coverImage],
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: article.author },
  };

  return (
    <Container className="py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Breadcrumb items={[{ label: "Artikel", href: "/artikel" }, { label: article.title }]} />

      <article className="mx-auto mt-6 max-w-3xl">
        <Badge variant="soft">{article.category}</Badge>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink sm:text-4xl">{article.title}</h1>
        <p className="spec-chip mt-3 text-sm text-ink-soft">
          {article.author} · {new Date(article.publishedAt).toLocaleDateString("id-ID")} · {article.readingMinutes} menit baca
        </p>

        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image src={article.coverImage} alt={article.title} fill sizes="(max-width: 1024px) 100vw, 768px" className="object-cover" priority />
        </div>

        <div className="prose prose-neutral mt-8 max-w-none text-[15px] leading-relaxed text-ink-soft">
          <p>{article.content}</p>
        </div>
      </article>

      {related.length > 0 && (
        <div className="mx-auto mt-14 max-w-3xl border-t border-line pt-8">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Artikel Terkait</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/artikel/${r.slug}`} className="focus-ring group rounded-xl border border-line p-3 hover:bg-surface">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image src={r.coverImage} alt={r.title} fill sizes="200px" className="object-cover" />
                </div>
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-ink">{r.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
