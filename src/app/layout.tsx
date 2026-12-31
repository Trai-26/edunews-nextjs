import type { Metadata } from "next";
import { Be_Vietnam_Pro, Merriweather } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCategories, getPublishedArticles } from "@/lib/data";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
});

const merriweather = Merriweather({
  subsets: ["latin", "vietnamese"],
  weight: ["700"],
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "EduNews - Cổng thông tin giáo dục",
    template: "%s | EduNews",
  },
  description:
    "EduNews - Báo điện tử giáo dục hiện đại, cập nhật tin tức tuyển sinh, du học, phương pháp học, chính sách và công nghệ giáo dục.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "EduNews",
  },
};

export const revalidate = 60;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [categories, articles] = await Promise.all([
    getCategories(),
    getPublishedArticles(),
  ]);

  const searchItems = articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    category_slug: a.category_slug,
    image_url: a.image_url,
    published_at: a.published_at,
  }));

  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${merriweather.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('edunews-theme')==='dark'){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Header categories={categories} searchArticles={searchItems} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
        <Footer categories={categories} />
        <BackToTop />
      </body>
    </html>
  );
}
