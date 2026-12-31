export function getSupabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  // Hỗ trợ cả tên biến mới (PUBLISHABLE_KEY) và tên biến cũ (ANON_KEY) của Supabase
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (
    !url ||
    !key ||
    !url.startsWith("https://") ||
    url.includes("YOUR_PROJECT_ID") ||
    key.includes("YOUR_SUPABASE_ANON_KEY") ||
    key.includes("YOUR_SUPABASE_PUBLISHABLE_KEY")
  ) {
    return null;
  }

  return { url, key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}
