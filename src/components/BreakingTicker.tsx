"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Radio } from "lucide-react";
import type { Article } from "@/lib/types";

export function BreakingTicker({ articles }: { articles: Pick<Article, "id" | "slug" | "title">[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (articles.length <= 1) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % articles.length), 5000);
    return () => clearInterval(t);
  }, [articles.length]);

  if (articles.length === 0) return null;
  const current = articles[idx % articles.length];

  return (
    <div className="mb-5 flex items-center gap-3 overflow-hidden rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface)] px-3 py-2 shadow-sm">
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded bg-[#dc3545] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
        <Radio className="h-3.5 w-3.5" /> Tin nóng
      </span>
      <Link
        href={`/bai-viet/${current.slug}`}
        className="truncate text-sm font-medium text-[var(--edu-text)] transition hover:text-[var(--edu-primary)]"
      >
        {current.title}
      </Link>
    </div>
  );
}
