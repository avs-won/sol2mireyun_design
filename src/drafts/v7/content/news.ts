import type { BusinessSlug, Locale } from "./businesses";

export type NewsScope = "group" | BusinessSlug;

export type NewsItem = {
  id: string;
  scope: NewsScope;
  date: string;
  sourceLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  /** 아코디언을 펼쳤을 때 보여주는 핵심 요약 2~3문장 */
  detail: Record<Locale, string>;
};

/**
 * 그룹 메인용 주요 소식 3건
 * - 클릭 시 바로 외부로 튕기지 않고 인라인 아코디언 브리프를 먼저 보여준 뒤,
 *   원할 때 해당 사업 홈페이지(새 탭)로 이동하도록 설계했습니다.
 */
export const newsItems: NewsItem[] = [
  {
    id: "ip-global-strategy",
    scope: "ip",
    date: "2026.11",
    sourceLabel: { ko: "특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    title: {
      ko: "기술평가와 해외 진출을 고려한 특허 포트폴리오 설계",
      en: "Designing Patent Portfolios for Valuation and Global Expansion",
    },
    detail: {
      ko: "단순 출원을 넘어 투자 심사·기술가치평가·해외 PCT 확장을 함께 겨냥하는 청구항 설계 기준을 정리했습니다. 초기 단계부터 사업화 전략을 반영한 권리화 상담은 특허법률사무소 미래연 공식 홈페이지에서 안내합니다.",
      en: "We outline claim architecture principles tailored for venture diligence, technology valuation, and international PCT filings. Full advisory details are available on the Mireyun Patent & Law website.",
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
    detail: {
      ko: "기업이 보유한 특허와 연구 성과를 기술거래, IP 담보·보증 금융, TIPS 및 정부 R&D 과제로 연결하는 단계별 사업화 로드맵을 소개합니다. 기업 맞춤 자금·사업화 진단은 ㈜솔투미래연 홈페이지에서 확인하실 수 있습니다.",
      en: "Discover our step-by-step commercialization roadmap turning existing IP into tech transfer deals, IP-backed financing, and TIPS programs on the Sol2 Mireyun website.",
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
    detail: {
      ko: "미래연 그룹 구성원과 협력 전문가가 함께 참여하는 청소년·청년 진로 멘토링 및 창의 교육 프로그램을 확대 운영하고 있습니다. 활동 소식과 참여·후원 안내는 사단법인 꿈을 키우는 세상 홈페이지에서 보실 수 있습니다.",
      en: "We are expanding youth creative education and career mentoring programs led by Mireyun specialists and community partners. Learn how to join or support on the Growing Dreams website.",
    },
  },
];
