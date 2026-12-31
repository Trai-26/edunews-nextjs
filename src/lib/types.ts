export interface Category {
  id: number;
  slug: string;
  name: string;
  description: string;
  icon: string;
  sort_order: number;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  category_slug: string;
  author: string;
  summary: string;
  content: string;
  image_url: string;
  views: number;
  featured: boolean;
  is_hot: boolean;
  published: boolean;
  published_at: string;
  created_at?: string;
  updated_at?: string;
}

export interface CommentItem {
  id: number;
  article_id: number;
  author_name: string;
  content: string;
  status: "approved" | "pending" | "hidden";
  created_at: string;
}

export interface Subscriber {
  id: number;
  email: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
