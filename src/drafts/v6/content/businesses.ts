export type Locale = "ko" | "en";
export type BusinessSlug = "ip" | "biz" | "dream";

export type BusinessItem = {
  slug: BusinessSlug;
  stepNo: string;
  subdomain: string;
  referenceNote: Record<Locale, string>;
  theme: {
    deep: string;
    accent: string;
    tint: string;
    surface: string;
    image: string;
  };
  pillarLabel: Record<Locale, string>;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
  /** 3요소 중 ② 짧은 한 줄 설명 */
  shortDesc: Record<Locale, string>;
  /** 3요소 중 ③ 브랜드 핵심 키워드 */
  keywords: Record<Locale, string[]>;
  ctaLabel: Record<Locale, string>;
  v5PreviewPath: Record<Locale, string>;
  sns: Array<{
    id: "instagram" | "kakao" | "whatsapp" | "line";
    label: Record<Locale, string>;
    status: Record<Locale, string>;
    href: string | null;
  }>;
};

/**
 * 미래연 그룹 3개 독립 사업 데이터 (v6)
 * - 그룹 메인에서는 딱 3요소(이름 · 짧은 설명 · 브랜드 키워드)만 명쾌하게 노출하고,
 *   세부 업무·수행실적·전문 상담은 각 독립 홈페이지(새 탭)로 연결합니다.
 */
export const businesses: BusinessItem[] = [
  {
    slug: "ip",
    stepNo: "01",
    subdomain: "ip.mireyun.com",
    referenceNote: {
      ko: "독립 홈페이지 방향 · BLT · 리앤목특허법인 결 (변리사 소개 · 세부 업무 · 수행실적 · 특허 상담)",
      en: "Independent Brand Site · Attorneys, Practice Areas, Track Record & Patent Consultation",
    },
    theme: {
      deep: "#0e3b2d",
      accent: "#24845f",
      tint: "#b8ebd6",
      surface: "#091612",
      image: "/v5/mirae-ip.jpg",
    },
    pillarLabel: {
      ko: "지식재산 권리화",
      en: "Intellectual Property",
    },
    name: {
      ko: "국제특허법률사무소 미래연",
      en: "Mireyun International Patent & Law Firm",
    },
    shortName: {
      ko: "특허법률사무소 미래연",
      en: "Mireyun Patent & Law",
    },
    shortDesc: {
      ko: "기업의 핵심 기술을 흔들리지 않는 지식재산 권리로 설계하고 보호합니다.",
      en: "Architecting and defending resilient intellectual property rights for core technologies.",
    },
    keywords: {
      ko: ["특허 · 상표 · 디자인", "전략 특허맵", "글로벌 PCT", "분쟁 대응"],
      en: ["Patents & Trademarks", "Patent Map", "Global PCT", "Dispute Defense"],
    },
    ctaLabel: {
      ko: "홈페이지 바로가기",
      en: "Visit Website",
    },
    v5PreviewPath: {
      ko: "/v5/ip",
      en: "/v5/en/ip",
    },
    sns: [
      { id: "instagram", label: { ko: "Instagram", en: "Instagram" }, status: { ko: "연계 예정", en: "Soon" }, href: null },
      { id: "kakao", label: { ko: "카카오톡 채널", en: "KakaoTalk" }, status: { ko: "준비 중", en: "Soon" }, href: null },
      { id: "whatsapp", label: { ko: "WhatsApp", en: "WhatsApp" }, status: { ko: "준비 중", en: "Soon" }, href: null },
    ],
  },
  {
    slug: "biz",
    stepNo: "02",
    subdomain: "biz.mireyun.com",
    referenceNote: {
      ko: "독립 홈페이지 방향 · 미쓰이물산 · yet2 결 (기술사업화 · 기술거래 · IP 금융 · 사업화 로드맵 · 기업 상담)",
      en: "Independent Brand Site · Commercialization, Tech Transfer, IP Finance & Corporate Advisory",
    },
    theme: {
      deep: "#0d2849",
      accent: "#2d72c4",
      tint: "#b4d5ff",
      surface: "#09111f",
      image: "/v5/mirae-biz.jpg",
    },
    pillarLabel: {
      ko: "기술사업화 · IP 금융",
      en: "Commercialization & Finance",
    },
    name: {
      ko: "㈜솔투미래연",
      en: "Sol2 Mireyun Co., Ltd.",
    },
    shortName: {
      ko: "㈜솔투미래연",
      en: "Sol2 Mireyun",
    },
    shortDesc: {
      ko: "확보된 기술과 지식재산을 자금, 기술거래, 기업의 지속 성장으로 연결합니다.",
      en: "Connecting intellectual property to capital, licensing, and sustained enterprise growth.",
    },
    keywords: {
      ko: ["기술사업화", "산학연 기술거래", "IP 금융 · TIPS", "기업 성장 지원"],
      en: ["Commercialization", "Tech Transfer", "IP Finance & TIPS", "Growth Advisory"],
    },
    ctaLabel: {
      ko: "홈페이지 바로가기",
      en: "Visit Website",
    },
    v5PreviewPath: {
      ko: "/v5/biz",
      en: "/v5/en/biz",
    },
    sns: [
      { id: "instagram", label: { ko: "Instagram", en: "Instagram" }, status: { ko: "연계 예정", en: "Soon" }, href: null },
      { id: "kakao", label: { ko: "카카오톡 채널", en: "KakaoTalk" }, status: { ko: "준비 중", en: "Soon" }, href: null },
      { id: "line", label: { ko: "LINE", en: "LINE" }, status: { ko: "준비 중", en: "Soon" }, href: null },
    ],
  },
  {
    slug: "dream",
    stepNo: "03",
    subdomain: "dream.mireyun.com",
    referenceNote: {
      ko: "독립 홈페이지 방향 · Virgin Unite · 아산나눔재단 결 (기관 소개 · 활동 및 프로그램 · 참여와 후원 안내)",
      en: "Independent Brand Site · Foundation Story, Programs, Mentoring & Support",
    },
    theme: {
      deep: "#5e1a32",
      accent: "#bd4770",
      tint: "#f7bfd2",
      surface: "#170b11",
      image: "/v5/mirae-dream.jpg",
    },
    pillarLabel: {
      ko: "사회공헌 · 나눔",
      en: "Social Impact",
    },
    name: {
      ko: "사단법인 꿈을 키우는 세상",
      en: "Growing Dreams Association",
    },
    shortName: {
      ko: "꿈을 키우는 세상",
      en: "Growing Dreams",
    },
    shortDesc: {
      ko: "기업과 전문가의 지식과 온기를 나누며 다음 세대의 꿈을 함께 키웁니다.",
      en: "Sharing knowledge and warmth to empower the next generation’s dreams.",
    },
    keywords: {
      ko: ["청소년 교육", "진로 멘토링", "지역사회 나눔", "참여 · 후원"],
      en: ["Youth Education", "Mentoring", "Community Care", "Give & Join"],
    },
    ctaLabel: {
      ko: "홈페이지 바로가기",
      en: "Visit Website",
    },
    v5PreviewPath: {
      ko: "/v5/dream",
      en: "/v5/en/dream",
    },
    sns: [
      { id: "instagram", label: { ko: "Instagram", en: "Instagram" }, status: { ko: "연계 예정", en: "Soon" }, href: null },
      { id: "kakao", label: { ko: "카카오톡 채널", en: "KakaoTalk" }, status: { ko: "준비 중", en: "Soon" }, href: null },
    ],
  },
];

export function getBusiness(slug: BusinessSlug): BusinessItem {
  return businesses.find((b) => b.slug === slug) ?? businesses[0];
}
