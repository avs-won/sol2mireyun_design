export type Locale = "ko" | "en";
export type BusinessSlug = "ip" | "biz" | "dream";
export type BusinessCategory = "business" | "foundation";

export type BusinessItem = {
  slug: BusinessSlug;
  category: BusinessCategory;
  subdomain: string;
  referenceNote: Record<Locale, string>;
  theme: {
    /** 글로벌 지주사 × 클라이언트 요구 3대 브랜드 딥톤 (화이트 위 AA 대비 확보) */
    accent: string;
    /** 다크 배경(Hero·Philosophy) 위 선명한 보조 포인트 */
    bright: string;
    /** 스텁·인용 영역 극미세 서피스 */
    soft: string;
    image: string;
    imageAlt: Record<Locale, string>;
  };
  /** 법인격 명시 (Exor · Investor AB 방식 — 지주사 아래 독립 법인 실체 3초 인지) */
  entityType: Record<Locale, string>;
  roleTag: Record<Locale, string>;
  pillarLabel: Record<Locale, string>;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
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
 * 미래연 그룹 3개 독립 법인 데이터 (v7 — Sovereign Corporate Group)
 * - 파스텔 기능 카드 대신 '법인격(특허법률사무소 · 주식회사 · 사단법인)'과
 *   정제된 시그니처 딥톤(Deep Forest Emerald · Prussian Blue · Deep Wine Burgundy)으로
 *   그룹 산하 3개 독립 법인의 실체를 3초 안에 구분하도록 설계했습니다.
 */
export const businesses: BusinessItem[] = [
  {
    slug: "ip",
    category: "business",
    subdomain: "ip.mireyun.com",
    referenceNote: {
      ko: "독립 홈페이지 방향 · BLT · 리앤목특허법인 결 (변리사 소개 · 세부 업무 · 수행실적 · 특허 상담)",
      en: "Independent Brand Site · Attorneys, Practice Areas, Track Record & Patent Consultation",
    },
    theme: {
      accent: "#12543f",
      bright: "#56c29b",
      soft: "#f2f6f4",
      image: "/v7/biz-ip.jpg",
      imageAlt: {
        ko: "딥그린 톤의 현대적 지식 아카이브 도서관 건축 공간과 걸어가는 연구자",
        en: "Deep-green modern architectural library and knowledge archive with a researcher walking",
      },
    },
    entityType: {
      ko: "특허법률사무소",
      en: "Patent & Law Firm",
    },
    roleTag: {
      ko: "특허·상표·디자인",
      en: "Patents & trademarks",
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
      ko: "국내외 특허·상표·디자인 출원, 심사 대응, 분쟁 대응",
      en: "Patent, trademark and design filing, examination and disputes",
    },
    keywords: {
      ko: ["특허 · 상표 · 디자인", "해외 출원", "분쟁 대응"],
      en: ["Patents & Trademarks", "Global Filing", "IP Disputes"],
    },
    ctaLabel: {
      ko: "공식 홈페이지 바로가기",
      en: "Visit Official Website",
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
    category: "business",
    subdomain: "biz.mireyun.com",
    referenceNote: {
      ko: "독립 홈페이지 방향 · 미쓰이물산 · yet2 결 (기술사업화 · 기술거래 · IP 금융 · 사업화 로드맵 · 기업 상담)",
      en: "Independent Brand Site · Commercialization, Tech Transfer, IP Finance & Corporate Advisory",
    },
    theme: {
      accent: "#0d4a7a",
      bright: "#6eb2e6",
      soft: "#f1f5f9",
      image: "/v7/biz-biz.jpg",
      imageAlt: {
        ko: "푸른 빛과 황금빛 햇살이 반사되는 현대적 유리 건축 파사드",
        en: "Contemporary glass facade reflecting deep blue sky and golden sunlight",
      },
    },
    entityType: {
      ko: "주식회사",
      en: "Company",
    },
    roleTag: {
      ko: "기술거래·IP 금융",
      en: "Tech transfer & IP finance",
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
      ko: "기술이전 중개, 정책자금·IP 담보대출·투자유치 지원, 기업인증",
      en: "Technology transfer, policy and IP-backed funding, company certification",
    },
    keywords: {
      ko: ["기술사업화", "산학연 기술거래", "IP 금융 · TIPS"],
      en: ["Commercialization", "Tech Transfer", "IP Finance & TIPS"],
    },
    ctaLabel: {
      ko: "공식 홈페이지 바로가기",
      en: "Visit Official Website",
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
    category: "foundation",
    subdomain: "dream.mireyun.com",
    referenceNote: {
      ko: "독립 홈페이지 방향 · Virgin Unite · 아산나눔재단 결 (기관 소개 · 활동 및 프로그램 · 참여와 후원 안내)",
      en: "Independent Brand Site · Foundation Story, Programs, Mentoring & Support",
    },
    theme: {
      accent: "#862642",
      bright: "#e58ca4",
      soft: "#f8f2f4",
      image: "/v7/biz-dream.jpg",
      imageAlt: {
        ko: "따뜻한 황금빛 아침 햇살과 빛내림이 비추는 열린 숲길",
        en: "Golden sunrise rays streaming across an open forest pathway",
      },
    },
    entityType: {
      ko: "사단법인",
      en: "Nonprofit association",
    },
    roleTag: {
      ko: "문화예술교육·나눔",
      en: "Arts education & giving",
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
      ko: "청소년과 지역 이웃을 위한 연극·음악 교육, 공연, 진로체험",
      en: "Theatre and music classes, performances and career days for young people and neighbours",
    },
    keywords: {
      ko: ["청소년 교육", "진로 멘토링", "지역사회 나눔"],
      en: ["Youth Education", "Mentoring", "Community Care"],
    },
    ctaLabel: {
      ko: "공식 홈페이지 바로가기",
      en: "Visit Official Website",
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

/**
 * 메인 "계열사" 섹션용 — 하는 일 한 줄과 주요 업무 링크
 * - services: 계열사 사이트의 섹션으로 바로 간다. 이름은 계열사 사이트의 메뉴 이름과 같게 쓴다.
 *   계열사 메뉴(`ip/content/firm.ts` · `biz/content/company.ts` · `dream/content/org.ts`)의 hash를 바꾸면 여기도 고친다.
 */
export type EntityHighlight = {
  headline: Record<Locale, string>;
  /** path: 계열사 사이트의 하위 페이지 (예: "/practice") */
  services: Record<Locale, Array<{ label: string; anchor: string; path: string }>>;
};

export const entityHighlights: Record<BusinessSlug, EntityHighlight> = {
  ip: {
    headline: {
      ko: "국내외 특허·상표·디자인을 출원하고 심사와 분쟁에 대응합니다.",
      en: "We file patents, trademarks and designs, and handle examination and disputes.",
    },
    services: {
      ko: [
        { label: "특허·실용신안", anchor: "patents", path: "/practice" },
        { label: "상표·디자인", anchor: "trademarks", path: "/practice" },
        { label: "해외출원", anchor: "overseas", path: "/practice" },
        { label: "심판·분쟁", anchor: "disputes", path: "/practice" },
        { label: "선행기술조사·특허맵", anchor: "research", path: "/practice" },
      ],
      en: [
        { label: "Patents", anchor: "patents", path: "/practice" },
        { label: "Trademarks & designs", anchor: "trademarks", path: "/practice" },
        { label: "International filing", anchor: "overseas", path: "/practice" },
        { label: "Trials & disputes", anchor: "disputes", path: "/practice" },
        { label: "Prior art & patent maps", anchor: "research", path: "/practice" },
      ],
    },
  },
  biz: {
    headline: {
      ko: "기술이전을 중개하고 정책자금·IP 담보대출·투자유치를 지원합니다.",
      en: "We broker technology transfer and support policy loans, IP-backed loans and investment.",
    },
    services: {
      ko: [
        { label: "IP담보·가치평가", anchor: "ip-loan", path: "/finance" },
        { label: "투자유치", anchor: "invest", path: "/finance" },
        { label: "기술이전 중개", anchor: "brokerage", path: "/technology" },
        { label: "기업인증 취득", anchor: "certification", path: "/growth" },
        { label: "연구소기업 설립", anchor: "research-company", path: "/growth" },
      ],
      en: [
        { label: "IP-backed loans", anchor: "ip-loan", path: "/finance" },
        { label: "Investment", anchor: "invest", path: "/finance" },
        { label: "Technology brokerage", anchor: "brokerage", path: "/technology" },
        { label: "Certification", anchor: "certification", path: "/growth" },
        { label: "Research institute companies", anchor: "research-company", path: "/growth" },
      ],
    },
  },
  dream: {
    headline: {
      ko: "청소년과 지역 이웃을 위한 연극·음악 교육과 공연을 엽니다.",
      en: "We run theatre and music classes and performances for young people and neighbours.",
    },
    services: {
      ko: [
        { label: "대상별 사업", anchor: "targets", path: "/programs" },
        { label: "공연·연극 사업", anchor: "signature", path: "/programs" },
        { label: "문화예술교육", anchor: "community", path: "/programs" },
        { label: "후원 안내", anchor: "donate", path: "/support" },
      ],
      en: [
        { label: "Programmes by audience", anchor: "targets", path: "/programs" },
        { label: "Theatre & performance", anchor: "signature", path: "/programs" },
        { label: "Arts education", anchor: "community", path: "/programs" },
        { label: "Giving", anchor: "donate", path: "/support" },
      ],
    },
  },
};
