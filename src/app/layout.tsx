import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://paul-labs.dev"),
  title: "Paul Labs — Thiết Kế Website, Web App Doanh Nghiệp & Tự Động Hóa",
  description:
    "Paul Labs chuyên thiết kế website doanh nghiệp chuyển đổi cao, xây dựng web app quản trị và quy trình tự động hóa AI / n8n. Chỉ cọc 10% khởi động, tặng Tên miền .com + Server 1 năm, bảo hành 12 tháng trọn gói.",
  keywords: [
    "Paul Labs",
    "Thiết kế website doanh nghiệp",
    "Web App Next.js",
    "Tự động hóa n8n",
    "AI Agent",
    "Báo giá website miễn phí",
    "Đức Cảnh Paul",
    "Thiết kế landing page",
  ],
  authors: [{ name: "Nguyễn Đức Cảnh (Paul)", url: "https://zalo.me/0945553908" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Paul Labs — Thiết Kế Website & Giải Pháp Số Doanh Nghiệp",
    description:
      "Website tốc độ cao, giao diện độc quyền, tích hợp AI & n8n tự động hóa vận hành. Xem demo và nhận báo giá 0đ.",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/assets/projects/finance-crm.png",
        width: 1200,
        height: 630,
        alt: "Paul Labs Preview",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${playfair.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen font-sans bg-slate-50 text-slate-900 dark:bg-[#0a0f16] dark:text-[#f1f5f9] antialiased selection:bg-sky-500 selection:text-white transition-colors duration-200">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
