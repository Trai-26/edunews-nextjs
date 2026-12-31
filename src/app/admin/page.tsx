import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Database, Lock } from "lucide-react";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getCategories } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Article, CommentItem, ContactMessage, Subscriber } from "@/lib/types";

export const metadata: Metadata = {
  title: "Quản trị CMS",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const configured = isSupabaseConfigured();

  // Không bao giờ mở trang quản trị công khai nếu chưa cấu hình Supabase Auth
  if (!configured) {
    return (
      <div className="mx-auto max-w-lg py-10">
        <div className="rounded-2xl border border-amber-300 bg-[var(--edu-surface)] p-7 shadow-lg">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-center text-xl font-extrabold text-[var(--edu-text)]">
            Trang quản trị đang bị khóa
          </h1>
          <p className="mt-2 text-center text-sm text-[var(--edu-text-muted)]">
            Hệ thống chưa nhận diện được biến môi trường kết nối <strong>Supabase</strong>, nên
            quyền truy cập quản trị tạm thời được khóa để bảo mật.
          </p>

          <div className="mt-5 rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] p-4 text-xs leading-relaxed text-[var(--edu-text)]">
            <div className="mb-2 flex items-center gap-1.5 font-bold text-[var(--edu-primary)]">
              <Database className="h-4 w-4" /> Kiểm tra Environment Variables (Local &amp; Vercel)
            </div>
            <ul className="list-disc space-y-1 pl-4 font-mono">
              <li>NEXT_PUBLIC_SUPABASE_URL</li>
              <li>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (hoặc ANON_KEY)</li>
            </ul>
            <p className="mt-2 font-sans text-[var(--edu-text-muted)]">
              Sau khi thêm hoặc sửa biến trên Vercel, hãy nhấn <strong>Redeploy</strong> để áp
              dụng thay đổi.
            </p>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--edu-primary)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" /> Quay về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const [categories, articlesRes, commentsRes, messagesRes, subsRes] = await Promise.all([
    getCategories(),
    supabase
      .from("articles")
      .select("*")
      .order("published_at", { ascending: false })
      .order("id", { ascending: false }),
    supabase.from("comments").select("*").order("created_at", { ascending: false }),
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase.from("subscribers").select("*").order("created_at", { ascending: false }),
  ]);

  return (
    <AdminDashboard
      isConfigured={true}
      userEmail={user.email ?? null}
      categories={categories}
      initialArticles={(articlesRes.data || []) as Article[]}
      initialComments={(commentsRes.data || []) as CommentItem[]}
      initialMessages={(messagesRes.data || []) as ContactMessage[]}
      initialSubscribers={(subsRes.data || []) as Subscriber[]}
    />
  );
}
