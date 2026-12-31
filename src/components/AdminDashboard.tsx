"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Database,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Flame,
  LogOut,
  Mail,
  MessageSquareText,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  Article,
  Category,
  CommentItem,
  ContactMessage,
  Subscriber,
} from "@/lib/types";
import { formatDateTimeVN, formatDateVN, formatViews, slugify } from "@/lib/utils";

interface Props {
  isConfigured: boolean;
  userEmail: string | null;
  categories: Category[];
  initialArticles: Article[];
  initialComments: CommentItem[];
  initialMessages: ContactMessage[];
  initialSubscribers: Subscriber[];
}

type TabKey = "articles" | "comments" | "messages" | "subscribers";

const EMPTY_FORM = {
  id: null as number | null,
  title: "",
  slug: "",
  category_slug: "tuyen-sinh",
  author: "Ban biên tập EduNews",
  summary: "",
  content: "<p>Nhập nội dung bài viết tại đây...</p>",
  image_url: "",
  published_at: new Date().toISOString().split("T")[0],
  featured: false,
  is_hot: false,
  published: true,
};

export function AdminDashboard({
  isConfigured,
  userEmail,
  categories,
  initialArticles,
  initialComments,
  initialMessages,
  initialSubscribers,
}: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("articles");
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [subscribers, setSubscribers] = useState<Subscriber[]>(initialSubscribers);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const totalViews = useMemo(
    () => articles.reduce((sum, a) => sum + Number(a.views || 0), 0),
    [articles]
  );
  const unreadCount = useMemo(
    () => messages.filter((m) => !m.is_read).length,
    [messages]
  );

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.category_slug.toLowerCase().includes(q)
    );
  }, [articles, search]);

  function flash(type: "ok" | "err", text: string) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 3500);
  }

  function openCreate() {
    setForm({
      ...EMPTY_FORM,
      category_slug: categories[0]?.slug || "tuyen-sinh",
      published_at: new Date().toISOString().split("T")[0],
    });
    setModalOpen(true);
  }

  function openEdit(art: Article) {
    setForm({
      id: art.id,
      title: art.title,
      slug: art.slug,
      category_slug: art.category_slug,
      author: art.author,
      summary: art.summary,
      content: art.content,
      image_url: art.image_url,
      published_at: art.published_at.split("T")[0],
      featured: art.featured,
      is_hot: art.is_hot,
      published: art.published,
    });
    setModalOpen(true);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      flash("err", "Hãy kết nối Supabase (.env.local) để upload ảnh lên Storage.");
      return;
    }

    setUploading(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `covers/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from("article-images")
        .upload(filePath, file, { upsert: false });
      if (error) throw error;

      const { data } = supabase.storage.from("article-images").getPublicUrl(filePath);
      setForm((prev) => ({ ...prev, image_url: data.publicUrl }));
      flash("ok", "Đã tải ảnh bìa lên Supabase Storage!");
    } catch {
      flash("err", "Upload ảnh thất bại. Hãy kiểm tra quyền bucket 'article-images'.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveArticle(e: React.FormEvent) {
    e.preventDefault();
    if (form.title.trim().length < 5) {
      flash("err", "Tiêu đề bài viết cần ít nhất 5 ký tự.");
      return;
    }

    const finalSlug = (form.slug.trim() || slugify(form.title)).toLowerCase();
    const payload = {
      title: form.title.trim(),
      slug: finalSlug,
      category_slug: form.category_slug,
      author: form.author.trim() || "Ban biên tập EduNews",
      summary: form.summary.trim(),
      content: form.content.trim(),
      image_url:
        form.image_url.trim() ||
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
      published_at: form.published_at,
      featured: form.featured,
      is_hot: form.is_hot,
      published: form.published,
    };

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      if (form.id) {
        setArticles((prev) =>
          prev.map((a) => (a.id === form.id ? { ...a, ...payload } : a))
        );
      } else {
        setArticles((prev) => [{ id: Date.now(), views: 0, ...payload }, ...prev]);
      }
      setModalOpen(false);
      flash("ok", "Đã cập nhật trong chế độ xem trước (chưa kết nối Supabase).");
      return;
    }

    setSaving(true);
    try {
      if (form.id) {
        const { data, error } = await supabase
          .from("articles")
          .update(payload)
          .eq("id", form.id)
          .select()
          .single();
        if (error) throw error;
        setArticles((prev) => prev.map((a) => (a.id === form.id ? (data as Article) : a)));
        flash("ok", "Đã cập nhật bài viết thành công!");
      } else {
        const { data, error } = await supabase
          .from("articles")
          .insert({ ...payload, views: 0 })
          .select()
          .single();
        if (error) throw error;
        setArticles((prev) => [data as Article, ...prev]);
        flash("ok", "Đã đăng bài viết mới thành công!");
      }
      setModalOpen(false);
      router.refresh();
    } catch {
      flash("err", "Không thể lưu bài viết. Kiểm tra slug trùng hoặc quyền truy cập.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteArticle(id: number) {
    if (!confirm("Bạn có chắc muốn xóa bài viết này?")) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
      flash("ok", "Đã xóa (chế độ xem trước).");
      return;
    }
    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) {
      flash("err", "Xóa bài viết thất bại.");
      return;
    }
    setArticles((prev) => prev.filter((a) => a.id !== id));
    flash("ok", "Đã xóa bài viết khỏi Supabase.");
    router.refresh();
  }

  async function handleToggleComment(comment: CommentItem) {
    const nextStatus = comment.status === "approved" ? "hidden" : "approved";
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { error } = await supabase
        .from("comments")
        .update({ status: nextStatus })
        .eq("id", comment.id);
      if (error) {
        flash("err", "Không thể cập nhật trạng thái bình luận.");
        return;
      }
    }
    setComments((prev) =>
      prev.map((c) => (c.id === comment.id ? { ...c, status: nextStatus } : c))
    );
    flash("ok", nextStatus === "approved" ? "Đã hiển thị bình luận." : "Đã ẩn bình luận.");
  }

  async function handleDeleteComment(id: number) {
    if (!confirm("Xóa bình luận này?")) return;
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { error } = await supabase.from("comments").delete().eq("id", id);
      if (error) {
        flash("err", "Xóa bình luận thất bại.");
        return;
      }
    }
    setComments((prev) => prev.filter((c) => c.id !== id));
    flash("ok", "Đã xóa bình luận.");
  }

  async function handleMarkRead(msg: ContactMessage) {
    const next = !msg.is_read;
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { error } = await supabase
        .from("contact_messages")
        .update({ is_read: next })
        .eq("id", msg.id);
      if (error) {
        flash("err", "Không thể cập nhật tin nhắn.");
        return;
      }
    }
    setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, is_read: next } : m)));
  }

  async function handleDeleteMessage(id: number) {
    if (!confirm("Xóa tin nhắn liên hệ này?")) return;
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { error } = await supabase.from("contact_messages").delete().eq("id", id);
      if (error) {
        flash("err", "Xóa tin nhắn thất bại.");
        return;
      }
    }
    setMessages((prev) => prev.filter((m) => m.id !== id));
    flash("ok", "Đã xóa tin nhắn.");
  }

  async function handleDeleteSubscriber(id: number) {
    if (!confirm("Xóa email này khỏi danh sách bản tin?")) return;
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { error } = await supabase.from("subscribers").delete().eq("id", id);
      if (error) {
        flash("err", "Xóa email thất bại.");
        return;
      }
    }
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    flash("ok", "Đã xóa email.");
  }

  function exportSubscribersCsv() {
    const rows = ["email,created_at", ...subscribers.map((s) => `"${s.email}","${s.created_at}"`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "edunews-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  function insertHtmlTag(snippet: string) {
    setForm((prev) => ({ ...prev, content: `${prev.content}\n${snippet}` }));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--edu-primary)]">
            Bảng điều khiển Quản trị (CMS)
          </h1>
          <p className="mt-0.5 text-xs text-[var(--edu-text-muted)]">
            {isConfigured
              ? `Đang kết nối Supabase trực tiếp • Tài khoản: ${userEmail || "Admin"}`
              : "Đang ở chế độ Xem trước — hãy thêm .env.local để đồng bộ Supabase thật"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--edu-border)] px-3 py-2 text-xs font-semibold text-[var(--edu-text)] hover:bg-[var(--edu-surface-alt)]"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Xem website
          </Link>
          {isConfigured && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
            >
              <LogOut className="h-3.5 w-3.5" /> Đăng xuất
            </button>
          )}
        </div>
      </div>

      {/* Notice khi chưa kết nối Supabase */}
      {!isConfigured && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <Database className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="space-y-1 text-xs leading-relaxed">
            <div className="font-bold">Chưa cấu hình biến môi trường Supabase (.env.local)</div>
            <p>
              Bạn vẫn có thể thao tác thử giao diện CMS ngay bây giờ. Để lưu dữ liệu thật: chạy{" "}
              <code className="rounded bg-amber-100 px-1 font-mono">supabase/schema.sql</code>{" "}
              trên Supabase SQL Editor, sao chép{" "}
              <code className="rounded bg-amber-100 px-1 font-mono">.env.local.example</code>{" "}
              thành <code className="rounded bg-amber-100 px-1 font-mono">.env.local</code> rồi
              khởi động lại server.
            </p>
          </div>
        </div>
      )}

      {notice && (
        <div
          className={`flex items-center gap-2 rounded-lg border p-3 text-sm font-medium ${
            notice.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice.text}</span>
        </div>
      )}

      {/* Thống kê */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { label: "Bài viết", val: articles.length, icon: FileText, color: "text-blue-600" },
          { label: "Tổng lượt xem", val: formatViews(totalViews), icon: Eye, color: "text-indigo-600" },
          { label: "Bình luận", val: comments.length, icon: MessageSquareText, color: "text-emerald-600" },
          { label: "Đăng ký bản tin", val: subscribers.length, icon: Mail, color: "text-amber-600" },
          { label: "Liên hệ chưa đọc", val: unreadCount, icon: Flame, color: "text-rose-600" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-4 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--edu-text-muted)]">
                <span>{stat.label}</span>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[var(--edu-text)]">
                {stat.val}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--edu-border)] pb-3">
        {[
          { key: "articles", label: `Bài viết (${articles.length})`, icon: FileText },
          { key: "comments", label: `Bình luận (${comments.length})`, icon: MessageSquareText },
          { key: "messages", label: `Liên hệ (${messages.length})`, icon: Flame },
          { key: "subscribers", label: `Bản tin (${subscribers.length})`, icon: Mail },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as TabKey)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-[var(--edu-primary)] text-white"
                  : "border border-[var(--edu-border)] bg-[var(--edu-surface)] text-[var(--edu-text)] hover:bg-[var(--edu-surface-alt)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab: Bài viết */}
      {tab === "articles" && (
        <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--edu-text-muted)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bài viết..."
                className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--edu-primary)]"
              />
            </div>

            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--edu-primary)] px-4 py-2 text-sm font-bold text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4" /> Đăng bài mới
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--edu-border)] text-xs uppercase text-[var(--edu-text-muted)]">
                  <th className="py-2.5 pr-3">Tiêu đề</th>
                  <th className="py-2.5 px-2">Chuyên mục</th>
                  <th className="py-2.5 px-2">Ngày đăng</th>
                  <th className="py-2.5 px-2">Lượt xem</th>
                  <th className="py-2.5 px-2">Trạng thái</th>
                  <th className="py-2.5 pl-2 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--edu-border)]">
                {filteredArticles.map((art) => (
                  <tr key={art.id} className="hover:bg-[var(--edu-surface-alt)]/50">
                    <td className="py-3 pr-3">
                      <div className="line-clamp-1 font-semibold text-[var(--edu-text)]">
                        {art.title}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-[var(--edu-text-muted)]">
                        <span>{art.author}</span>
                        {art.featured && (
                          <span className="inline-flex items-center gap-0.5 text-amber-600 font-semibold">
                            <Star className="h-3 w-3" /> Nổi bật
                          </span>
                        )}
                        {art.is_hot && (
                          <span className="inline-flex items-center gap-0.5 text-rose-600 font-semibold">
                            <Flame className="h-3 w-3" /> Tin nóng
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-2 text-xs">
                      {categories.find((c) => c.slug === art.category_slug)?.name ||
                        art.category_slug}
                    </td>
                    <td className="whitespace-nowrap px-2 text-xs">
                      {formatDateVN(art.published_at)}
                    </td>
                    <td className="whitespace-nowrap px-2 text-xs font-semibold">
                      {formatViews(art.views)}
                    </td>
                    <td className="whitespace-nowrap px-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          art.published
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {art.published ? "Xuất bản" : "Nháp"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap py-3 pl-2 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(art)}
                        title="Chỉnh sửa"
                        className="mr-1 rounded-md border border-[var(--edu-border)] p-1.5 text-[var(--edu-primary)] hover:bg-[var(--edu-primary-light)]"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art.id)}
                        title="Xóa"
                        className="rounded-md border border-[var(--edu-border)] p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Bình luận */}
      {tab === "comments" && (
        <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
          {comments.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--edu-text-muted)]">
              Chưa có bình luận nào.
            </p>
          ) : (
            <div className="divide-y divide-[var(--edu-border)]">
              {comments.map((c) => (
                <div key={c.id} className="flex flex-wrap items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <strong className="text-sm text-[var(--edu-text)]">{c.author_name}</strong>
                      <span className="text-[var(--edu-text-muted)]">
                        {formatDateTimeVN(c.created_at)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-bold ${
                          c.status === "approved"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {c.status === "approved" ? "Đang hiện" : "Đã ẩn"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--edu-text)]">{c.content}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleComment(c)}
                      title={c.status === "approved" ? "Ẩn bình luận" : "Hiện bình luận"}
                      className="rounded-md border border-[var(--edu-border)] p-1.5 text-[var(--edu-text)] hover:bg-[var(--edu-surface-alt)]"
                    >
                      {c.status === "approved" ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteComment(c.id)}
                      title="Xóa"
                      className="rounded-md border border-[var(--edu-border)] p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Liên hệ */}
      {tab === "messages" && (
        <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
          {messages.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--edu-text-muted)]">
              Chưa có tin nhắn liên hệ nào.
            </p>
          ) : (
            <div className="divide-y divide-[var(--edu-border)]">
              {messages.map((m) => (
                <div key={m.id} className="flex flex-wrap items-start justify-between gap-3 py-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <strong className="text-sm text-[var(--edu-text)]">{m.full_name}</strong>
                      <span className="text-[var(--edu-primary)]">{m.email}</span>
                      <span className="rounded bg-[var(--edu-surface-alt)] px-2 py-0.5 font-semibold">
                        {m.subject}
                      </span>
                      {!m.is_read && (
                        <span className="rounded bg-rose-500 px-2 py-0.5 font-bold text-white">
                          Chưa đọc
                        </span>
                      )}
                      <span className="text-[var(--edu-text-muted)]">
                        {formatDateTimeVN(m.created_at)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--edu-text)]">{m.message}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleMarkRead(m)}
                      className="rounded-md border border-[var(--edu-border)] px-2.5 py-1.5 text-xs font-semibold hover:bg-[var(--edu-surface-alt)]"
                    >
                      {m.is_read ? "Đánh dấu chưa đọc" : "Đã đọc"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(m.id)}
                      className="rounded-md border border-[var(--edu-border)] p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Bản tin */}
      {tab === "subscribers" && (
        <div className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--edu-text)]">
              Danh sách email đăng ký nhận tin ({subscribers.length})
            </h2>
            <button
              type="button"
              disabled={subscribers.length === 0}
              onClick={exportSubscribersCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--edu-border)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--edu-surface-alt)] disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" /> Xuất CSV
            </button>
          </div>
          {subscribers.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--edu-text-muted)]">
              Chưa có email đăng ký nào.
            </p>
          ) : (
            <div className="divide-y divide-[var(--edu-border)]">
              {subscribers.map((s) => (
                <div key={s.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <span className="font-semibold text-[var(--edu-text)]">{s.email}</span>
                    <span className="ml-3 text-xs text-[var(--edu-text-muted)]">
                      {formatDateTimeVN(s.created_at)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteSubscriber(s.id)}
                    className="rounded-md border border-[var(--edu-border)] p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal Thêm/Sửa bài viết */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--edu-border)] pb-3">
              <h2 className="text-lg font-extrabold text-[var(--edu-primary)]">
                {form.id ? "Chỉnh sửa bài viết" : "Đăng bài viết mới"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1 text-[var(--edu-text-muted)] hover:bg-[var(--edu-surface-alt)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold">Tiêu đề *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      title,
                      slug: prev.id ? prev.slug : slugify(title),
                    }));
                  }}
                  className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm outline-none focus:border-[var(--edu-primary)]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Slug (URL SEO)</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm font-mono outline-none focus:border-[var(--edu-primary)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Chuyên mục</label>
                  <select
                    value={form.category_slug}
                    onChange={(e) => setForm((p) => ({ ...p, category_slug: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm outline-none focus:border-[var(--edu-primary)]"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Tác giả</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm outline-none focus:border-[var(--edu-primary)]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Ngày đăng</label>
                  <input
                    type="date"
                    value={form.published_at}
                    onChange={(e) => setForm((p) => ({ ...p, published_at: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm outline-none focus:border-[var(--edu-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Ảnh bìa (dán URL hoặc upload lên Supabase Storage)
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="url"
                    value={form.image_url}
                    onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                    placeholder="https://images.unsplash.com/..."
                    className="min-w-0 flex-1 rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm outline-none focus:border-[var(--edu-primary)]"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-xs font-bold hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]">
                    <Upload className="h-4 w-4" />
                    {uploading ? "Đang tải..." : "Upload ảnh"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={uploading}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">Tóm tắt ngắn</label>
                <textarea
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
                  className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm outline-none focus:border-[var(--edu-primary)]"
                />
              </div>

              <div>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold">Nội dung (HTML)</label>
                  <div className="flex flex-wrap gap-1">
                    {[
                      { label: "Đoạn văn", tag: "<p>Nội dung...</p>" },
                      { label: "Tiêu đề phụ", tag: "<h3>Tiêu đề mục</h3>" },
                      { label: "Danh sách", tag: "<ul>\n  <li>Ý 1</li>\n  <li>Ý 2</li>\n</ul>" },
                      { label: "Trích dẫn", tag: '<blockquote>"Câu trích dẫn..."</blockquote>' },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => insertHtmlTag(btn.tag)}
                        className="rounded border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-2 py-0.5 text-[11px] font-semibold hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]"
                      >
                        + {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={8}
                  value={form.content}
                  onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
                  className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 font-mono text-xs outline-none focus:border-[var(--edu-primary)]"
                />
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-sm">
                <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                  />
                  Xuất bản ngay
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                  />
                  Ghim Nổi bật (Slider)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={form.is_hot}
                    onChange={(e) => setForm((p) => ({ ...p, is_hot: e.target.checked }))}
                  />
                  Đánh dấu Tin nóng
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-[var(--edu-border)] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[var(--edu-border)] px-4 py-2 text-sm font-semibold hover:bg-[var(--edu-surface-alt)]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[var(--edu-primary)] px-5 py-2 text-sm font-bold text-white hover:opacity-90 disabled:opacity-60"
                >
                  {saving ? "Đang lưu..." : form.id ? "Cập nhật bài viết" : "Đăng bài viết"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
