"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Lock, LogIn, ShieldCheck } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      router.push("/admin");
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) {
        setError("Email hoặc mật khẩu không chính xác. Vui lòng thử lại.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Có lỗi xảy ra khi đăng nhập. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md py-8">
      <div className="rounded-2xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-7 shadow-lg">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--edu-primary-light)] text-[var(--edu-primary)]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold text-[var(--edu-text)]">
            Đăng nhập Quản trị EduNews
          </h1>
          <p className="mt-1 text-xs text-[var(--edu-text-muted)]">
            Sử dụng tài khoản Admin đã tạo trong Supabase Authentication
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
              Email quản trị
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@edunews.vn"
              className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2.5 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--edu-text-muted)]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] py-2.5 pl-9 pr-3 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--edu-primary)] px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Đang xác thực..." : "Đăng nhập"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--edu-text-muted)] hover:text-[var(--edu-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
