# EduNews — Next.js + Supabase (Dự án chạy thật)

Phiên bản nâng cấp hoàn chỉnh của **EduNews** từ trang HTML tĩnh lên ứng dụng web **full-stack chuẩn SEO**, sẵn sàng triển khai lên **Vercel + Supabase**.

## Công nghệ sử dụng
- **Next.js 15 (App Router, TypeScript)** — SSR/ISR tối ưu SEO Google, `sitemap.xml`, `robots.txt`, OpenGraph metadata.
- **Tailwind CSS** — Giao diện báo điện tử hiện đại, hỗ trợ **Dark Mode** lưu bằng `localStorage`, responsive trên Desktop/Tablet/Mobile.
- **Supabase** — Cơ sở dữ liệu PostgreSQL, Auth (đăng nhập quản trị viên), Storage (upload ảnh bài viết), Row Level Security (RLS).
- **Lucide React** — Hệ thống icon đồng bộ.

## Chế độ hoạt động thông minh (Dual-Mode)
1. **Chưa cấu hình Supabase:** Ứng dụng vẫn chạy ngay lập tức bằng 14 bài viết mẫu (`src/lib/seed-data.ts`) để bạn xem trước toàn bộ giao diện và chức năng.
2. **Đã cấu hình `.env.local`:** Toàn bộ trang tự động kết nối **Supabase thật** — đăng bài mới, upload ảnh bìa, đếm lượt xem thực tế, bình luận, đăng ký bản tin và nhận tin nhắn liên hệ.

## Các bước chạy trên máy (Local)

```bash
cd edunews-nextjs
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Hướng dẫn kết nối Supabase thật (khoảng 5 phút)

1. Tạo tài khoản & dự án mới miễn phí tại [supabase.com](https://supabase.com).
2. Vào **SQL Editor -> New query**, dán toàn bộ nội dung file `supabase/schema.sql` và nhấn **Run**.
   - Script sẽ tự động tạo 5 bảng (`categories`, `articles`, `comments`, `subscribers`, `contact_messages`), chính sách bảo mật RLS, hàm tăng lượt xem `increment_article_views`, Storage bucket `article-images`, cùng 5 chuyên mục và 14 bài viết mẫu.
3. Vào **Authentication -> Users -> Add user -> Create new user** để tạo tài khoản Admin (email + mật khẩu).
4. Sao chép `.env.local.example` thành `.env.local` và điền thông tin từ **Project Settings -> API**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
5. Khởi động lại `npm run dev` và truy cập `/admin` để đăng nhập quản trị!

## Deploy lên Vercel (miễn phí)
1. Đưa thư mục `edunews-nextjs` lên GitHub.
2. Vào [vercel.com](https://vercel.com) -> **Add New Project** -> chọn repo.
3. Khai báo 3 biến môi trường trong mục **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (URL Vercel của bạn, ví dụ `https://edunews-vn.vercel.app`)
4. Nhấn **Deploy**.

## Các trang chính
- `/` — Trang chủ (Tin nóng, Slider tin nổi bật, 4 tiêu điểm, Tin mới nhất, 5 khối chuyên mục, Sidebar Tin đọc nhiều, Đếm ngược thi THPT 2027, Đăng ký bản tin).
- `/chuyen-muc` & `/chuyen-muc/[slug]` — Danh mục bài viết (tìm kiếm, lọc, sắp xếp, phân trang).
- `/bai-viet/[slug]` — Chi tiết bài viết chuẩn SEO (tự động tăng lượt xem, A-/A/A+, chia sẻ, tin liên quan, bình luận).
- `/tim-kiem` — Tìm kiếm bài viết toàn hệ thống.
- `/lien-he` — Gửi góp ý / liên hệ lưu vào Supabase.
- `/admin/login` & `/admin` — Trang quản trị CMS (Quản lý bài viết, upload ảnh, duyệt bình luận, quản lý liên hệ & xuất CSV bản tin).
