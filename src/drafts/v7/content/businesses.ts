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
      ko: "지식재산 권리화",
      en: "IP Protection",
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
      ko: "기업과 연구자의 기술과 아이디어를 국내외 지식재산권으로 보호합니다.",
      en: "Protecting technologies and ideas as IP rights at home and abroad.",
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
      ko: "주식회사 · 사업법인",
      en: "Corporate Venture",
    },
    roleTag: {
      ko: "기술사업화 · IP 금융",
      en: "Tech & IP Finance",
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
      ko: "보유 기술과 지식재산을 기술이전, 사업화, 성장 자금으로 연결합니다.",
      en: "Connecting technology and IP to licensing, commercialization, and funding.",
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
      ko: "사단법인 · 공익법인",
      en: "Public Foundation",
    },
    roleTag: {
      ko: "사회공헌 · 나눔",
      en: "Social Impact",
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
      ko: "다음 세대가 꿈을 키울 수 있도록 지식과 온기를 나눕니다.",
      en: "Sharing knowledge and warmth so the next generation can grow their dreams.",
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
 * 메인 "세 법인" 섹션 고도화용 (2026-12-12)
 * - 기존 Philosophy 섹션의 선순환 다이어그램(GROUP ECOSYSTEM)이 이 섹션과 중복되어 제거하면서,
 *   그 문구(기술을 권리로 → 권리를 자금과 사업으로 → 성장을 다시 사회로)를 이쪽으로 옮김
 * - services: 산하 사이트의 섹션 앵커로 바로 가는 주요 업무 링크 (2026-12-15: /v7/ip는 독립 사이트 → /v7/ip/practice#…)
 */
export type EntityHighlight = {
  cycleTitle: Record<Locale, string>;
  headline: Record<Locale, string>;
  body: Record<Locale, string>;
  /** path: 독립 사이트의 하위 페이지 (예: "/practice") — 없으면 사이트 홈의 앵커 */
  services: Record<Locale, Array<{ label: string; anchor?: string; path?: string }>>;
};

export const entityHighlights: Record<BusinessSlug, EntityHighlight> = {
  ip: {
    cycleTitle: { ko: "기술을 권리로", en: "Ideas into Rights" },
    headline: {
      ko: "단단한 권리화가 모든 성장의 출발점입니다.",
      en: "Precision IP protection is where durable growth begins.",
    },
    body: {
      ko: "연구 성과와 아이디어가 시장에서 보호받고 협상력을 갖출 수 있도록, 선행기술조사부터 등록 이후 관리까지 국내외 권리화 전략을 설계합니다.",
      en: "From prior art search to post-grant management, we design domestic and international IP strategies that keep innovations protected and defensible.",
    },
    services: {
      ko: [
        { label: "선행기술조사", anchor: "research", path: "/practice" },
        { label: "출원 · 명세서", anchor: "filing", path: "/practice" },
        { label: "기술 등급별 특허 관리", anchor: "grades", path: "/practice" },
        { label: "대학 · 연구기관 전담 서비스", anchor: "university", path: "/practice" },
      ],
      en: [
        { label: "Prior art search", anchor: "research", path: "/practice" },
        { label: "Filing & specification", anchor: "filing", path: "/practice" },
        { label: "Grade-based portfolio management", anchor: "grades", path: "/practice" },
        { label: "Universities & institutes", anchor: "university", path: "/practice" },
      ],
    },
  },
  biz: {
    cycleTitle: { ko: "권리를 자금과 사업으로", en: "Rights into Growth" },
    headline: {
      ko: "서류에 머무는 특허를 살아 움직이는 자산으로 바꿉니다.",
      en: "Turning filed patents into active capital and market reach.",
    },
    body: {
      ko: "보유 지식재산을 기술이전, 정부·금융 자금, 연구소기업 설립과 수요 기업 발굴로 연결해 실제 성장 동력으로 만듭니다.",
      en: "We connect IP assets to technology transfer, public and financial capital, research institute companies, and buyer discovery.",
    },
    services: {
      ko: [
        { label: "IP 금융 · 자금 5종", anchor: "funding", path: "/finance" },
        { label: "기술이전 자금 로드맵", anchor: "transfer", path: "/finance" },
        { label: "연구소기업 설립", anchor: "research-company", path: "/growth" },
        { label: "기술마케팅 · 수요 기업 발굴", anchor: "marketing", path: "/technology" },
      ],
      en: [
        { label: "IP finance: five funding types", anchor: "funding", path: "/finance" },
        { label: "Tech transfer funding roadmap", anchor: "transfer", path: "/finance" },
        { label: "Research institute companies", anchor: "research-company", path: "/growth" },
        { label: "Technology marketing", anchor: "marketing", path: "/technology" },
      ],
    },
  },
  dream: {
    cycleTitle: { ko: "성장을 다시 사회로", en: "Growth into Impact" },
    headline: {
      ko: "전문가가 쌓은 지식과 온기를 다음 세대와 나눕니다.",
      en: "Sharing knowledge and warmth with the next generation.",
    },
    body: {
      ko: "연극 · 음악 문화예술교육과 진로체험, 지역사회 나눔을 통해 그룹이 만든 가치가 더 넓은 사회로 돌아가도록 함께 걷습니다.",
      en: "Through theatre and music education, career experience and community care, we return the value our group creates to society.",
    },
    // 2026-12-14: 꿈키세 독립 사이트(/v7/dream) 신설 — 홈의 섹션 앵커로 연결
    services: {
      ko: [
        { label: "청소년 · 취약계층 · 학부모 프로그램", anchor: "targets" },
        { label: "연극교실 · 창작 뮤지컬", anchor: "signature" },
        { label: "후원 · 참여 · 기업 협력", anchor: "join" },
      ],
      en: [
        { label: "Programmes for youth, communities & parents", anchor: "targets" },
        { label: "Drama class & original musical", anchor: "signature" },
        { label: "Give, take part or partner", anchor: "join" },
      ],
    },
  },
};
