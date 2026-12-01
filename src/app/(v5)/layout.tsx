import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./v5.css";
import SmoothScroll from "@/drafts/v5/components/SmoothScroll";
import DraftSwitcher from "@/components/DraftSwitcher";
import { asset, IS_DRAFT } from "@/lib/env";
import { site } from "@/content/site";

const title = "미래연 그룹 — SOL2 MIREYUN";
const description =
  "태양처럼 빛나도록, 그림자처럼 늘 곁에서. 기술과 기업 성장, 사회적 가치를 하나로 연결하는 미래연 그룹 대표 홈페이지입니다.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title,
  description,
  applicationName: "미래연 그룹",
  keywords: [
    "미래연 그룹",
    "SOL2 MIREYUN",
    "국제특허법률사무소 미래연",
    "솔투미래연",
    "사단법인 꿈을 키우는 세상",
    "지식재산",
    "기술사업화",
    "IP 금융",
  ],
  alternates: { canonical: "/v5" },
  openGraph: {
    type: "website",
    siteName: "미래연 그룹",
    locale: "ko_KR",
    url: "/v5",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: asset("/brand/logo.png"), apple: asset("/brand/logo.png") },
  ...(IS_DRAFT ? { robots: { index: false, follow: false } } : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#07090f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function V5Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-theme="dark" suppressHydrationWarning>
      <body>
        <div className="v5-progress" aria-hidden="true" />
        <SmoothScroll />
        {children}
        <DraftSwitcher current="v5" />
      </body>
    </html>
  );
}
