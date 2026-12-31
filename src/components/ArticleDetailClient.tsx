"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Check,
  Clock,
  Eye,
  Flame,
  Link2,
  MessageSquareText,
  Send,
  Share2,
  User,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Article, CommentItem } from "@/lib/types";
import {
  formatDateTimeVN,
  formatDateVN,
  formatViews,
  getInitials,
} from "@/lib/utils";
import { SafeImage } from "./SafeImage";

interface Props {
  article: Article;
  categoryName: string;
  initialComments: CommentItem[];
}

export function ArticleDetailClient({ article, categoryName, initialComments }: Props) {
  const [fontSize, setFontSize] = useState(17);
  const [views, setViews] = useState(article.views);
  const [copied, setCopied] = useState(false);

  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [authorName, setAuthorName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Tự động tăng lượt xem khi mở bài
  useEffect(() => {
    const key = `edunews-viewed-${article.id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");

    fetch(`/api/articles/${article.id}/view`, { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.views === "number" && data.views > 0) {
          setViews(data.views);
        } else {
          setViews((v) => v + 1);
        }
      })
      .catch(() => {
        setViews((v) => v + 1);
      });
  }, [article.id]);

  // Nếu chưa cấu hình Supabase, nạp thêm bình luận đã gửi ở trình duyệt hiện tại
  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) return;
    try {
      const raw = localStorage.getItem(`edunews-next-comments-${article.id}`);
      if (raw) {
        const local = JSON.parse(raw) as CommentItem[];
        setComments([...local, ...initialComments]);
      }
    } catch {
      // Bỏ qua lỗi đọc localStorage
    }
  }, [article.id, initialComments]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Bỏ qua nếu trình duyệt chặn clipboard
    }
  }

  function handleFacebookShare() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank", "noopener,noreferrer");
  }

  async function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = authorName.trim();
    const content = commentText.trim();
    if (name.length < 2) {
      setFeedback({ type: "err", text: "Vui lòng nhập họ tên (tối thiểu 2 ký tự)." });
      return;
    }
    if (content.length < 5) {
      setFeedback({ type: "err", text: "Nội dung bình luận cần tối thiểu 5 ký tự." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("comments")
          .insert({
            article_id: article.id,
            author_name: name,
            content,
            status: "approved",
          })
          .select()
          .single();

        if (error) throw error;
        setComments((prev) => [data as CommentItem, ...prev]);
        setFeedback({ type: "ok", text: "Bình luận của bạn đã được đăng!" });
      } else {
        const fakeComment: CommentItem = {
          id: Date.now(),
          article_id: article.id,
          author_name: name,
          content,
          status: "approved",
          created_at: new Date().toISOString(),
        };
        const raw = localStorage.getItem(`edunews-next-comments-${article.id}`);
        const prevLocal = raw ? (JSON.parse(raw) as CommentItem[]) : [];
        localStorage.setItem(
          `edunews-next-comments-${article.id}`,
          JSON.stringify([fakeComment, ...prevLocal])
        );
        setComments((prev) => [fakeComment, ...prev]);
        setFeedback({
          type: "ok",
          text: "Đã đăng bình luận (chế độ xem trước — sẽ lưu vào Supabase khi kết nối .env.local).",
        });
      }

      setAuthorName("");
      setCommentText("");
    } catch {
      setFeedback({ type: "err", text: "Không thể gửi bình luận lúc này. Vui lòng thử lại." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <article className="mb-6 rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/chuyen-muc/${article.category_slug}`}
            className="rounded bg-[var(--edu-primary-light)] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[var(--edu-primary)]"
          >
            {categoryName}
          </Link>
          {article.is_hot && (
            <span className="inline-flex items-center gap-1 rounded bg-[#dc3545] px-2 py-0.5 text-[11px] font-bold uppercase text-white">
              <Flame className="h-3 w-3" /> Tin nóng
            </span>
          )}
        </div>

        <h1 className="mt-3 font-serif text-2xl font-bold leading-snug text-[var(--edu-text)] sm:text-3xl">
          {article.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--edu-text-muted)]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--edu-text)]">
            <User className="h-4 w-4 text-[var(--edu-primary)]" /> {article.author}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-4 w-4" /> {formatDateVN(article.published_at)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-4 w-4" /> {formatViews(views)} lượt xem
          </span>
        </div>

        {/* Thanh điều chỉnh cỡ chữ & chia sẻ */}
        <div className="my-5 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--edu-border)] py-3">
          <div className="flex items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-[var(--edu-text-muted)]">
              Cỡ chữ:
            </span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(13.5, s - 1.5))}
              className="rounded border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-2.5 py-1 text-xs font-bold hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize(17)}
              className="rounded border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-2.5 py-1 text-xs font-bold hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(24, s + 1.5))}
              className="rounded border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-2.5 py-1 text-xs font-bold hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]"
            >
              A+
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[var(--edu-text-muted)]">Chia sẻ:</span>
            <button
              type="button"
              onClick={handleFacebookShare}
              title="Chia sẻ Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] text-[var(--edu-text)] transition hover:border-[var(--edu-primary)] hover:bg-[var(--edu-primary)] hover:text-white"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              title="Sao chép liên kết"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 text-xs font-semibold text-[var(--edu-text)] transition hover:border-[var(--edu-primary)] hover:text-[var(--edu-primary)]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Link2 className="h-3.5 w-3.5" />}
              {copied ? "Đã chép" : "Copy link"}
            </button>
          </div>
        </div>

        <p className="mb-5 border-l-4 border-[var(--edu-primary)] pl-4 text-base font-semibold leading-relaxed text-[var(--edu-text)]">
          {article.summary}
        </p>

        <figure className="mb-6">
          <div className="max-h-[460px] overflow-hidden rounded-lg bg-[var(--edu-surface-alt)]">
            <SafeImage
              src={article.image_url}
              alt={article.title}
              className="max-h-[460px] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-center text-xs italic text-[var(--edu-text-muted)]">
            Ảnh minh họa: {article.title}
          </figcaption>
        </figure>

        <div
          className="article-prose"
          style={{ fontSize: `${fontSize}px` }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>

      {/* Khu vực bình luận */}
      <section className="rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-5 shadow-sm sm:p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[var(--edu-primary)]">
          <MessageSquareText className="h-5 w-5" />
          Bình luận bạn đọc ({comments.length})
        </h2>

        <form onSubmit={handleCommentSubmit} noValidate className="mb-6 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
              Họ và tên
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Nhập tên của bạn..."
              className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--edu-text)]">
              Nội dung bình luận
            </label>
            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Chia sẻ góc nhìn của bạn về bài viết..."
              className="w-full rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] px-3 py-2 text-sm text-[var(--edu-text)] outline-none focus:border-[var(--edu-primary)] focus:bg-[var(--edu-surface)]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--edu-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Đang gửi..." : "Gửi bình luận"}
            </button>
            {feedback && (
              <span
                className={`text-xs font-medium ${
                  feedback.type === "ok" ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {feedback.text}
              </span>
            )}
          </div>
        </form>

        <div className="divide-y divide-[var(--edu-border)]">
          {comments.length === 0 ? (
            <p className="py-4 text-center text-sm text-[var(--edu-text-muted)]">
              Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ ý kiến!
            </p>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0d47a1] to-[#42a5f5] text-sm font-bold text-white">
                  {getInitials(c.author_name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[var(--edu-text)]">
                      {c.author_name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--edu-text-muted)]">
                      <Clock className="h-3 w-3" /> {formatDateTimeVN(c.created_at)}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--edu-text)]">{c.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
