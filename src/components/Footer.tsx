import Link from "next/link";
import { BookMarked, ChevronRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { Category } from "@/lib/types";

export function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="mt-12 border-t-4 border-amber-400 bg-[var(--edu-footer-bg)] pt-11 text-white/80">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d47a1] to-[#1976d2] text-white">
                <BookMarked className="h-5 w-5" />
              </span>
              <span className="text-2xl font-bold text-white">EduNews</span>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              <strong className="text-white">EduNews — Cổng thông tin giáo dục</strong> vận hành
              bằng <strong className="text-white">Next.js + Supabase</strong>, cập nhật nhanh
              chóng, chuẩn SEO về tuyển sinh, du học, phương pháp học, chính sách và công nghệ
              giáo dục.
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="relative mb-4 pb-2 text-base font-bold text-white">
              Chuyên mục
              <span className="absolute bottom-0 left-0 h-0.5 w-9 bg-amber-400" />
            </h3>
            <ul className="grid gap-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/chuyen-muc/${cat.slug}`}
                    className="inline-flex items-center gap-1 text-white/75 transition hover:translate-x-1 hover:text-amber-400"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="relative mb-4 pb-2 text-base font-bold text-white">
              Liên hệ tòa soạn
              <span className="absolute bottom-0 left-0 h-0.5 w-9 bg-amber-400" />
            </h3>
            <ul className="grid gap-2.5 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>Số 123 đường Tri Thức, Cầu Giấy, Hà Nội</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>(024) 3888 9999</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>toasoan@edunews.vn</span>
              </li>
              <li>
                <Link
                  href="/lien-he"
                  className="font-semibold text-amber-400 hover:underline"
                >
                  Gửi góp ý / Liên hệ →
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1 text-white/75 hover:text-amber-400"
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> Trang quản trị CMS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 py-4 text-xs text-white/65">
          <span>&copy; 2026 EduNews — Cổng thông tin giáo dục.</span>
          <span>Powered by Next.js &amp; Supabase</span>
        </div>
      </div>
    </footer>
  );
}
