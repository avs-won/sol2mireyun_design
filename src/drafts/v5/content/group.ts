import type { Locale, AffiliateSlug } from "./affiliates";

/**
 * 미래연 그룹 대표 홈페이지 (v5) 다국어 콘텐츠.
 * 개발용·장식용 대문자 라벨을 배제하고 현대적 기업 그룹 톤으로 정제했습니다.
 */

export const navConfig: Record<
  Locale,
  {
    brandSub: string;
    links: Array<{ id: string; label: string }>;
    affiliatesBtn: string;
    affiliatesDrawerTitle: string;
    affiliatesDrawerSub: string;
    openNewTab: string;
    skipToMain: string;
  }
> = {
  ko: {
    brandSub: "미래연 그룹",
    links: [
      { id: "affiliates", label: "사업분야" },
      { id: "vision", label: "그룹소개" },
      { id: "onestop", label: "원스톱 가치" },
      { id: "stories", label: "수행 이력" },
      { id: "insights", label: "인사이트" },
      { id: "connect", label: "문의하기" },
    ],
    affiliatesBtn: "그룹사",
    affiliatesDrawerTitle: "미래연 그룹사 바로가기",
    affiliatesDrawerSub: "선택한 사업 소개가 새 탭에서 열립니다.",
    openNewTab: "새 탭 열기",
    skipToMain: "본문으로 건너뛰기",
  },
  en: {
    brandSub: "Mireyun Group",
    links: [
      { id: "affiliates", label: "Businesses" },
      { id: "vision", label: "About" },
      { id: "onestop", label: "One-Stop" },
      { id: "stories", label: "Selected Work" },
      { id: "insights", label: "Insights" },
      { id: "connect", label: "Contact" },
    ],
    affiliatesBtn: "Companies",
    affiliatesDrawerTitle: "Mireyun Group Companies",
    affiliatesDrawerSub: "Each business overview opens in a new tab.",
    openNewTab: "Open site",
    skipToMain: "Skip to main content",
  },
};

export const heroContent: Record<
  Locale,
  {
    lines: string[];
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    floatingLabel: string;
    floatingTitle: string;
    floatingLink: string;
    scrollLabel: string;
  }
> = {
  ko: {
    lines: ["기술이 권리가 되고,", "권리가 성장으로 이어지도록."],
    sub: "특허 전략부터 기술사업화와 IP 금융까지, 기업의 가능성을 함께 키우는 미래연 그룹입니다.",
    ctaPrimary: "사업분야 보기",
    ctaSecondary: "상담 및 채널",
    floatingLabel: "미래연 소식",
    floatingTitle: "그룹 대표 홈페이지 및 3개 사업별 독립 채널 오픈 준비",
    floatingLink: "자세히 보기",
    scrollLabel: "아래로 스크롤",
  },
  en: {
    lines: ["From technology to IP,", "from IP to growth."],
    sub: "From IP strategy to commercialization and IP finance, Mireyun Group supports businesses as they grow.",
    ctaPrimary: "Explore Businesses",
    ctaSecondary: "Connect with Us",
    floatingLabel: "Group Update",
    floatingTitle: "Launching Mireyun Group Gateway & three independent brand sites",
    floatingLink: "Read more",
    scrollLabel: "Scroll down",
  },
};

export const visionContent: Record<
  Locale,
  {
    kicker: string;
    statementLines: string[];
    lead: string;
    pillars: Array<{
      title: string;
      desc: string;
    }>;
  }
> = {
  ko: {
    kicker: "그룹 철학",
    statementLines: ["태양처럼 빛나도록,", "그림자처럼 늘 곁에서."],
    lead: "기업과 연구자의 기술이 권리가 되고 성장의 기회로 이어지도록, 미래연은 필요한 전문성을 연결하며 곁에서 함께합니다.",
    pillars: [
      {
        title: "존재 목적",
        desc: "아이디어와 R&D 성과가 서류에 머무르지 않고, 기업의 생존과 도약을 이끄는 실질적 자산이 되도록 설계합니다.",
      },
      {
        title: "원스톱 연결",
        desc: "지식재산부터 기술사업화와 금융까지, 기업의 상황에 필요한 전문성을 연결합니다.",
      },
      {
        title: "사회적 동행",
        desc: "기업과 기술의 성장이 다음 세대의 교육과 꿈으로 이어지는 따뜻한 선순환을 만듭니다.",
      },
    ],
  },
  en: {
    kicker: "Philosophy",
    statementLines: ["So you shine like the Sun,", "always beside you like a Shadow."],
    lead: "We bring expertise together to help businesses and researchers protect their technology and turn it into opportunities for growth.",
    pillars: [
      {
        title: "Our Purpose",
        desc: "Ensuring R&D breakthroughs never stay on paper, but become strategic assets that drive enterprise scale.",
      },
      {
        title: "One-Stop Integration",
        desc: "Connecting expertise in intellectual property, commercialization, and finance around each business’s needs.",
      },
      {
        title: "Shared Impact",
        desc: "Extending the momentum of business growth into education and opportunity for the next generation.",
      },
    ],
  },
};

export const affiliatesSectionContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    openSite: string;
  }
> = {
  ko: {
    kicker: "사업분야",
    title: "세 개의 전문성, 하나의 미래연",
    lead: "기술을 보호하는 전문성, 기업의 성장을 돕는 전략, 다음 세대를 위한 나눔. 미래연의 세 사업을 소개합니다.",
    openSite: "사업 소개 보기 (새 탭)",
  },
  en: {
    kicker: "Businesses",
    title: "Three Specialized Pillars, One Group",
    lead: "Protecting ideas, supporting business growth, and sharing opportunity with the next generation. Explore the three parts of Mireyun Group.",
    openSite: "Explore (opens in a new tab)",
  },
};

export const oneStopContent: Record<Locale, {
  kicker: string;
  title: string;
  lead: string;
  steps: Array<{ title: string; desc: string; owner: AffiliateSlug; ownerLabel: string }>;
}> = {
  ko: {
    kicker: "원스톱 가치",
    title: "기술의 가능성을\n기업의 성장으로 연결합니다.",
    lead: "기업마다 필요한 지원은 다릅니다. 미래연은 기술과 사업의 상황에 맞춰 권리화부터 사업화까지 필요한 전문성을 연결합니다.",
    steps: [
      { title: "기술과 시장 살펴보기", desc: "보유 기술과 특허 환경을 살펴보고 사업에 필요한 방향을 함께 정합니다.", owner: "ip", ownerLabel: "특허법률사무소 미래연" },
      { title: "지식재산 권리화", desc: "핵심 기술을 보호할 수 있도록 국내외 출원과 지식재산 전략을 지원합니다.", owner: "ip", ownerLabel: "특허법률사무소 미래연" },
      { title: "가치와 자금 전략", desc: "기술과 기업의 성장 단계에 맞춰 기술가치평가와 IP 금융·자금 전략을 검토합니다.", owner: "biz", ownerLabel: "솔투미래연" },
      { title: "기술이전과 사업화", desc: "기술이전과 사업화 전략을 통해 기술이 시장에서 활용될 기회를 찾습니다.", owner: "biz", ownerLabel: "솔투미래연" },
    ],
  },
  en: {
    kicker: "Connected Expertise",
    title: "Connecting technology\nto business growth.",
    lead: "Every business has different needs. We bring together the right expertise, from IP protection to commercialization, for each situation.",
    steps: [
      { title: "Understand the opportunity", desc: "Explore the technology, IP landscape, and business priorities together.", owner: "ip", ownerLabel: "Mireyun Patent & Law" },
      { title: "Protect intellectual property", desc: "Support domestic and international filings and IP strategy for core technologies.", owner: "ip", ownerLabel: "Mireyun Patent & Law" },
      { title: "Explore value and finance", desc: "Consider technology valuation and IP finance strategies suited to the business.", owner: "biz", ownerLabel: "Sol2 Mireyun" },
      { title: "Transfer and commercialize", desc: "Find opportunities to bring technology to market through transfer and commercialization.", owner: "biz", ownerLabel: "Sol2 Mireyun" },
    ],
  },
};

export const leadershipContent: Record<
  Locale,
  {
    kicker: string;
    quote: string;
    name: string;
    role: string;
    highlights: string[];
    teamTitle: string;
    teamDesc: string;
  }
> = {
  ko: {
    kicker: "리더십",
    quote: "공학의 언어로 발명을 이해하고, 법의 언어로 권리를 세우며, 시장의 언어로 기업의 내일을 함께 설계합니다.",
    name: "조경화",
    role: "미래연 그룹 총괄 · 대표 변리사",
    highlights: [
      "연세대학교 공학박사 · 법학석사",
      "前 특허청 심사관 · 중소기업전략자문 사무관",
      "前 대우전자 전략연구소 책임연구원",
      "변리사 · 기술거래사 · 기업평가사",
    ],
    teamTitle: "다양한 전문성을 연결합니다",
    teamDesc: "이공계·법학·경영·기술경영(MOT) 전문가와 산·학·연 네트워크가 창업 초기부터 해외 진출까지 한 팀으로 동행합니다.",
  },
  en: {
    kicker: "Leadership",
    quote: "We understand inventions in the language of engineering, fortify rights in the language of law, and build enterprise futures in the language of markets.",
    name: "Kyung-Hwa Cho",
    role: "Managing Patent Attorney · Founder",
    highlights: [
      "Ph.D. in Engineering & LL.M., Yonsei University",
      "Former Patent Examiner & SME Advisor, KIPO",
      "Former Principal Researcher, Daewoo Electronics",
      "Patent Attorney · Tech Transfer & Valuation Specialist",
    ],
    teamTitle: "Connecting Multidisciplinary Expertise",
    teamDesc: "Specialists across engineering, law, finance, and MOT working seamlessly from early IP architecture to global expansion.",
  },
};

export type SocialChannel = {
  id: "instagram" | "kakao" | "whatsapp" | "line";
  name: string;
  subtitle: Record<Locale, string>;
  status: Record<Locale, string>;
  href: string | null;
  accent: string;
};

export const socialChannels: SocialChannel[] = [
  {
    id: "instagram",
    name: "Instagram",
    subtitle: { ko: "그룹 소식 · 브랜드 채널", en: "Group News & Brand Feed" },
    status: { ko: "오픈 연계 예정", en: "Linking at Launch" },
    href: null,
    accent: "#c13584",
  },
  {
    id: "kakao",
    name: "카카오톡 채널",
    subtitle: { ko: "국내 빠른 1:1 상담", en: "Fast Korea Consultation" },
    status: { ko: "연결 준비 중", en: "Preparing" },
    href: null,
    accent: "#b59a00",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    subtitle: { ko: "글로벌 파트너 · 해외 상담", en: "Global Partner Desk" },
    status: { ko: "연결 준비 중", en: "Preparing" },
    href: null,
    accent: "#1f8a4c",
  },
  {
    id: "line",
    name: "LINE",
    subtitle: { ko: "아시아권 고객 메신저 상담", en: "APAC Client Messenger" },
    status: { ko: "연결 준비 중", en: "Preparing" },
    href: null,
    accent: "#06a74a",
  },
];

export const connectContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    channelsTitle: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    formTitle: string;
    entityLabel: string;
    entities: Array<{ value: string; label: string }>;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    draftNotice: string;
    draftSuccess: string;
    sendingLabel: string;
    sentSuccess: string;
    sentError: string;
  }
> = {
  ko: {
    kicker: "문의하기",
    title: "가장 편한 채널로\n미래연과 연결하세요.",
    lead: "전화 또는 이메일로 문의하실 수 있습니다. 소셜·메신저 채널은 연결을 준비하고 있습니다.",
    channelsTitle: "공식 채널",
    phoneLabel: "대표 전화",
    emailLabel: "이메일",
    addressLabel: "위치",
    formTitle: "온라인 상담",
    entityLabel: "문의 분야",
    entities: [
      { value: "미래연 그룹 일반 문의", label: "미래연 그룹 (통합 문의)" },
      { value: "국제특허법률사무소 미래연", label: "국제특허법률사무소 미래연 (특허 · IP)" },
      { value: "㈜솔투미래연", label: "㈜솔투미래연 (기술사업화 · IP 금융)" },
      { value: "사단법인 꿈을 키우는 세상", label: "사단법인 꿈을 키우는 세상 (사회공헌 · 협력)" },
    ],
    nameLabel: "성함",
    namePlaceholder: "홍길동",
    companyLabel: "기업 · 기관명",
    companyPlaceholder: "선택 입력",
    contactLabel: "연락처 또는 이메일",
    contactPlaceholder: "010-0000-0000 / email@company.com",
    messageLabel: "문의 내용",
    messagePlaceholder: "보유 기술, 특허·자금 지원, 또는 협력 내용을 편하게 남겨 주세요.",
    submitLabel: "상담 요청 보내기",
    draftNotice: "시안 검토 화면에서는 실제 개인정보 저장 및 메일 발송이 비활성화되어 있습니다.",
    draftSuccess: "시안 미리보기입니다. 문의 내용은 저장되거나 전송되지 않았습니다.",
    sendingLabel: "전송 중...",
    sentSuccess: "상담 요청이 정상 접수되었습니다. 확인 후 빠르게 회신드리겠습니다.",
    sentError: "현재 온라인 접수가 원활하지 않습니다. 대표 전화 또는 이메일로 연락 부탁드립니다.",
  },
  en: {
    kicker: "Contact",
    title: "Connect with Mireyun\non Your Preferred Channel.",
    lead: "Contact us by phone or email. Social and messaging channels are being prepared.",
    channelsTitle: "Official Channels",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Location",
    formTitle: "Online Inquiry",
    entityLabel: "Department",
    entities: [
      { value: "Mireyun Group General", label: "Mireyun Group (General)" },
      { value: "Mireyun Patent & Law Firm", label: "Mireyun Patent & Law Firm (IP)" },
      { value: "Sol2 Mireyun Co., Ltd.", label: "Sol2 Mireyun Co., Ltd. (Commercialization & Finance)" },
      { value: "Growing Dreams Association", label: "Growing Dreams Association (Social Impact)" },
    ],
    nameLabel: "Name",
    namePlaceholder: "Jane Doe",
    companyLabel: "Company / Organization",
    companyPlaceholder: "Optional",
    contactLabel: "Email or Phone",
    contactPlaceholder: "name@company.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your technology, IP goals, funding needs, or partnership inquiry.",
    submitLabel: "Send Inquiry",
    draftNotice: "Preview mode: personal data submission and email dispatch are disabled.",
    draftSuccess: "This is a preview. Your inquiry was not saved or sent.",
    sendingLabel: "Sending...",
    sentSuccess: "Your inquiry has been received. We will follow up shortly.",
    sentError: "Online submission is currently unavailable. Please contact us via email or phone.",
  },
};

export const footerContent: Record<
  Locale,
  {
    tagline: string;
    companiesTitle: string;
    hubLink: string;
    privacyNote: string;
  }
> = {
  ko: {
    tagline: "태양처럼 빛나도록, 그림자처럼 늘 곁에서.",
    companiesTitle: "그룹 계열사",
    hubLink: "전체 시안 보기",
    privacyNote: "검토용 시안 페이지",
  },
  en: {
    tagline: "So you shine like the Sun, always beside you like a Shadow.",
    companiesTitle: "Group Companies",
    hubLink: "All Drafts",
    privacyNote: "Design preview",
  },
};
