"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookMarked,
  Calendar,
  Home,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import type { Article, Category } from "@/lib/types";
import { formatDateVN } from "@/lib/utils";
import { SafeImage } from "./SafeImage";

interface HeaderProps {
  categories: Category[];
  searchArticles: Pick<Article, "id" | "slug" | "title" | "summary" | "category_slug" | "image_url" | "published_at">[];
}

export function Header({ categories, searchArticles }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [dateLabel, setDateLabel] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved =
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(saved);

    const now = new Date();
    const formatted = now.toLocaleDateString("vi-VN", {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    setDateLabel(formatted.charAt(0).toUpperCase() + formatted.slice(1));
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setShowDropdown(false);
  }, [pathname]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("edunews-theme", next);
  }

  const quickResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        (categories.find((c) => c.slug === a.category_slug)?.name || "")
          .toLowerCase()
          .includes(q)
    );
  }, [query, searchArticles, categories]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setShowDropdown(false);
    router.push(`/tim-kiem?q=${encodeURIComponent(q)}`);
  }

  const isHome = pathname === "/";
  const isContact = pathname === "/lien-he";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      {/* Topbar */}
      <header className="border-b border-[var(--edu-border)] bg-[var(--edu-surface)] py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5 text-[var(--edu-primary)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d47a1] to-[#1976d2] text-white shadow-md">
                <BookMarked className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-2xl font-extrabold tracking-tight">EduNews</span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[var(--edu-text-muted)]">
                  Báo điện tử giáo dục
                </span>
              </span>
            </Link>
            {dateLabel && (
              <div className="hidden items-center gap-1.5 border-l border-[var(--edu-border)] pl-4 text-sm text-[var(--edu-text-muted)] lg:flex">
                <Calendar className="h-4 w-4" />
                <span>{dateLabel}</span>
              </div>
            )}
          </div>

          <div className="flex flex-1 items-center justify-end gap-2 md:flex-none">
            <div ref={searchRef} className="relative w-full max-w-xs md:w-72">
              <form onSubmit={handleSubmit}>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Tìm tin tức giáo dục..."
                  aria-label="Tìm kiếm bài viết"
                  className="w-full rounded-full border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] py-2 pl-4 pr-10 text-sm text-[var(--edu-text)] outline-none transition focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
                />
                <button
                  type="submit"
                  aria-label="Tìm kiếm"
                  className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--edu-text-muted)] transition hover:bg-[var(--edu-primary-light)] hover:text-[var(--edu-primary)]"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>

              {showDropdown && query.trim().length > 0 && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-50 max-h-96 w-[min(400px,92vw)] overflow-y-auto rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] shadow-xl">
                  {quickResults.length === 0 ? (
                    <div className="p-4 text-center text-sm text-[var(--edu-text-muted)]">
                      Không tìm thấy bài viết cho &ldquo;{query}&rdquo;.
                    </div>
                  ) : (
                    <>
                      {quickResults.slice(0, 6).map((item) => {
                        const catName =
                          categories.find((c) => c.slug === item.category_slug)?.name ||
                          item.category_slug;
                        return (
                          <Link
                            key={item.id}
                            href={`/bai-viet/${item.slug}`}
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 border-b border-[var(--edu-border)] p-3 transition last:border-b-0 hover:bg-[var(--edu-surface-alt)]"
                          >
                            <div className="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-[var(--edu-surface-alt)]">
                              <SafeImage src={item.image_url} alt={item.title} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--edu-text)]">
                                {item.title}
                              </div>
                              <div className="mt-1 text-xs text-[var(--edu-text-muted)]">
                                <span className="font-semibold text-[var(--edu-primary)]">
                                  {catName}
                                </span>{" "}
                                &bull; {formatDateVN(item.published_at)}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                      {quickResults.length > 6 && (
                        <Link
                          href={`/tim-kiem?q=${encodeURIComponent(query.trim())}`}
                          onClick={() => setShowDropdown(false)}
                          className="block border-t border-[var(--edu-border)] py-2.5 text-center text-xs font-semibold text-[var(--edu-primary)] hover:bg-[var(--edu-surface-alt)]"
                        >
                          Xem tất cả {quickResults.length} kết quả →
                        </Link>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title={theme === "dark" ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"}
              aria-label="Chuyển chế độ Sáng/Tối"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] text-[var(--edu-text)] transition hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[var(--edu-navbar-bg)] shadow-md">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between lg:hidden">
            <span className="py-3 text-xs font-semibold uppercase tracking-wider text-white/80">
              Chuyên mục
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              className="my-2 rounded-md border border-white/30 p-1.5 text-white"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div
            className={`${
              menuOpen ? "flex" : "hidden"
            } flex-col pb-3 lg:flex lg:flex-row lg:items-center lg:justify-between lg:pb-0`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center">
              <Link
                href="/"
                className={`relative flex items-center gap-1.5 whitespace-nowrap px-3.5 py-3 text-sm font-semibold transition hover:bg-white/10 hover:text-white ${
                  isHome ? "bg-white/15 text-white" : "text-white/90"
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Trang chủ</span>
                {isHome && (
                  <span className="absolute bottom-0 left-3 right-3 hidden h-[3px] rounded-t bg-amber-400 lg:block" />
                )}
              </Link>

              {categories.map((cat) => {
                const active = pathname === `/chuyen-muc/${cat.slug}`;
                return (
                  <Link
                    key={cat.slug}
                    href={`/chuyen-muc/${cat.slug}`}
                    className={`relative whitespace-nowrap px-3.5 py-3 text-sm font-semibold transition hover:bg-white/10 hover:text-white ${
                      active ? "bg-white/15 text-white" : "text-white/90"
                    }`}
                  >
                    {cat.name}
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 hidden h-[3px] rounded-t bg-amber-400 lg:block" />
                    )}
                  </Link>
                );
              })}

              <Link
                href="/lien-he"
                className={`relative whitespace-nowrap px-3.5 py-3 text-sm font-semibold transition hover:bg-white/10 hover:text-white ${
                  isContact ? "bg-white/15 text-white" : "text-white/90"
                }`}
              >
                Liên hệ
                {isContact && (
                  <span className="absolute bottom-0 left-3 right-3 hidden h-[3px] rounded-t bg-amber-400 lg:block" />
                )}
              </Link>
            </div>

            <Link
              href="/admin"
              className={`mt-1 flex items-center gap-1.5 self-start whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition lg:mt-0 lg:self-center ${
                isAdmin
                  ? "bg-amber-400 text-slate-900"
                  : "bg-white/15 text-white hover:bg-amber-400 hover:text-slate-900"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Quản trị</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
