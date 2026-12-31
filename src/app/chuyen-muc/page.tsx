import type { Metadata } from "next";
import Link from "next/link";
import { Home, Newspaper } from "lucide-react";
import { CategoryBrowser } from "@/components/CategoryBrowser";
import { Sidebar } from "@/components/Sidebar";
import { getCategories, getPublishedArticles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tất cả tin tức giáo dục",
  description:
    "Tổng hợp tin tức tuyển sinh, du học, phương pháp học, chính sách và công nghệ giáo dục.",
};

export const revalidate = 60;

export default async function AllCategoriesPage() {
  const [categories, articles] = await Promise.all([
    getCategories(),
    getPublishedArticles(),
  ]);

  return (
    <div>
      <nav className="mb-4 flex items-center gap-2 text-xs text-[var(--edu-text-muted)]">
        <Link href="/" className="inline-flex items-center gap-1 text-[var(--edu-primary)] hover:underline">
          <Home className="h-3.5 w-3.5" /> Trang chủ
        </Link>
        <span>/</span>
        <span>Tất cả tin tức</span>
      </nav>

      <div className="mb-6 rounded-xl border border-[var(--edu-border)] border-l-4 border-l-[var(--edu-primary)] bg-[var(--edu-surface)] p-5 shadow-sm">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[var(--edu-primary)]">
          <Newspaper className="h-6 w-6" /> Tất cả bài viết
        </h1>
        <p className="mt-1 text-sm text-[var(--edu-text-muted)]">
          Tổng hợp đầy đủ tin tức tuyển sinh, du học, phương pháp học, chính sách và công nghệ
          giáo dục.
        </p>
      </div>

      <div className="grid gap-7 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CategoryBrowser articles={articles} categories={categories} />
        </div>
        <div className="lg:col-span-4">
          <Sidebar articles={articles} />
        </div>
      </div>
    </div>
  );
}
