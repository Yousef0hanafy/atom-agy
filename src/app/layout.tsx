import type { Metadata } from "next";
import { Cairo, Noto_Sans_Arabic } from "next/font/google";
import { Header } from "@/components/eaea/Header";
import { Footer } from "@/components/eaea/Footer";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "هيئة الطاقة الذرية المصرية — EAEA",
    template: "%s — هيئة الطاقة الذرية المصرية",
  },
  description:
    "الهيئة المصرية الرائدة في البحث والتطوير في التطبيقات السلمية للطاقة الذرية. تخدم الصحة والزراعة والصناعة والبيئة منذ 1955.",
  keywords: [
    "هيئة الطاقة الذرية",
    "EAEA",
    "الطاقة النووية",
    "التطبيقات السلمية",
    "مصر",
    "النظائر المشعة",
    "المفاعلات البحثية",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/images/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "هيئة الطاقة الذرية المصرية",
    description:
      "الريادة في مجالات البحث والتطوير الوطني في التطبيقات السلمية للطاقة الذرية",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} ${notoSansArabic.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen pt-[4.25rem] lg:pt-[4.375rem]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
