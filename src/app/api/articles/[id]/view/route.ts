import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const articleId = Number(id);
  if (!Number.isInteger(articleId) || articleId <= 0) {
    return NextResponse.json({ error: "Invalid article ID" }, { status: 400 });
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ mode: "preview", views: null });
    }

    const { data, error } = await supabase.rpc("increment_article_views", {
      p_article_id: articleId,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ views: Number(data) || 0 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
