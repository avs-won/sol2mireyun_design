/**
 * 국제특허법률사무소 미래연 독립 사이트 — 언어 · 경로 설정 (단일 관리 지점)
 *
 * 꿈키세(`drafts/v7/dream/i18n.ts`)와 같은 규칙:
 *  - 중국어 · 몽골어 등은 `locales`에 status "planned"로 두고, 열 때 `Locale`에 코드를 추가하면
 *    TypeScript가 `Record<Locale, …>` 번역 누락을 모두 알려 준다.
 *  - 경로는 `ipHref()` 한 곳에서만 만든다 → 정식 오픈 시 서브도메인(ip.…)으로 옮기면 이 함수만 수정.
 */
import { asset } from "@/lib/env";

export type Locale = "ko" | "en";

export type LocaleInfo = {
  code: string;
  label: string;
  short: string;
  htmlLang: string;
  status: "live" | "planned";
};

export const locales: LocaleInfo[] = [
  { code: "ko", label: "한국어", short: "KR", htmlLang: "ko", status: "live" },
  { code: "en", label: "English", short: "EN", htmlLang: "en", status: "live" },
  { code: "zh", label: "中文", short: "中文", htmlLang: "zh-Hans", status: "planned" },
  { code: "ja", label: "日本語", short: "JP", htmlLang: "ja", status: "planned" },
];

export type IpPage = "home" | "about" | "practice" | "results" | "contact";

const pageSegment: Record<IpPage, string> = {
  home: "",
  about: "/about",
  practice: "/practice",
  results: "/results",
  contact: "/contact",
};

export function ipHref(locale: string, page: IpPage, hash?: string): string {
  const prefix = locale === "ko" ? "/v7/ip" : `/v7/${locale}/ip`;
  return asset(`${prefix}${pageSegment[page]}${hash ? `#${hash}` : ""}`);
}

/** 그룹 · 형제 법인 사이트 (새 탭) */
export function groupHref(locale: Locale, slug?: "biz" | "dream"): string {
  const base = locale === "ko" ? "/v7" : "/v7/en";
  return asset(slug ? `${base}/${slug}` : base);
}

type Ui = {
  skip: string;
  menu: string;
  close: string;
  language: string;
  planned: string;
  groupLink: string;
  familySites: string;
  backToTop: string;
  onThisPage: string;
  consult: string;
  home: string;
  here: string;
  photoNeeded: string;
};

export const ui: Record<Locale, Ui> = {
  ko: {
    skip: "본문으로 건너뛰기",
    menu: "메뉴 열기",
    close: "메뉴 닫기",
    language: "언어 선택",
    planned: "준비 중",
    groupLink: "미래연 그룹",
    familySites: "패밀리 사이트",
    backToTop: "맨 위로",
    onThisPage: "이 페이지 목차",
    consult: "상담 신청",
    home: "홈",
    here: "현재 위치",
    photoNeeded: "사진 필요",
  },
  en: {
    skip: "Skip to main content",
    menu: "Open menu",
    close: "Close menu",
    language: "Choose language",
    planned: "Coming soon",
    groupLink: "SOL2 MIREYUN Group",
    familySites: "Family sites",
    backToTop: "Back to top",
    onThisPage: "On this page",
    consult: "Contact us",
    home: "Home",
    here: "Breadcrumb",
    photoNeeded: "Photo needed",
  },
};
