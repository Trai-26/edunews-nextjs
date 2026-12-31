import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getCategories } from "@/lib/data";
import { SEED_ARTICLES, SEED_COMMENTS } from "@/lib/seed-data";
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
  const categories = await getCategories();

  if (!configured) {
    return (
      <AdminDashboard
        isConfigured={false}
        userEmail={null}
        categories={categories}
        initialArticles={SEED_ARTICLES}
        initialComments={SEED_COMMENTS}
        initialMessages={[]}
        initialSubscribers={[]}
      />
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

  const [articlesRes, commentsRes, messagesRes, subsRes] = await Promise.all([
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
