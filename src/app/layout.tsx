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
    default: "هيئة الطاقة الذرية — EAEA",
    template: "%s — هيئة الطاقة الذرية",
  },
  description:
    "هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة. تأسست عام ١٩٥٥ لتكون أول كيان نووي في العالم العربي. تُوجّه أبحاثها وخدماتها نحو التطبيقات السلمية للطاقة الذرية في الصحة والزراعة والصناعة والبيئة.",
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
    title: "هيئة الطاقة الذرية",
    description:
      "هيئة حكومية ذات شخصية اعتبارية تتبع وزارة الكهرباء والطاقة المتجددة. تأسست عام ١٩٥٥.",
    type: "website",
    siteName: "هيئة الطاقة الذرية",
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
        <a
          href="#main-content"
          className="fixed top-1 right-1 z-[100] -translate-y-full bg-primary px-3 py-1.5 text-[0.75rem] font-medium text-white transition-transform focus:translate-y-0"
        >
          تخطي إلى المحتوى الرئيسي
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'GovernmentOrganization',
              name: 'هيئة الطاقة الذرية',
              alternateName: 'Egyptian Atomic Energy Authority',
              abbreviation: 'EAEA',
              url: 'https://eaea.org.eg',
              foundingDate: '1955',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '٣ شارع أحمد الزمر، مدينة نصر',
                addressLocality: 'القاهرة',
                addressCountry: 'EG',
              },
              parentOrganization: {
                '@type': 'GovernmentOrganization',
                name: 'وزارة الكهرباء والطاقة المتجددة',
                alternateName: 'Ministry of Electricity and Renewable Energy',
              },
            }),
          }}
        />
        <Header />
        <main id="main-content" className="min-h-screen pt-[5.5rem] lg:pt-[5.75rem]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
