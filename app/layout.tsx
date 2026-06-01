import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Портфолио обучающегося",
  description: "Верстка портфолио обучающегося ОГУ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="portfolio-body">{children}</body>
    </html>
  );
}
