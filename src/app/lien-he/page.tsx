import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Home, Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Liên hệ & Gửi góp ý",
  description: "Liên hệ và gửi ý kiến đóng góp tới tòa soạn EduNews.",
};

export default function ContactPage() {
  return (
    <div>
      <nav className="mb-4 flex items-center gap-2 text-xs text-[var(--edu-text-muted)]">
        <Link href="/" className="inline-flex items-center gap-1 text-[var(--edu-primary)] hover:underline">
          <Home className="h-3.5 w-3.5" /> Trang chủ
        </Link>
        <span>/</span>
        <span>Liên hệ &amp; Góp ý</span>
      </nav>

      <div className="mb-6 rounded-xl border border-[var(--edu-border)] border-l-4 border-l-[var(--edu-primary)] bg-[var(--edu-surface)] p-5 shadow-sm">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[var(--edu-primary)]">
          <MessageCircle className="h-6 w-6" /> Liên hệ &amp; Gửi góp ý
        </h1>
        <p className="mt-1 text-sm text-[var(--edu-text-muted)]">
          EduNews luôn lắng nghe phản hồi, ý kiến đóng góp và bài viết cộng tác từ quý độc giả,
          thầy cô và học sinh.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="h-full rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-[var(--edu-primary)]">
              Biểu mẫu liên hệ tòa soạn
            </h2>
            <ContactFormClient />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex h-full flex-col gap-6 rounded-xl border border-[var(--edu-border)] bg-[var(--edu-surface)] p-6 shadow-sm">
            <div>
              <h2 className="mb-4 text-lg font-bold text-[var(--edu-primary)]">
                Thông tin tòa soạn EduNews
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: "Địa chỉ",
                    desc: "Số 123 đường Tri Thức, Quận Cầu Giấy, TP. Hà Nội",
                  },
                  {
                    icon: Phone,
                    title: "Đường dây nóng",
                    desc: "(024) 3888 9999 • 0909 123 456",
                  },
                  {
                    icon: Mail,
                    title: "Email tiếp nhận",
                    desc: "toasoan@edunews.vn",
                  },
                  {
                    icon: Clock,
                    title: "Giờ làm việc",
                    desc: "Thứ 2 – Thứ 6: 08:00 – 17:30",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--edu-primary-light)] text-[var(--edu-primary)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[var(--edu-text)]">
                          {item.title}
                        </div>
                        <div className="text-sm text-[var(--edu-text-muted)]">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto rounded-lg border border-[var(--edu-border)] bg-[var(--edu-surface-alt)] p-4">
              <div className="mb-1 flex items-center gap-1.5 text-sm font-bold text-[var(--edu-primary)]">
                <Info className="h-4 w-4" /> Lưu ý khi gửi cộng tác
              </div>
              <p className="text-xs leading-relaxed text-[var(--edu-text-muted)]">
                Bài viết gửi cộng tác vui lòng ghi rõ nguồn thông tin, tên tác giả và ảnh minh
                họa. Mọi tin nhắn gửi tại đây sẽ xuất hiện trực tiếp trong trang quản trị{" "}
                <strong>/admin</strong> khi đã kết nối Supabase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
