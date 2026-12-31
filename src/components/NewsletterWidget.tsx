"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isValidEmail } from "@/lib/utils";

export function NewsletterWidget() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!isValidEmail(cleaned)) {
      setStatus("error");
      setMessage("Vui lòng nhập địa chỉ email hợp lệ (ví dụ: ban@email.com).");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const { error } = await supabase.from("subscribers").insert({ email: cleaned });
        if (error) {
          if (error.code === "23505") {
            setStatus("success");
            setMessage("Email này đã đăng ký nhận bản tin trước đó.");
            setEmail("");
            return;
          }
          throw error;
        }
      }
      setStatus("success");
      setMessage(
        supabase
          ? "Đăng ký thành công! Bạn sẽ nhận bản tin mới nhất qua email."
          : "Đăng ký thành công (chế độ xem trước — sẽ lưu vào Supabase khi kết nối .env.local)."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Không thể đăng ký lúc này. Vui lòng thử lại sau.");
    }
  }

  return (
    <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
      <h3 className="mb-2 flex items-center gap-2 border-b-2 border-[var(--edu-primary)] pb-2 text-sm font-extrabold uppercase tracking-wide text-[var(--edu-primary)]">
        <Mail className="h-4 w-4" /> Đăng ký nhận bản tin
      </h3>
      <p className="mb-3 text-xs leading-relaxed text-[var(--edu-text-muted)]">
        Nhận tổng hợp tin tức tuyển sinh, học bổng và phương pháp học hay nhất mỗi tuần.
      </p>
      <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Nhập email của bạn..."
          className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none transition focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--edu-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === "loading" ? "Đang gửi..." : "Đăng ký ngay"}
        </button>
        {message && (
          <p
            className={`text-xs font-medium ${
              status === "success" ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
