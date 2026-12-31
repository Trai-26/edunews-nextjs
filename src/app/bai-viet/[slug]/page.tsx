import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Home, Newspaper } from "lucide-react";
import { ArticleGridCard } from "@/components/ArticleCards";
import { ArticleDetailClient } from "@/components/ArticleDetailClient";
import { Sidebar } from "@/components/Sidebar";
import {
  getArticleBySlug,
  getCategories,
  getCategoryName,
  getCommentsByArticleId,
  getPublishedArticles,
} from "@/lib/data";
import { getSiteUrl } from "@/lib/utils";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Không tìm thấy bài viết" };

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.published_at,
      authors: [article.author],
      images: article.image_url ? [{ url: article.image_url }] : undefined,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, categories, allArticles] = await Promise.all([
    getArticleBySlug(slug),
    getCategories(),
    getPublishedArticles(),
  ]);

  if (!article) notFound();

  const comments = await getCommentsByArticleId(article.id);
  const categoryName = getCategoryName(categories, article.category_slug);

  const sameCat = allArticles
    .filter((a) => a.category_slug === article.category_slug && a.id !== article.id)
    .slice(0, 2);
  const related =
    sameCat.length >= 2
      ? sameCat
      : [
          ...sameCat,
          ...allArticles
            .filter((a) => a.id !== article.id && !sameCat.some((s) => s.id === a.id))
            .slice(0, 2 - sameCat.length),
        ];

  // Dữ liệu có cấu trúc JSON-LD chuẩn SEO Google News
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    image: article.image_url ? [article.image_url] : undefined,
    datePublished: article.published_at,
    dateModified: article.updated_at || article.published_at,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: "EduNews" },
    mainEntityOfPage: `${getSiteUrl()}/bai-viet/${article.slug}`,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[var(--edu-text-muted)]">
        <Link href="/" className="inline-flex items-center gap-1 text-[var(--edu-primary)] hover:underline">
          <Home className="h-3.5 w-3.5" /> Trang chủ
        </Link>
        <span>/</span>
        <Link
          href={`/chuyen-muc/${article.category_slug}`}
          className="text-[var(--edu-primary)] hover:underline"
        >
          {categoryName}
        </Link>
        <span>/</span>
        <span className="max-w-xs truncate sm:max-w-md">{article.title}</span>
      </nav>

      <div className="grid gap-7 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ArticleDetailClient
            article={article}
            categoryName={categoryName}
            initialComments={comments}
          />

          {related.length > 0 && (
            <section className="mt-8">
              <div className="relative mb-5 border-b-2 border-[var(--edu-border)] pb-2.5">
                <h2 className="flex items-center gap-2 text-lg font-extrabold uppercase text-[var(--edu-primary)]">
                  <Newspaper className="h-5 w-5" /> Tin liên quan
                </h2>
                <span className="absolute -bottom-[2px] left-0 h-[2px] w-20 bg-[var(--edu-primary)]" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <ArticleGridCard key={item.id} article={item} categories={categories} />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="lg:col-span-4">
          <Sidebar articles={allArticles} />
        </div>
      </div>
    </div>
  );
}
