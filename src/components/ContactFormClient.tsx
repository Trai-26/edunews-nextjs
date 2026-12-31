"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isValidEmail } from "@/lib/utils";

export function ContactFormClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = "Vui lòng nhập họ tên (ít nhất 2 ký tự).";
    if (!isValidEmail(email)) errs.email = "Vui lòng nhập địa chỉ email hợp lệ.";
    if (!subject) errs.subject = "Vui lòng chọn chủ đề liên hệ.";
    if (message.trim().length < 10) errs.message = "Nội dung cần tối thiểu 10 ký tự.";

    setErrors(errs);
    setSuccessMsg("");
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const { error } = await supabase.from("contact_messages").insert({
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          subject,
          message: message.trim(),
        });
        if (error) throw error;
      }

      setSuccessMsg(
        supabase
          ? `Cảm ơn ${fullName.trim()}! Góp ý của bạn đã được lưu vào hệ thống. Tòa soạn sẽ phản hồi qua ${email.trim()}.`
          : `Cảm ơn ${fullName.trim()}! (Chế độ xem trước — khi kết nối .env.local Supabase, tin nhắn sẽ được gửi thẳng về trang quản trị /admin.)`
      );
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrors({ form: "Không thể gửi biểu mẫu lúc này. Vui lòng thử lại sau." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {successMsg && (
        <div className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}
      {errors.form && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errors.form}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
            Họ và tên <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ví dụ: Nguyễn Văn An"
            className={`w-full rounded-lg border bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)] ${
              errors.fullName ? "border-red-500" : "border-[var(--edu-border)]"
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ví dụ: vanan@email.com"
            className={`w-full rounded-lg border bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)] ${
              errors.email ? "border-red-500" : "border-[var(--edu-border)]"
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
          Chủ đề <span className="text-red-500">*</span>
        </label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={`w-full rounded-lg border bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] ${
            errors.subject ? "border-red-500" : "border-[var(--edu-border)]"
          }`}
        >
          <option value="">-- Chọn chủ đề liên hệ --</option>
          <option value="Góp ý nội dung">Góp ý nội dung bài viết</option>
          <option value="Gửi bài cộng tác">Gửi bài viết cộng tác</option>
          <option value="Báo lỗi kỹ thuật">Báo lỗi giao diện / kỹ thuật</option>
          <option value="Hợp tác truyền thông">Hợp tác truyền thông giáo dục</option>
          <option value="Khác">Chủ đề khác</option>
        </select>
        {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
          Nội dung chi tiết <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Nhập nội dung bạn muốn gửi đến tòa soạn EduNews..."
          className={`w-full rounded-lg border bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)] ${
            errors.message ? "border-red-500" : "border-[var(--edu-border)]"
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--edu-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Đang gửi..." : "Gửi góp ý"}
        </button>
        <button
          type="button"
          onClick={() => {
            setFullName("");
            setEmail("");
            setSubject("");
            setMessage("");
            setErrors({});
            setSuccessMsg("");
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--edu-border)] px-4 py-2.5 text-sm font-semibold text-[var(--edu-text-muted)] transition hover:bg-[var(--edu-surface-alt)]"
        >
          <RotateCcw className="h-4 w-4" /> Nhập lại
        </button>
      </div>
    </form>
  );
}
