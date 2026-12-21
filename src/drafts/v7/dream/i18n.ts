/**
 * (사)꿈을 키우는 세상 독립 사이트 — 언어 · 경로 설정 (단일 관리 지점)
 *
 * 다국어 확장 방법 (중국어 zh · 몽골어 mn):
 *  1) 아래 `locales`에서 해당 언어 status를 "live"로 바꾸고 `Locale` 타입에 코드를 추가
 *  2) TypeScript가 `Record<Locale, …>`로 된 모든 콘텐츠의 빈 번역을 오류로 알려 줌 → 채우기
 *  3) `src/app/(dream)/v7/<code>/dream/**` 라우트 파일 5개 복제 (ko/en과 동일 구조)
 * 경로 규칙은 `dreamHref()` 한 곳에서만 만든다.
 */
import { asset } from "@/lib/env";

/** 현재 서비스 중인 언어 */
export type Locale = "ko" | "en";

export type LocaleInfo = {
  code: string;
  /** 언어 이름 (해당 언어로) */
  label: string;
  short: string;
  htmlLang: string;
  status: "live" | "planned";
};

export const locales: LocaleInfo[] = [
  { code: "ko", label: "한국어", short: "KR", htmlLang: "ko", status: "live" },
  { code: "en", label: "English", short: "EN", htmlLang: "en", status: "live" },
  { code: "zh", label: "中文", short: "中文", htmlLang: "zh-Hans", status: "planned" },
  { code: "mn", label: "Монгол", short: "MN", htmlLang: "mn", status: "planned" },
];

export type DreamPage = "home" | "about" | "programs" | "news" | "support";

const pageSegment: Record<DreamPage, string> = {
  home: "",
  about: "/about",
  programs: "/programs",
  news: "/news",
  support: "/support",
};

/** 꿈키세 사이트 내부 경로 — 정식 오픈 시 서브도메인(dream.…)으로 옮기면 이 함수만 바꾸면 된다 */
export function dreamHref(locale: string, page: DreamPage, hash?: string): string {
  const prefix = locale === "ko" ? "/v7/dream" : `/v7/${locale}/dream`;
  return asset(`${prefix}${pageSegment[page]}${hash ? `#${hash}` : ""}`);
}

/** 그룹 · 형제 법인 사이트 경로 (새 탭으로 연다) */
export function groupHref(locale: Locale, slug?: "ip" | "biz"): string {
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
  readMore: string;
  allNews: string;
  backToTop: string;
  onThisPage: string;
  home: string;
  here: string;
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
    readMore: "자세히 보기",
    allNews: "전체 보기",
    backToTop: "맨 위로",
    onThisPage: "하위 메뉴",
    home: "홈",
    here: "현재 위치",
  },
  en: {
    skip: "Skip to main content",
    menu: "Open menu",
    close: "Close menu",
    language: "Choose language",
    planned: "Coming soon",
    groupLink: "SOL2 MIREYUN Group",
    familySites: "Family sites",
    readMore: "Learn more",
    allNews: "View all",
    backToTop: "Back to top",
    onThisPage: "Section menu",
    home: "Home",
    here: "You are here",
  },
};
