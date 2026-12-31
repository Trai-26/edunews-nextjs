import { SEED_ARTICLES, SEED_CATEGORIES, SEED_COMMENTS } from "./seed-data";
import { createSupabaseServerClient } from "./supabase/server";
import type { Article, Category, CommentItem } from "./types";

/** Lấy danh sách chuyên mục (Supabase hoặc dữ liệu mẫu dự phòng) */
export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return SEED_CATEGORIES;

    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return SEED_CATEGORIES;
    return data as Category[];
  } catch {
    return SEED_CATEGORIES;
  }
}

/** Lấy danh sách bài viết đã xuất bản */
export async function getPublishedArticles(): Promise<Article[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return [...SEED_ARTICLES].sort(
        (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
      );
    }

    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .order("id", { ascending: false });

    if (error || !data) return SEED_ARTICLES;
    return data as Article[];
  } catch {
    return SEED_ARTICLES;
  }
}

/** Lấy bài viết theo slug */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return SEED_ARTICLES.find((a) => a.slug === slug) || null;
    }

    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error || !data) return null;
    return data as Article;
  } catch {
    return SEED_ARTICLES.find((a) => a.slug === slug) || null;
  }
}

/** Lấy danh sách bình luận đã duyệt của một bài viết */
export async function getCommentsByArticleId(articleId: number): Promise<CommentItem[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return SEED_COMMENTS.filter((c) => c.article_id === articleId);
    }

    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("article_id", articleId)
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data as CommentItem[];
  } catch {
    return [];
  }
}

/** Lấy tên chuyên mục từ slug */
export function getCategoryName(categories: Category[], slug: string): string {
  return categories.find((c) => c.slug === slug)?.name || slug;
}
