import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./biz.css";
import SmoothScroll from "@/drafts/v7/components/SmoothScroll";
import DraftSwitcher from "@/components/DraftSwitcher";
import { asset, IS_DRAFT } from "@/lib/env";
import { site } from "@/content/site";

/**
 * ㈜솔투미래연 독립 사이트 루트 레이아웃 — /v7/biz/** · /v7/en/biz/**
 * 그룹 V7 · 특허(ip) · 꿈키세(dream)와 루트 레이아웃 · CSS를 분리한다.
 */
const title = "㈜솔투미래연";
const description =
  "기술을 가치로, 가치를 성장으로. 특허와 기술을 근거로 맞는 자금을 찾고, 기업 인증 · 연구소기업 · 기술사업화까지 이어 드립니다.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title: { default: `${title} | IP 금융 · 기술사업화 · 기업성장`, template: `%s | ${title}` },
  description,
  applicationName: title,
  keywords: ["솔투미래연", "IP 금융", "기술사업화", "기술이전", "연구소기업", "벤처기업 확인", "정책자금", "미래연 그룹"],
  openGraph: { type: "website", siteName: title, title, description },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: asset("/brand/logo.png"), apple: asset("/brand/logo.png") },
  ...(IS_DRAFT ? { robots: { index: false, follow: false } } : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function BizLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <div className="bz-progress" aria-hidden="true" />
        <SmoothScroll />
        {children}
        <DraftSwitcher current="v7" />
      </body>
    </html>
  );
}
