import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Home } from "lucide-react";
import { CategoryBrowser } from "@/components/CategoryBrowser";
import { CategoryIcon } from "@/components/CategoryIcon";
import { Sidebar } from "@/components/Sidebar";
import { getCategories, getPublishedArticles } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return { title: "Không tìm thấy chuyên mục" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, articles] = await Promise.all([
    getCategories(),
    getPublishedArticles(),
  ]);

  const current = categories.find((c) => c.slug === slug);
  if (!current) notFound();

  return (
    <div>
      <nav className="mb-4 flex items-center gap-2 text-xs text-[var(--edu-text-muted)]">
        <Link href="/" className="inline-flex items-center gap-1 text-[var(--edu-primary)] hover:underline">
          <Home className="h-3.5 w-3.5" /> Trang chủ
        </Link>
        <span>/</span>
        <Link href="/chuyen-muc" className="text-[var(--edu-primary)] hover:underline">
          Chuyên mục
        </Link>
        <span>/</span>
        <span>{current.name}</span>
      </nav>

      <div className="mb-6 rounded-xl border border-[var(--edu-border)] border-l-4 border-l-[var(--edu-primary)] bg-[var(--edu-surface)] p-5 shadow-sm">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[var(--edu-primary)]">
          <CategoryIcon name={current.icon} className="h-6 w-6" />
          {current.name}
        </h1>
        <p className="mt-1 text-sm text-[var(--edu-text-muted)]">{current.description}</p>
      </div>

      <div className="grid gap-7 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CategoryBrowser
            articles={articles}
            categories={categories}
            initialCategory={current.slug}
          />
        </div>
        <div className="lg:col-span-4">
          <Sidebar articles={articles} />
        </div>
      </div>
    </div>
  );
}
