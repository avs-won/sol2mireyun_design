/**
 * ㈜솔투미래연 독립 사이트 — 언어 · 경로 설정 (단일 관리 지점)
 * 특허(`ip/i18n.ts`) · 꿈키세(`dream/i18n.ts`)와 같은 규칙: 경로는 `bizHref()` 한 곳에서만 만든다.
 * 정식 오픈 때 서브도메인(biz.…)으로 옮기면 이 함수만 고치면 된다.
 */
import { asset } from "@/lib/env";

export type Locale = "ko" | "en";
/** 한 항목의 두 언어를 나란히 둔다 — 한쪽을 빠뜨리면 TypeScript가 알려 준다 */
export type T<V = string> = Record<Locale, V>;

export type LocaleInfo = { code: string; label: string; short: string; htmlLang: string; status: "live" | "planned" };

export const locales: LocaleInfo[] = [
  { code: "ko", label: "한국어", short: "KR", htmlLang: "ko", status: "live" },
  { code: "en", label: "English", short: "EN", htmlLang: "en", status: "live" },
  { code: "zh", label: "中文", short: "中文", htmlLang: "zh-Hans", status: "planned" },
  { code: "ja", label: "日本語", short: "JP", htmlLang: "ja", status: "planned" },
];

export type BizPage = "home" | "about" | "finance" | "technology" | "growth" | "results" | "contact";

const segment: Record<BizPage, string> = {
  home: "",
  about: "/about",
  finance: "/finance",
  technology: "/technology",
  growth: "/growth",
  results: "/results",
  contact: "/contact",
};

export function bizHref(locale: string, page: BizPage, hash?: string): string {
  const prefix = locale === "ko" ? "/v7/biz" : `/v7/${locale}/biz`;
  return asset(`${prefix}${segment[page]}${hash ? `#${hash}` : ""}`);
}

/** 그룹 · 형제 법인 사이트 (새 탭) */
export function groupHref(locale: Locale, slug?: "ip" | "dream"): string {
  const base = locale === "ko" ? "/v7" : "/v7/en";
  return asset(slug ? `${base}/${slug}` : base);
}

export const ui = {
  skip: { ko: "본문으로 건너뛰기", en: "Skip to main content" },
  menu: { ko: "메뉴 열기", en: "Open menu" },
  close: { ko: "메뉴 닫기", en: "Close menu" },
  mainMenu: { ko: "주 메뉴", en: "Main menu" },
  sitemap: { ko: "사이트맵", en: "Sitemap" },
  language: { ko: "언어 선택", en: "Choose language" },
  planned: { ko: "준비 중", en: "Coming soon" },
  group: { ko: "미래연 그룹", en: "SOL2 MIREYUN Group" },
  family: { ko: "패밀리 사이트", en: "Family sites" },
  top: { ko: "맨 위로", en: "Back to top" },
  onThisPage: { ko: "이 페이지 목차", en: "On this page" },
  consult: { ko: "상담 신청", en: "Contact us" },
  home: { ko: "홈", en: "Home" },
  here: { ko: "현재 위치", en: "Breadcrumb" },
} satisfies Record<string, T>;
