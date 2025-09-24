import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CalorieAI - 원클릭 AI 식단 기록 서비스",
  description: "음식 사진만 찍으면 AI가 자동으로 칼로리와 영양성분을 분석해주는 혁신적인 식단 관리 서비스",
  keywords: "식단관리, 칼로리, AI, 음식분석, 건강관리, 다이어트",
  authors: [{ name: "CalorieAI Team" }],
  openGraph: {
    title: "CalorieAI - 원클릭 AI 식단 기록 서비스",
    description: "음식 사진만 찍으면 AI가 자동으로 칼로리와 영양성분을 분석해주는 혁신적인 식단 관리 서비스",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
