import type { BusinessSlug, Locale } from "./businesses";

export type NewsKind = "notice" | "resource";

export type NewsItem = {
  id: string;
  kind: NewsKind;
  scope: BusinessSlug;
  /** "YYYY.MM.DD" — 날짜가 확인된 공지에만 적는다 */
  date?: string;
  sourceLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  /** 펼쳤을 때 보이는 요약 */
  detail: Record<Locale, string>;
  /** 계열사 사이트 안의 위치 (예: "/news", "/finance#prepare") */
  path: string;
};

export const newsKindLabel: Record<NewsKind, Record<Locale, string>> = {
  notice: { ko: "공지", en: "Notice" },
  resource: { ko: "자료", en: "Resource" },
};

/**
 * 그룹 메인 "소식·자료"
 * - 공지는 계열사 게시판에 실제로 올라간 글만(출처: dreamtogether.kr 공지사항), 자료는 계열사 사이트에 있는 페이지로 연결한다.
 * - 새 소식은 맨 위에 추가한다.
 */
export const newsItems: NewsItem[] = [
  {
    id: "dream-donation-2025",
    kind: "notice",
    scope: "dream",
    date: "2026.04.29",
    sourceLabel: { ko: "꿈을 키우는 세상", en: "Growing Dreams" },
    title: {
      ko: "2025년 연간 기부금 모금액 및 활용실적 명세서 공개",
      en: "2025 annual donation and expenditure report published",
    },
    detail: {
      ko: "2025년도 기부금 모금액과 활용실적 명세서를 공개했습니다. 연도별 공시 현황은 후원·참여 페이지에서 볼 수 있습니다.",
      en: "The 2025 statement of donations and how they were used is out. Reports for each year are listed on the support page.",
    },
    path: "/support#transparency",
  },
  {
    id: "dream-donation-2024",
    kind: "notice",
    scope: "dream",
    date: "2025.05.08",
    sourceLabel: { ko: "꿈을 키우는 세상", en: "Growing Dreams" },
    title: {
      ko: "2024년도 연간 기부금 모금액 및 활용실적 명세서 공개",
      en: "2024 annual donation and expenditure report published",
    },
    detail: {
      ko: "2024년도 기부금 모금액과 활용실적 명세서를 공개했습니다.",
      en: "The 2024 statement of donations and how they were used is out.",
    },
    path: "/support#transparency",
  },
  {
    id: "biz-prepare",
    kind: "resource",
    scope: "biz",
    sourceLabel: { ko: "솔투미래연", en: "Sol2 Mireyun" },
    title: {
      ko: "자금 상담 전 준비 서류 안내",
      en: "What to prepare before a funding consultation",
    },
    detail: {
      ko: "융자, 정부지원금, IP 담보대출, 투자유치 상담 전에 미리 챙기면 좋은 서류를 정리했습니다.",
      en: "Documents worth having ready before you ask about loans, grants, IP-backed loans or investment.",
    },
    path: "/finance#prepare",
  },
  {
    id: "ip-results",
    kind: "resource",
    scope: "ip",
    sourceLabel: { ko: "특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    title: {
      ko: "IP 컨설팅·기술설계·특허맵 수행 실적",
      en: "Track record in IP consulting, technology design and patent maps",
    },
    detail: {
      ko: "미래연 그룹이 수행한 과제를 업무와 기술 분야별로 찾아볼 수 있습니다.",
      en: "Browse projects carried out by the Mireyun group by type of work and field of technology.",
    },
    path: "/results",
  },
];
