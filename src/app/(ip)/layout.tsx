import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./ip.css";
import SmoothScroll from "@/drafts/v7/components/SmoothScroll";
import DraftSwitcher from "@/components/DraftSwitcher";
import { asset, IS_DRAFT } from "@/lib/env";
import { site } from "@/content/site";

/**
 * 국제특허법률사무소 미래연 독립 사이트 루트 레이아웃 — /v7/ip/** · /v7/en/ip/**
 * 그룹 V7 · 꿈키세와 루트 레이아웃 · CSS를 분리해 아이덴티티(색 · 서체 · 모션 · 메뉴)를 독립시킨다.
 */
const title = "국제특허법률사무소 미래연";
const description =
  "특허·실용신안·상표·디자인의 국내외 출원과 심사 대응, 심판·분쟁, 선행기술조사를 수행하는 특허사무소입니다.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title: { default: title, template: `%s | ${title}` },
  description,
  applicationName: title,
  keywords: ["국제특허법률사무소 미래연", "특허법률사무소", "변리사", "특허 출원", "선행기술조사", "특허맵", "미래연 그룹"],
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

export default function IpLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <div className="ip-progress" aria-hidden="true" />
        <SmoothScroll />
        {children}
        <DraftSwitcher current="v7" />
      </body>
    </html>
  );
}
