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
 * - 그룹 V7과 완전히 분리된 문화예술 공익 사단법인 전용 레이아웃
 * - 본문/UI는 Pretendard Variable, 문학적 에디토리얼 제목·인용은 Noto Serif KR · EB Garamond(정자체) 페어링
 */
const serifKr = localFont({
  src: "../../fonts/notoserifkr/NotoSerifKR[wght].woff2",
  weight: "300 700",
  variable: "--font-dream-serif-kr",
  display: "swap",
  preload: false,
});

const garamond = localFont({
  src: "../../fonts/ebgaramond/EBGaramond[wght].woff2",
  weight: "400 700",
  variable: "--font-dream-garamond",
  display: "swap",
  preload: false,
});

const title = "사단법인 꿈을 키우는 세상";
const description =
  "꿈을 현실로 만들어 주기 위한 작은 실천. 연극, 뮤지컬, 음악, 문화예술교육과 나눔으로 청소년과 청장년, 이웃의 꿈을 함께 키워 가는 비영리 사단법인입니다.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title: { default: title, template: `%s | ${title}` },
  description,
  applicationName: title,
  keywords: [
    "꿈을 키우는 세상",
    "꿈키세",
    "사단법인",
    "문화예술교육",
    "청소년 연극",
    "창작 뮤지컬",
    "진로체험",
    "미래연 그룹",
  ],
  openGraph: { type: "website", siteName: title, title, description },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: asset("/brand/logo.png"), apple: asset("/brand/logo.png") },
  ...(IS_DRAFT ? { robots: { index: false, follow: false } } : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function DreamLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${serifKr.variable} ${garamond.variable}`} suppressHydrationWarning>
      <body>
        <div className="dr-progress" aria-hidden="true" />
        <SmoothScroll />
        {children}
        <DraftSwitcher current="v7" />
      </body>
    </html>
  );
}
