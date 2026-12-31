import Link from "next/link";
import { ChevronRight, Clock, Flame } from "lucide-react";
import { ArticleGridCard, ArticleHorizontalCard } from "@/components/ArticleCards";
import { BreakingTicker } from "@/components/BreakingTicker";
import { CategoryIcon } from "@/components/CategoryIcon";
import { HeroSlider } from "@/components/HeroSlider";
import { SafeImage } from "@/components/SafeImage";
import { Sidebar } from "@/components/Sidebar";
import { getCategories, getCategoryName, getPublishedArticles } from "@/lib/data";
import { formatDateVN } from "@/lib/utils";

export const revalidate = 60;

export default async function HomePage() {
  const [categories, articles] = await Promise.all([
    getCategories(),
    getPublishedArticles(),
  ]);

  const featured = articles.filter((a) => a.featured).slice(0, 5);
  const sliderArticles = featured.length > 0 ? featured : articles.slice(0, 4);
  const hotArticles = articles.filter((a) => a.is_hot).slice(0, 4);
  const rightHotList = hotArticles.length > 0 ? hotArticles : articles.slice(0, 4);

  return (
    <div>
      <BreakingTicker articles={rightHotList} />

      {/* Top News: Slider 8 cột + 4 Tin nóng 4 cột */}
      <section className="mb-10 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <HeroSlider articles={sliderArticles} categories={categories} />
        </div>

        <div className="lg:col-span-4">
          <div className="flex h-full flex-col rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-4 shadow-sm lg:h-[440px]">
            <div className="mb-3 flex items-center justify-between border-b-2 border-[#dc3545] pb-2">
              <h2 className="flex items-center gap-1.5 text-sm font-extrabold uppercase tracking-wide text-[#dc3545]">
                <Flame className="h-4 w-4" /> Tiêu điểm nóng
              </h2>
              <Link
                href="/chuyen-muc"
                className="text-xs font-semibold text-[var(--edu-text-muted)] hover:text-[var(--edu-primary)]"
              >
                Tất cả
              </Link>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3">
              {rightHotList.map((item) => (
                <Link
                  key={item.id}
                  href={`/bai-viet/${item.slug}`}
                  className="group flex items-start gap-3 border-b border-dashed border-[var(--edu-border)] pb-3 last:border-b-0 last:pb-0"
                >
                  <div className="h-[72px] w-28 shrink-0 overflow-hidden rounded-md bg-[var(--edu-surface-alt)]">
                    <SafeImage
                      src={item.image_url}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-[var(--edu-text)] transition group-hover:text-[var(--edu-primary)]">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-[var(--edu-text-muted)]">
                      <span className="font-semibold text-[var(--edu-primary)]">
                        {getCategoryName(categories, item.category_slug)}
                      </span>
                      <span>{formatDateVN(item.published_at)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nội dung chính & Sidebar */}
      <div className="grid gap-7 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          {/* Tin mới nhất */}
          <section>
            <div className="relative mb-5 flex items-center justify-between border-b-2 border-[var(--edu-border)] pb-2.5">
              <h2 className="flex items-center gap-2 text-lg font-extrabold uppercase tracking-tight text-[var(--edu-primary)]">
                <Clock className="h-5 w-5" /> Tin mới nhất
              </h2>
              <Link
                href="/chuyen-muc"
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-[var(--edu-text-muted)] hover:text-[var(--edu-primary)]"
              >
                Xem tất cả <ChevronRight className="h-4 w-4" />
              </Link>
              <span className="absolute -bottom-[2px] left-0 h-[2px] w-20 bg-[var(--edu-primary)]" />
            </div>

            <div className="space-y-4">
              {articles.slice(0, 4).map((article) => (
                <ArticleHorizontalCard
                  key={article.id}
                  article={article}
                  categories={categories}
                />
              ))}
            </div>
          </section>

          {/* Khối tin theo từng chuyên mục */}
          {categories.map((cat) => {
            const catArticles = articles
              .filter((a) => a.category_slug === cat.slug)
              .slice(0, 2);
            if (catArticles.length === 0) return null;

            return (
              <section key={cat.slug}>
                <div className="relative mb-5 flex items-center justify-between border-b-2 border-[var(--edu-border)] pb-2.5">
                  <h2 className="flex items-center gap-2 text-lg font-extrabold uppercase tracking-tight text-[var(--edu-primary)]">
                    <CategoryIcon name={cat.icon} className="h-5 w-5" />
                    {cat.name}
                  </h2>
                  <Link
                    href={`/chuyen-muc/${cat.slug}`}
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-[var(--edu-text-muted)] hover:text-[var(--edu-primary)]"
                  >
                    Xem thêm <ChevronRight className="h-4 w-4" />
                  </Link>
                  <span className="absolute -bottom-[2px] left-0 h-[2px] w-20 bg-[var(--edu-primary)]" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {catArticles.map((article) => (
                    <ArticleGridCard
                      key={article.id}
                      article={article}
                      categories={categories}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="lg:col-span-4">
          <Sidebar articles={articles} />
        </div>
      </div>
    </div>
  );
}
