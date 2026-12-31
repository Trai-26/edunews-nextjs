"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, ChevronLeft, ChevronRight, Eye, Flame, User } from "lucide-react";
import type { Article, Category } from "@/lib/types";
import { formatDateVN, formatViews } from "@/lib/utils";
import { SafeImage } from "./SafeImage";

interface HeroSliderProps {
  articles: Article[];
  categories: Category[];
}

export function HeroSlider({ articles, categories }: HeroSliderProps) {
  const [index, setIndex] = useState(0);
  const total = articles.length;

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => clearInterval(timer);
  }, [total]);

  if (total === 0) return null;
  const active = articles[index % total];
  const catName =
    categories.find((c) => c.slug === active.category_slug)?.name || active.category_slug;

  return (
    <div className="group relative h-[320px] overflow-hidden rounded-xl bg-slate-900 shadow-lg sm:h-[380px] lg:h-[440px]">
      <Link href={`/bai-viet/${active.slug}`} className="block h-full w-full">
        <SafeImage
          key={active.id}
          src={active.image_url}
          alt={active.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/92 via-slate-950/40 to-transparent p-5 text-white sm:p-7">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-[#dc3545] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
              <Flame className="h-3 w-3" /> Nổi bật
            </span>
            <span className="rounded bg-white/90 px-2 py-0.5 text-[11px] font-bold text-slate-900">
              {catName}
            </span>
          </div>

          <h2 className="font-serif text-xl font-bold leading-snug text-white drop-shadow sm:text-2xl lg:text-[26px]">
            {active.title}
          </h2>

          <p className="mt-2 hidden line-clamp-2 text-sm text-white/85 sm:block">
            {active.summary}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-white/75">
            <span className="inline-flex items-center gap-1">
              <User className="h-3.5 w-3.5" /> {active.author}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" /> {formatDateVN(active.published_at)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" /> {formatViews(active.views)} lượt xem
            </span>
          </div>
        </div>
      </Link>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
            aria-label="Slide trước"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/55 text-white backdrop-blur transition hover:bg-slate-900/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % total)}
            aria-label="Slide sau"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/55 text-white backdrop-blur transition hover:bg-slate-900/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
            {articles.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Xem bài ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-amber-400" : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
