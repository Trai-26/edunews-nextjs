"use client";

import { useMemo, useState } from "react";
import { Inbox, RotateCcw, Search } from "lucide-react";
import type { Article, Category } from "@/lib/types";
import { ArticleHorizontalCard } from "./ArticleCards";

interface Props {
  articles: Article[];
  categories: Category[];
  initialCategory?: string;
  initialQuery?: string;
}

const PER_PAGE = 6;

export function CategoryBrowser({
  articles,
  categories,
  initialCategory = "",
  initialQuery = "",
}: Props) {
  const [catSlug, setCatSlug] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<"newest" | "views">("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = articles.filter((a) => {
      if (catSlug && a.category_slug !== catSlug) return false;
      if (!q) return true;
      const catName =
        categories.find((c) => c.slug === a.category_slug)?.name.toLowerCase() || "";
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        catName.includes(q)
      );
    });
    if (sortBy === "views") {
      return [...list].sort((a, b) => b.views - a.views);
    }
    return [...list].sort(
      (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );
  }, [articles, categories, catSlug, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function reset() {
    setCatSlug("");
    setQuery("");
    setSortBy("newest");
    setPage(1);
  }

  return (
    <div>
      <div className="mb-5 rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-4 shadow-sm">
        <div className="grid gap-2.5 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--edu-text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Lọc theo tiêu đề, tác giả..."
              className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] py-2 pl-9 pr-3 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={catSlug}
              onChange={(e) => {
                setCatSlug(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)]"
            >
              <option value="">Tất cả chuyên mục</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as "newest" | "views");
                setPage(1);
              }}
              className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)]"
            >
              <option value="newest">Mới nhất</option>
              <option value="views">Xem nhiều nhất</option>
            </select>
          </div>
        </div>
        <div className="mt-2.5 text-xs text-[var(--edu-text-muted)]">
          Tìm thấy <strong className="text-[var(--edu-text)]">{filtered.length}</strong> bài viết
        </div>
      </div>

      {pageItems.length === 0 ? (
        <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] py-14 text-center shadow-sm">
          <Inbox className="mx-auto mb-3 h-10 w-10 text-[var(--edu-text-muted)]" />
          <h3 className="text-base font-bold text-[var(--edu-text)]">
            Không tìm thấy bài viết nào
          </h3>
          <p className="mb-4 mt-1 text-sm text-[var(--edu-text-muted)]">
            Hãy thử đổi từ khóa tìm kiếm hoặc chọn chuyên mục khác.
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--edu-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            <RotateCcw className="h-4 w-4" /> Xem tất cả bài viết
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {pageItems.map((article) => (
            <ArticleHorizontalCard
              key={article.id}
              article={article}
              categories={categories}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface)] px-3 py-1.5 text-sm font-semibold text-[var(--edu-text)] disabled:opacity-40"
          >
            &laquo;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPage(p);
                window.scrollTo({ top: 140, behavior: "smooth" });
              }}
              className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition ${
                p === safePage
                  ? "border-[var(--edu-primary)] bg-[var(--edu-primary)] text-white"
                  : "border-[var(--edu-border)] bg-[var(--edu-surface)] text-[var(--edu-text)] hover:bg-[var(--edu-surface-alt)]"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface)] px-3 py-1.5 text-sm font-semibold text-[var(--edu-text)] disabled:opacity-40"
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
}
