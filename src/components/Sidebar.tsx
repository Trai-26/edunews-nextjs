import Link from "next/link";
import { Eye, TrendingUp } from "lucide-react";
import type { Article } from "@/lib/types";
import { formatViews } from "@/lib/utils";
import { CountdownWidget } from "./CountdownWidget";
import { NewsletterWidget } from "./NewsletterWidget";

export function Sidebar({ articles }: { articles: Article[] }) {
  const mostRead = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <aside className="space-y-5">
      <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 border-b-2 border-[var(--edu-primary)] pb-2 text-sm font-extrabold uppercase tracking-wide text-[var(--edu-primary)]">
          <TrendingUp className="h-4 w-4" /> Tin đọc nhiều
        </h3>
        <div className="divide-y divide-dashed divide-[var(--edu-border)]">
          {mostRead.map((item, idx) => (
            <Link
              key={item.id}
              href={`/bai-viet/${item.slug}`}
              className="group flex items-start gap-3 py-3 first:pt-1 last:pb-0"
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-extrabold ${
                  idx === 0
                    ? "bg-[#dc3545] text-white"
                    : idx === 1
                    ? "bg-[#f57c00] text-white"
                    : idx === 2
                    ? "bg-[#0d47a1] text-white"
                    : "bg-[var(--edu-surface-alt)] text-[var(--edu-text-muted)]"
                }`}
              >
                {idx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--edu-text)] transition group-hover:text-[var(--edu-primary)]">
                  {item.title}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--edu-text-muted)]">
                  <Eye className="h-3.5 w-3.5" /> {formatViews(item.views)} lượt xem
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <CountdownWidget />
      <NewsletterWidget />
    </aside>
  );
}
