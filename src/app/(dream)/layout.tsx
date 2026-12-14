import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./dream.css";
import SmoothScroll from "@/drafts/v7/components/SmoothScroll";
import DraftSwitcher from "@/components/DraftSwitcher";
import { asset, IS_DRAFT } from "@/lib/env";
import { site } from "@/content/site";

/**
 * (사)꿈을 키우는 세상 독립 사이트 루트 레이아웃 — /v7/dream/** · /v7/en/dream/**
 * 그룹 V7과 루트 레이아웃 · CSS를 분리해 사이트 아이덴티티(색 · 서체 · 모션 · 메뉴)를 완전히 독립시킨다.
 * (다른 루트 레이아웃으로 이동하면 전체 새로고침 — 새 탭으로 여는 구조라 문제없음)
 */
const instrument = localFont({
  src: [
    { path: "../../fonts/instrumentserif/InstrumentSerif-Italic.woff2", style: "italic", weight: "400" },
    { path: "../../fonts/instrumentserif/InstrumentSerif-Regular.woff2", style: "normal", weight: "400" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const title = "사단법인 꿈을 키우는 세상";
const description =
  "꿈을 현실로 만들어 주기 위한 작은 실천. 청소년 · 청장년 · 취약계층 · 학부모와 함께 연극 · 음악 · 문화예술교육 · 나눔을 이어 가는 비영리 사단법인입니다.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title: { default: title, template: `%s | ${title}` },
  description,
  applicationName: title,
  keywords: ["꿈을 키우는 세상", "꿈키세", "사단법인", "문화예술교육", "청소년 연극", "진로체험", "미래연 그룹"],
  openGraph: { type: "website", siteName: title, title, description },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: asset("/brand/logo.png"), apple: asset("/brand/logo.png") },
  ...(IS_DRAFT ? { robots: { index: false, follow: false } } : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function DreamLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={instrument.variable} suppressHydrationWarning>
      <body>
        <div className="dr-progress" aria-hidden="true" />
        <SmoothScroll />
        {children}
        <DraftSwitcher current="v7" />
      </body>
    </html>
  );
}
