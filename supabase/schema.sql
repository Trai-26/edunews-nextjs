-- ============================================================================
-- EduNews - Supabase PostgreSQL Schema & Seed Data
-- Chạy toàn bộ file này trong: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================================

-- 1. Bảng chuyên mục
create table if not exists public.categories (
    id bigint generated always as identity primary key,
    slug text not null unique,
    name text not null,
    description text not null default '',
    icon text not null default 'newspaper',
    sort_order integer not null default 0,
    created_at timestamptz not null default now()
);

-- 2. Bảng bài viết
create table if not exists public.articles (
    id bigint generated always as identity primary key,
    slug text not null unique,
    title text not null,
    category_slug text not null references public.categories(slug) on update cascade on delete restrict,
    author text not null default 'Ban biên tập EduNews',
    summary text not null default '',
    content text not null default '',
    image_url text not null default '',
    views integer not null default 0,
    featured boolean not null default false,
    is_hot boolean not null default false,
    published boolean not null default true,
    published_at date not null default current_date,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create index if not exists idx_articles_category_slug on public.articles(category_slug);
create index if not exists idx_articles_published_at on public.articles(published_at desc);
create index if not exists idx_articles_views on public.articles(views desc);

-- Tự động cập nhật updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists trg_articles_updated_at on public.articles;
create trigger trg_articles_updated_at
    before update on public.articles
    for each row execute function public.handle_updated_at();

-- 3. Bảng bình luận bạn đọc
create table if not exists public.comments (
    id bigint generated always as identity primary key,
    article_id bigint not null references public.articles(id) on delete cascade,
    author_name text not null,
    content text not null,
    status text not null default 'approved' check (status in ('approved', 'pending', 'hidden')),
    created_at timestamptz not null default now()
);

create index if not exists idx_comments_article_id on public.comments(article_id, created_at desc);

-- 4. Bảng đăng ký nhận bản tin
create table if not exists public.subscribers (
    id bigint generated always as identity primary key,
    email text not null unique,
    created_at timestamptz not null default now()
);

-- 5. Bảng tin nhắn liên hệ / góp ý
create table if not exists public.contact_messages (
    id bigint generated always as identity primary key,
    full_name text not null,
    email text not null,
    subject text not null,
    message text not null,
    is_read boolean not null default false,
    created_at timestamptz not null default now()
);

-- 6. RPC tăng lượt xem an toàn (ai cũng gọi được nhưng chỉ cộng +1)
create or replace function public.increment_article_views(p_article_id bigint)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
    new_views integer;
begin
    update public.articles
    set views = views + 1
    where id = p_article_id and published = true
    returning views into new_views;
    return coalesce(new_views, 0);
end;
$$;

grant execute on function public.increment_article_views(bigint) to anon, authenticated;

-- 7. Bật Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.articles enable row level security;
alter table public.comments enable row level security;
alter table public.subscribers enable row level security;
alter table public.contact_messages enable row level security;

-- Chính sách cho categories
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories
    for select using (true);

drop policy if exists "categories_admin_all" on public.categories;
create policy "categories_admin_all" on public.categories
    for all using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

-- Chính sách cho articles
drop policy if exists "articles_public_read" on public.articles;
create policy "articles_public_read" on public.articles
    for select using (published = true or auth.role() = 'authenticated');

drop policy if exists "articles_admin_all" on public.articles;
create policy "articles_admin_all" on public.articles
    for all using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

-- Chính sách cho comments
drop policy if exists "comments_public_read" on public.comments;
create policy "comments_public_read" on public.comments
    for select using (status = 'approved' or auth.role() = 'authenticated');

drop policy if exists "comments_public_insert" on public.comments;
create policy "comments_public_insert" on public.comments
    for insert with check (
        char_length(trim(author_name)) >= 2
        and char_length(trim(content)) >= 5
        and status = 'approved'
    );

drop policy if exists "comments_admin_manage" on public.comments;
create policy "comments_admin_manage" on public.comments
    for update using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

drop policy if exists "comments_admin_delete" on public.comments;
create policy "comments_admin_delete" on public.comments
    for delete using (auth.role() = 'authenticated');

-- Chính sách cho subscribers
drop policy if exists "subscribers_public_insert" on public.subscribers;
create policy "subscribers_public_insert" on public.subscribers
    for insert with check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');

drop policy if exists "subscribers_admin_read" on public.subscribers;
create policy "subscribers_admin_read" on public.subscribers
    for select using (auth.role() = 'authenticated');

drop policy if exists "subscribers_admin_delete" on public.subscribers;
create policy "subscribers_admin_delete" on public.subscribers
    for delete using (auth.role() = 'authenticated');

-- Chính sách cho contact_messages
drop policy if exists "contact_public_insert" on public.contact_messages;
create policy "contact_public_insert" on public.contact_messages
    for insert with check (
        char_length(trim(full_name)) >= 2
        and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
        and char_length(trim(message)) >= 10
    );

drop policy if exists "contact_admin_all" on public.contact_messages;
create policy "contact_admin_all" on public.contact_messages
    for all using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

-- 8. Storage bucket lưu ảnh bài viết
insert into storage.buckets (id, name, public)
values ('article-images', 'article-images', true)
on conflict (id) do nothing;

drop policy if exists "article_images_public_read" on storage.objects;
create policy "article_images_public_read" on storage.objects
    for select using (bucket_id = 'article-images');

drop policy if exists "article_images_admin_upload" on storage.objects;
create policy "article_images_admin_upload" on storage.objects
    for insert with check (bucket_id = 'article-images' and auth.role() = 'authenticated');

drop policy if exists "article_images_admin_delete" on storage.objects;
create policy "article_images_admin_delete" on storage.objects
    for delete using (bucket_id = 'article-images' and auth.role() = 'authenticated');

-- 9. Dữ liệu mẫu: 5 chuyên mục
insert into public.categories (slug, name, description, icon, sort_order) values
    ('tuyen-sinh', 'Tuyển sinh', 'Cập nhật nhanh nhất thông tin thi tốt nghiệp THPT, tuyển sinh đại học, cao đẳng và điểm chuẩn toàn quốc.', 'graduation-cap', 1),
    ('du-hoc', 'Du học', 'Cơ hội học bổng quốc tế, kinh nghiệm chuẩn bị hồ sơ và đời sống du học sinh Việt Nam.', 'globe', 2),
    ('phuong-phap-hoc', 'Phương pháp học', 'Kỹ năng tự học, ghi nhớ hiệu quả, quản lý thời gian và bí quyết chinh phục các kỳ thi quan trọng.', 'lightbulb', 3),
    ('chinh-sach', 'Chính sách', 'Các quy định mới nhất của Bộ GD&ĐT, học phí, đãi ngộ nhà giáo và đổi mới chương trình giáo dục.', 'landmark', 4),
    ('cong-nghe-giao-duc', 'Công nghệ giáo dục', 'Xu hướng AI trong lớp học, học trực tuyến, học liệu số và chuyển đổi số trong nhà trường.', 'cpu', 5)
on conflict (slug) do nothing;

-- 10. Dữ liệu mẫu: 14 bài viết giáo dục thực tế
insert into public.articles (slug, title, category_slug, author, summary, content, image_url, views, featured, is_hot, published, published_at) values
(
    'bo-gddt-cong-bo-du-thao-phuong-an-tuyen-sinh-dai-hoc-2027',
    'Bộ GD&ĐT công bố dự thảo phương án tuyển sinh đại học năm 2027 với nhiều điểm mới',
    'tuyen-sinh',
    'Minh Anh',
    'Dự thảo nhấn mạnh việc siết chặt xét tuyển sớm, công khai quy đổi điểm giữa các phương thức và tăng tính công bằng cho thí sinh cả nước.',
    '<p>Sáng 20/12, Bộ Giáo dục và Đào tạo (GD&ĐT) chính thức công bố dự thảo điều chỉnh Quy chế tuyển sinh đại học, cao đẳng năm 2027 để lấy ý kiến rộng rãi từ các cơ sở đào tạo, chuyên gia và học sinh phổ thông.</p><h3>Minh bạch hóa việc quy đổi điểm giữa các phương thức</h3><p>Theo dự thảo mới, các trường đại học sử dụng nhiều phương thức xét tuyển như điểm thi tốt nghiệp THPT, học bạ, đánh giá năng lực hay chứng chỉ ngoại ngữ quốc tế bắt buộc phải công bố bảng quy đổi điểm tương đương kèm cơ sở khoa học rõ ràng.</p><ul><li>Thống nhất quy tắc quy đổi điểm ưu tiên khu vực và đối tượng trên thang điểm 30.</li><li>Giới hạn chỉ tiêu xét tuyển sớm nhằm đảm bảo cơ hội công bằng cho thí sinh xét tuyển bằng kết quả thi tốt nghiệp.</li><li>Công bố đề án tuyển sinh chính thức tối thiểu 30 ngày trước khi mở cổng đăng ký nguyện vọng.</li></ul><blockquote>"Mục tiêu cao nhất của đợt điều chỉnh lần này là giảm áp lực đăng ký phức tạp cho thí sinh, đồng thời giúp các trường tuyển chọn đúng người học phù hợp năng lực." — Đại diện Vụ Giáo dục Đại học.</blockquote><p>Các thí sinh lớp 12 được khuyến cáo theo dõi sát thông tin từ cổng tuyển sinh chính thức của Bộ và từng trường đại học để chủ động xây dựng lộ trình ôn tập phù hợp ngay từ học kỳ II.</p>',
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    18420, true, true, true, '2026-12-20'
),
(
    'hon-150-suat-hoc-bong-chinh-phu-uc-va-chau-au-2027',
    'Hơn 150 suất học bổng chính phủ Úc và châu Âu mở đơn cho sinh viên Việt Nam',
    'du-hoc',
    'Thanh Hà',
    'Nhiều chương trình học bổng toàn phần bậc đại học và thạc sĩ ưu tiên các ngành bán dẫn, AI, năng lượng sạch và khoa học giáo dục.',
    '<p>Mùa học bổng quốc tế 2027 đang bước vào giai đoạn cao điểm khi hàng loạt chương trình tài trợ từ chính phủ Úc, Đức, Pháp và Bắc Âu đồng loạt mở cổng tiếp nhận hồ sơ từ ứng viên Việt Nam.</p><h3>Những nhóm ngành được ưu tiên tài trợ</h3><p>So với những năm trước, các quỹ học bổng năm nay gia tăng mạnh số lượng suất cho các lĩnh vực có nhu cầu nhân lực toàn cầu cao như:</p><ul><li>Kỹ thuật vi mạch bán dẫn và Trí tuệ nhân tạo (AI).</li><li>Năng lượng tái tạo, biến đổi khí hậu và phát triển bền vững.</li><li>Công nghệ y sinh, quản lý y tế cộng đồng và sư phạm số.</li></ul><p>Ngoài yêu cầu điểm trung bình học tập (GPA) và chứng chỉ tiếng Anh như IELTS 6.5 trở lên, hội đồng xét duyệt đặc biệt đánh giá cao bài luận cá nhân có định hướng đóng góp rõ ràng cho cộng đồng sau khi tốt nghiệp.</p><blockquote>Lời khuyên từ cựu du học sinh: "Đừng đợi đến sát hạn mới viết bài luận. Hãy dành ít nhất 2 tháng để kể câu chuyện thật của bạn và nhận góp ý từ giảng viên hoặc mentor."</blockquote>',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    15280, true, true, true, '2026-12-19'
),
(
    'ung-dung-ai-ca-nhan-hoa-lo-trinh-tu-hoc',
    'Ứng dụng AI cá nhân hóa lộ trình tự học: Cơ hội và giới hạn trong nhà trường',
    'cong-nghe-giao-duc',
    'Quốc Bảo',
    'Trợ lý học tập AI giúp học sinh nhanh chóng xác định lỗ hổng kiến thức, nhưng giáo viên vẫn giữ vai trò dẫn dắt tư duy phản biện.',
    '<p>Trong năm học 2026–2027, ngày càng nhiều trường phổ thông và đại học tại Việt Nam thí điểm tích hợp nền tảng trí tuệ nhân tạo (AI) vào hệ thống quản lý học tập nhằm hỗ trợ học sinh ôn luyện theo nhịp độ riêng.</p><h3>Cá nhân hóa bài tập theo năng lực thực tế</h3><p>Thay vì làm cùng một bộ đề giống nhau, hệ thống AI có thể phân tích lỗi sai thường gặp của từng em để gợi ý lý thuyết cần xem lại và tự động điều chỉnh độ khó của bài tập tiếp theo.</p><ul><li>Tiết kiệm thời gian chấm bài trắc nghiệm và tổng hợp báo cáo tiến độ cho giáo viên.</li><li>Giúp học sinh nhút nhát tự tin đặt câu hỏi và thực hành ngoại ngữ mọi lúc.</li><li>Cảnh báo sớm nguy cơ mất gốc trước các kỳ kiểm tra định kỳ.</li></ul><p>Tuy nhiên, các chuyên gia giáo dục nhấn mạnh AI chỉ nên đóng vai trò "gia sư gợi ý", không được làm thay bài tập. Nhà trường cần hướng dẫn học sinh kiểm chứng thông tin và rèn luyện kỹ năng giải quyết vấn đề độc lập.</p>',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    13960, true, true, true, '2026-12-18'
),
(
    'quoc-hoi-thong-qua-lo-trinh-mien-giam-hoc-phi-moi',
    'Quốc hội thông qua lộ trình miễn, giảm học phí mới cho học sinh phổ thông công lập',
    'chinh-sach',
    'Hoàng Nam',
    'Chính sách mới giúp giảm đáng kể gánh nặng tài chính cho hàng triệu gia đình, đồng thời nâng cao tỷ lệ tiếp cận giáo dục công bằng.',
    '<p>Chính sách hỗ trợ học phí mới vừa được thông qua nhận được sự đồng thuận rất cao từ phụ huynh, nhà giáo và giới nghiên cứu giáo dục trên cả nước.</p><h3>Trọng tâm hướng đến vùng khó khăn và gia đình thu nhập thấp</h3><p>Ngân sách nhà nước sẽ bổ sung nguồn lực đảm bảo chi thường xuyên cho các cơ sở giáo dục công lập, đồng thời hỗ trợ chi phí học tập thiết yếu như sách giáo khoa và bữa ăn bán trú tại các xã vùng sâu, vùng xa.</p><ul><li>Đảm bảo không có học sinh phải bỏ học vì hoàn cảnh kinh tế khó khăn.</li><li>Khuyến khích các địa phương chủ động cân đối ngân sách để mở rộng đối tượng thụ hưởng.</li><li>Tăng cường giám sát công khai các khoản thu đầu năm học trong nhà trường.</li></ul><p>Bộ GD&ĐT đang khẩn trương ban hành thông tư hướng dẫn chi tiết để các Sở GD&ĐT kịp thời triển khai đồng bộ từ học kỳ tới.</p>',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    21450, true, true, true, '2026-12-17'
),
(
    'bi-quyet-active-recall-va-spaced-repetition-on-thi',
    'Bí quyết áp dụng phương pháp Active Recall và Spaced Repetition khi ôn thi học kỳ',
    'phuong-phap-hoc',
    'Lan Chi',
    'Thay vì đọc đi đọc lại vở ghi nhiều giờ liền, kỹ thuật gợi nhớ chủ động kết hợp lặp lại ngắt quãng giúp tăng gấp đôi khả năng ghi nhớ dài hạn.',
    '<p>Nhiều học sinh than phiền rằng dù dành hàng giờ gạch chân sách giáo khoa nhưng khi bước vào phòng thi vẫn dễ quên kiến thức. Nguyên nhân cốt lõi nằm ở thói quen học thụ động.</p><h3>Active Recall — Tự kiểm tra thay vì đọc lại</h3><p>Active Recall yêu cầu bạn đóng sách lại và tự đặt câu hỏi để não bộ chủ động truy xuất thông tin. Quá trình "cố gắng nhớ lại" này giúp củng cố các liên kết thần kinh mạnh mẽ hơn rất nhiều so với việc đọc lướt.</p><h3>Spaced Repetition — Ôn tập đúng thời điểm sắp quên</h3><p>Hãy chia lịch ôn tập theo các khoảng thời gian tăng dần: sau 1 ngày, 3 ngày, 7 ngày và 14 ngày. Bạn có thể dùng sổ tay flashcard hoặc ứng dụng số để theo dõi hiệu quả hơn.</p><blockquote>"Học thông minh không phải là ngồi trước bàn lâu hơn, mà là buộc bộ não làm việc tích cực trong khoảng thời gian tập trung cao độ."</blockquote>',
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
    11840, false, false, true, '2026-12-16'
),
(
    'lich-thi-danh-gia-nang-luc-hai-dai-hoc-quoc-gia-2027',
    'Lịch thi đánh giá năng lực của hai Đại học Quốc gia dự kiến năm 2027',
    'tuyen-sinh',
    'Đức Huy',
    'Thí sinh có thể chủ động chọn đợt thi phù hợp từ tháng 3 đến tháng 6 với cấu trúc đề bám sát Chương trình GDPT mới.',
    '<p>Đại học Quốc gia Hà Nội và Đại học Quốc gia TP.HCM vừa công bố khung thời gian dự kiến cho kỳ thi đánh giá năng lực năm 2027 nhằm giúp học sinh lớp 12 sớm có kế hoạch ôn luyện.</p><h3>Mở rộng điểm thi tại nhiều tỉnh thành</h3><p>Để giảm chi phí đi lại cho thí sinh ở xa, cả hai đơn vị đều dự kiến bổ sung thêm cụm thi mới tại khu vực miền Trung, Tây Nguyên và Đồng bằng sông Cửu Long.</p><ul><li>Đợt 1 dự kiến diễn ra vào cuối tháng 3/2027.</li><li>Đợt 2 diễn ra vào cuối tháng 5 hoặc đầu tháng 6/2027.</li><li>Cấu trúc bài thi tăng cường câu hỏi vận dụng thực tiễn và đọc hiểu dữ liệu.</li></ul><p>Các thí sinh nên làm thử đề minh họa trên hệ thống chính thức để quen với áp lực thời gian và giao diện thi trên máy tính.</p>',
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    16320, false, false, true, '2026-12-15'
),
(
    'thu-vien-dai-hoc-chuyen-minh-khong-gian-sang-tao-24-7',
    'Thư viện đại học chuyển mình thành không gian sáng tạo và học tập mở 24/7',
    'cong-nghe-giao-duc',
    'Ngọc Linh',
    'Không chỉ là nơi mượn sách truyền thống, thư viện hiện đại tích hợp phòng lab đa phương tiện, không gian họp nhóm và kho học liệu số khổng lồ.',
    '<p>Thay vì hình ảnh yên tĩnh và khép kín như trước đây, hàng loạt thư viện trường đại học tại Hà Nội, Đà Nẵng và TP.HCM đã được cải tạo thành mô hình Learning Commons hiện đại.</p><h3>Kết nối tri thức số và cộng tác nhóm</h3><p>Sinh viên có thể đặt phòng thảo luận cách âm qua ứng dụng điện thoại, truy cập miễn phí hàng chục nghìn tạp chí khoa học quốc tế và mượn thiết bị quay dựng phục vụ bài tập dự án.</p><p>Trong mùa thi, nhiều thư viện mở cửa đến khuya hoặc hoạt động 24/7 kèm khu vực nghỉ ngơi ngắn, tạo môi trường học tập an toàn và đầy cảm hứng cho sinh viên.</p>',
    'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    8740, false, false, true, '2026-12-14'
),
(
    'kinh-nghiem-chon-nganh-chuan-bi-ho-so-du-hoc-duc',
    'Kinh nghiệm chọn ngành và chuẩn bị hồ sơ du học Đức miễn học phí',
    'du-hoc',
    'Thu Trang',
    'Nắm rõ lộ trình học tiếng Đức, thủ tục APS và chứng minh tài chính giúp học sinh tiết kiệm tối đa thời gian và chi phí làm hồ sơ.',
    '<p>Đức tiếp tục là điểm đến hấp dẫn hàng đầu của học sinh Việt Nam nhờ chất lượng đào tạo kỹ thuật, kinh tế vượt trội và chính sách miễn học phí tại phần lớn trường đại học công lập.</p><h3>Ba mốc quan trọng cần chuẩn bị sớm</h3><ul><li><strong>Ngoại ngữ:</strong> Nên bắt đầu học tiếng Đức từ lớp 10 hoặc 11 để đạt tối thiểu trình độ B1/B2 trước khi nộp hồ sơ dự bị đại học.</li><li><strong>Thủ tục APS:</strong> Kiểm tra kỹ giấy tờ học tập và đăng ký phỏng vấn sớm để tránh trùng lịch cao điểm.</li><li><strong>Kế hoạch tài chính:</strong> Chuẩn bị tài khoản phong tỏa theo mức quy định mới nhất và tìm hiểu các chương trình làm thêm hợp pháp cho sinh viên.</li></ul><p>Sự chủ động trong khâu tìm hiểu thông tin từ trang chính thức của DAAD Việt Nam sẽ giúp bạn tránh được nhiều rủi ro không đáng có.</p>',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    10920, false, false, true, '2026-12-13'
),
(
    'cach-lap-thoi-gian-bieu-pomodoro-can-bang-hoc-tap',
    'Cách lập thời gian biểu Pomodoro cân bằng giữa học tập, thể thao và giấc ngủ',
    'phuong-phap-hoc',
    'Tuấn Kiệt',
    'Chu kỳ tập trung 25 phút học - 5 phút nghỉ giúp giảm tình trạng học dồn, tăng sự tỉnh táo và bảo vệ sức khỏe tinh thần mùa thi.',
    '<p>Áp lực bài vở dày đặc khiến nhiều học sinh có thói quen thức khuya liên tục. Tuy nhiên, thiếu ngủ lại làm suy giảm nghiêm trọng khả năng tiếp thu và tập trung ngày hôm sau.</p><h3>Bắt đầu đơn giản với 4 phiên Pomodoro mỗi tối</h3><p>Chọn một nhiệm vụ cụ thể như giải 15 câu trắc nghiệm Toán hoặc học 20 từ vựng tiếng Anh. Tắt thông báo điện thoại, đặt đồng hồ 25 phút tập trung tuyệt đối, sau đó đứng dậy vươn vai và uống nước trong 5 phút.</p><p>Sau 4 phiên liên tiếp, hãy nghỉ dài 20–30 phút. Kết hợp 30 phút vận động thể thao buổi chiều và ngủ đủ 7–8 tiếng sẽ giúp bạn duy trì phong độ bền bỉ suốt năm học.</p>',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1200&q=80',
    9450, false, false, true, '2026-12-12'
),
(
    'de-xuat-tang-phu-cap-uu-dai-nghe-cho-giao-vien',
    'Đề xuất tăng phụ cấp ưu đãi nghề cho giáo viên mầm non và vùng đặc biệt khó khăn',
    'chinh-sach',
    'Hồng Vân',
    'Chính sách mới kỳ vọng giữ chân đội ngũ nhà giáo trẻ, thu hút nhân lực chất lượng cao gắn bó lâu dài với sự nghiệp trồng người.',
    '<p>Trước thực trạng thiếu hụt giáo viên cục bộ tại một số địa phương và bậc học mầm non, Bộ GD&ĐT phối hợp với các bộ ngành liên quan đang hoàn thiện đề xuất điều chỉnh mức phụ cấp ưu đãi nghề.</p><h3>Ghi nhận đúng áp lực công việc đặc thù</h3><p>Giáo viên mầm non thường làm việc từ 9–10 giờ mỗi ngày với áp lực chăm sóc và giáo dục trẻ nhỏ rất cao. Việc nâng phụ cấp kết hợp cải thiện điều kiện nhà công vụ cho thầy cô vùng cao được kỳ vọng tạo động lực thiết thực.</p><p>Bên cạnh thu nhập, nhiều chuyên gia cũng đề xuất giảm bớt thủ tục hành chính, sổ sách không cần thiết để nhà giáo toàn tâm đầu tư cho bài giảng sáng tạo.</p>',
    'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    12670, false, false, true, '2026-12-11'
),
(
    'xu-huong-nganh-hoc-hot-nam-2027-khoi-nganh-xanh',
    'Xu hướng ngành học hot năm 2027: Khối ngành xanh và khoa học dữ liệu bứt phá',
    'tuyen-sinh',
    'Gia Hưng',
    'Nhu cầu tuyển dụng nhân lực am hiểu phân tích dữ liệu, phát triển bền vững và kinh tế số tăng mạnh tại các doanh nghiệp lớn.',
    '<p>Báo cáo thị trường lao động cuối năm 2026 cho thấy cơ cấu ngành nghề được doanh nghiệp săn đón đang chuyển dịch mạnh mẽ theo hướng số hóa và xanh hóa.</p><h3>Ba gợi ý cho học sinh đang cân nhắc chọn ngành</h3><ul><li><strong>Khoa học dữ liệu & AI ứng dụng:</strong> Không chỉ trong công nghệ thông tin mà còn cần thiết ở tài chính, logistics và y tế.</li><li><strong>Quản trị năng lượng & môi trường:</strong> Đáp ứng tiêu chuẩn phát triển bền vững (ESG) của doanh nghiệp xuất khẩu.</li><li><strong>Thiết kế trải nghiệm & truyền thông số:</strong> Kết hợp giữa tư duy sáng tạo, tâm lý học và công nghệ mới.</li></ul><p>Tuy nhiên, yếu tố quyết định thành công lâu dài vẫn là sự phù hợp giữa sở thích, năng lực cá nhân và tinh thần học hỏi suốt đời.</p>',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    14190, false, false, true, '2026-12-10'
),
(
    '5-nen-tang-hoc-truc-tuyen-mien-phi-ky-nang-stem',
    '5 nền tảng học trực tuyến miễn phí giúp học sinh tự rèn kỹ năng STEM tại nhà',
    'cong-nghe-giao-duc',
    'Phương Thảo',
    'Kho bài giảng tương tác, thí nghiệm mô phỏng 3D và khóa lập trình cơ bản mở ra cơ hội tiếp cận tri thức chất lượng cao cho mọi học sinh.',
    '<p>Nhờ sự phát triển của học liệu mở (OER), chỉ với một chiếc máy tính bảng hoặc laptop kết nối Internet, học sinh phổ thông đã có thể tự thực hành các thí nghiệm Vật lý, Hóa học và lập trình hoàn toàn miễn phí.</p><h3>Ưu điểm của thí nghiệm mô phỏng trực tuyến</h3><p>Các phòng thí nghiệm ảo cho phép học sinh thay đổi tham số mạch điện, phản ứng hóa học hay quỹ đạo chuyển động để trực quan hóa nguyên lý khó hiểu mà không gặp rủi ro an toàn.</p><p>Để việc tự học đạt hiệu quả cao, học sinh nên đặt mục tiêu hoàn thành theo tuần và ghi chép lại những câu hỏi thắc mắc để trao đổi cùng thầy cô trên lớp.</p>',
    'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80',
    10310, false, false, true, '2026-12-09'
),
(
    'du-hoc-sinh-viet-tai-nhat-chia-se-vuot-rao-can-ngon-ngu',
    'Cộng đồng du học sinh Việt tại Nhật Bản chia sẻ cách vượt qua rào cản ngôn ngữ',
    'du-hoc',
    'Khánh Vy',
    'Tham gia câu lạc bộ giao lưu địa phương, đọc tin tức ngắn mỗi sáng và mạnh dạn trò chuyện giúp cải thiện khả năng phản xạ rõ rệt.',
    '<p>Dù đã có chứng chỉ tiếng Nhật trước khi lên đường, không ít tân du học sinh vẫn cảm thấy bỡ ngỡ trước tốc độ nói tự nhiên và văn hóa giao tiếp nơi giảng đường đại học Nhật Bản.</p><h3>Học từ đời sống thực tế mỗi ngày</h3><p>Thay vì chỉ bám vào sách giáo trình ngữ pháp, các bạn sinh viên năm cuối khuyên người mới nên ghi âm lại các mẫu câu thông dụng khi đi tàu điện, siêu thị hoặc làm việc nhóm và tích cực tham gia hoạt động ngoại khóa cùng sinh viên bản xứ.</p><p>Sự kiên nhẫn và cởi mở đón nhận góp ý sẽ biến giai đoạn khó khăn ban đầu thành kỷ niệm đáng nhớ nhất của tuổi trẻ.</p>',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    7890, false, false, true, '2026-12-08'
),
(
    'doi-moi-kiem-tra-danh-gia-mon-ngu-van',
    'Đổi mới kiểm tra đánh giá môn Ngữ văn: Khuyến khích tư duy độc lập, nói không với văn mẫu',
    'chinh-sach',
    'Văn Tùng',
    'Sử dụng ngữ liệu hoàn toàn ngoài sách giáo khoa trong các đề kiểm tra giúp khơi dậy năng lực cảm thụ và lập luận thực chất của học sinh.',
    '<p>Việc đổi mới cách ra đề và chấm thi môn Ngữ văn theo định hướng phát triển năng lực đang tạo nên những chuyển biến tích cực trong cả cách dạy của thầy lẫn cách học của trò.</p><h3>Khi học sinh được lắng nghe góc nhìn riêng</h3><p>Thay vì học thuộc lòng hàng chục bài văn mẫu, học sinh giờ đây được rèn kỹ năng đọc hiểu nhanh văn bản mới, nhận diện luận điểm và trình bày chính kiến cá nhân một cách mạch lạc, có dẫn chứng thuyết phục.</p><p>Nhiều giáo viên nhận xét không khí tiết học trở nên sôi nổi hơn hẳn khi học sinh biết rằng quan điểm sáng tạo, hợp lý của mình luôn được trân trọng.</p>',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
    13240, false, false, true, '2026-12-07'
)
on conflict (slug) do nothing;
