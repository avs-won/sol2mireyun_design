import type { BusinessSlug, Locale } from "./businesses";

export type NewsScope = "group" | BusinessSlug;

export type NewsItem = {
  id: string;
  scope: NewsScope;
  date: string;
  sourceLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
};

/**
 * 그룹 메인용 초간결 주요 소식 (각 1줄 제목 + 1줄 요약)
 */
export const newsItems: NewsItem[] = [
  {
    id: "group-architecture-2026",
    scope: "group",
    date: "2026.12",
    sourceLabel: { ko: "미래연 그룹", en: "Mireyun Group" },
    title: {
      ko: "미래연 그룹 대표 홈페이지 및 3개 독립 사업 홈페이지 순차 오픈 안내",
      en: "Launching Mireyun Group Gateway & Three Dedicated Brand Websites",
    },
    summary: {
      ko: "그룹 대표 홈페이지를 중심으로 세 사업의 독립 서브도메인 웹 생태계를 순차 구축합니다.",
      en: "Rolling out a unified corporate gateway connected to dedicated subdomain brand websites.",
    },
  },
  {
    id: "ip-global-strategy",
    scope: "ip",
    date: "2026.11",
    sourceLabel: { ko: "특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    title: {
      ko: "기술평가와 글로벌 진출을 전제로 한 강한 특허 포트폴리오 설계",
      en: "Architecting Defensible Patent Portfolios for Valuation & Global Scale",
    },
    summary: {
      ko: "투자 심사와 해외 PCT 확장을 고려한 지식재산 권리화 기준을 안내합니다.",
      en: "How strategic claim architecture supports venture diligence and international filings.",
    },
  },
  {
    id: "biz-ip-finance",
    scope: "biz",
    date: "2026.11",
    sourceLabel: { ko: "㈜솔투미래연", en: "Sol2 Mireyun" },
    title: {
      ko: "보유 지식재산을 TIPS · 정책자금 · 기술이전으로 연결하는 성장 로드맵",
      en: "Bridging Intellectual Property to TIPS, Policy Funding & Tech Transfer",
    },
    summary: {
      ko: "기술기업이 보유 IP를 실질적인 자금과 사업화 동력으로 전환하는 연계 모델을 소개합니다.",
      en: "Converting IP assets into working capital, R&D grants, and strategic licensing.",
    },
  },
  {
    id: "dream-nextgen",
    scope: "dream",
    date: "2026.10",
    sourceLabel: { ko: "꿈을 키우는 세상", en: "Growing Dreams" },
    title: {
      ko: "전문가의 지식과 온기로 다음 세대의 가능성을 키우는 멘토링 동행",
      en: "Nurturing the Next Generation Through Mentorship and Care",
    },
    summary: {
      ko: "청소년·청년 창의 교육 및 진로 멘토링 공익 프로그램을 지속적으로 확대해 나갑니다.",
      en: "Expanding youth creative learning and career mentoring programs with group partners.",
    },
  },
];
