import Link from "next/link";
import { Calendar, Eye, Flame, User } from "lucide-react";
import type { Article, Category } from "@/lib/types";
import { formatDateVN, formatViews, isNewArticle } from "@/lib/utils";
import { SafeImage } from "./SafeImage";

interface CardProps {
  article: Article;
  categories: Category[];
}

export function ArticleGridCard({ article, categories }: CardProps) {
  const catName =
    categories.find((c) => c.slug === article.category_slug)?.name || article.category_slug;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/bai-viet/${article.slug}`} className="block h-44 overflow-hidden bg-[var(--edu-surface-alt)]">
        <SafeImage
          src={article.image_url}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/chuyen-muc/${article.category_slug}`}
            className="rounded bg-[var(--edu-primary-light)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--edu-primary)]"
          >
            {catName}
          </Link>
          {isNewArticle(article.published_at) && (
            <span className="rounded bg-[#f57c00] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
              Mới
            </span>
          )}
        </div>
        <h3 className="mt-2 line-clamp-2 text-[15px] font-bold leading-snug text-[var(--edu-text)] transition group-hover:text-[var(--edu-primary)]">
          <Link href={`/bai-viet/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="mt-1.5 flex-1 line-clamp-2 text-xs leading-relaxed text-[var(--edu-text-muted)]">
          {article.summary}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-[var(--edu-text-muted)]">
          <span className="inline-flex items-center gap-1">
            <User className="h-3.5 w-3.5" /> {article.author}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" /> {formatDateVN(article.published_at)}
          </span>
          <span className="ml-auto inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {formatViews(article.views)}
          </span>
        </div>
      </div>
    </article>
  );
}

export function ArticleHorizontalCard({ article, categories }: CardProps) {
  const catName =
    categories.find((c) => c.slug === article.category_slug)?.name || article.category_slug;

  return (
    <article className="group flex flex-col gap-4 rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-4 shadow-sm transition hover:shadow-md sm:flex-row">
      <Link
        href={`/bai-viet/${article.slug}`}
        className="block h-48 w-full shrink-0 overflow-hidden rounded-lg bg-[var(--edu-surface-alt)] sm:h-36 sm:w-56"
      >
        <SafeImage
          src={article.image_url}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/chuyen-muc/${article.category_slug}`}
            className="rounded bg-[var(--edu-primary-light)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--edu-primary)]"
          >
            {catName}
          </Link>
          {article.is_hot ? (
            <span className="inline-flex items-center gap-0.5 rounded bg-[#dc3545] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
              <Flame className="h-3 w-3" /> Nóng
            </span>
          ) : (
            isNewArticle(article.published_at) && (
              <span className="rounded bg-[#f57c00] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                Mới
              </span>
            )
          )}
        </div>
        <h3 className="mt-1.5 text-base font-bold leading-snug text-[var(--edu-text)] transition group-hover:text-[var(--edu-primary)]">
          <Link href={`/bai-viet/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[var(--edu-text-muted)]">
          {article.summary}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-2.5 text-xs text-[var(--edu-text-muted)]">
          <span className="inline-flex items-center gap-1">
            <User className="h-3.5 w-3.5" /> {article.author}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" /> {formatDateVN(article.published_at)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {formatViews(article.views)} lượt xem
          </span>
        </div>
      </div>
    </article>
  );
}
