import type { Locale } from "./businesses";

/**
 * 미래연 그룹 대표 홈페이지 (v6) 다국어 콘텐츠 — 초간결 순수 그룹 게이트웨이
 * 순서: Hero → 세 사업 소개(메인) → 그룹 철학·미션·비전 → 공통 가치·경쟁력 → 주요 소식(간략) → 채널·문의
 */

export const navContent: Record<
  Locale,
  {
    brandSub: string;
    logoAlt: string;
    links: Array<{ id: string; label: string }>;
    companiesBtn: string;
    drawerTitle: string;
    drawerSub: string;
    openSite: string;
    skipToMain: string;
  }
> = {
  ko: {
    brandSub: "미래연 그룹",
    logoAlt: "미래연 그룹 로고",
    links: [
      { id: "businesses", label: "사업영역" },
      { id: "philosophy", label: "그룹 철학" },
      { id: "values", label: "공통 가치" },
      { id: "news", label: "주요 소식" },
      { id: "channels", label: "채널 · 문의" },
    ],
    companiesBtn: "계열사",
    drawerTitle: "미래연 그룹 독립 홈페이지",
    drawerSub: "각 사업의 공식 홈페이지는 새 탭에서 독립적으로 열립니다.",
    openSite: "바로가기",
    skipToMain: "본문으로 건너뛰기",
  },
  en: {
    brandSub: "Mireyun Group",
    logoAlt: "Mireyun Group Logo",
    links: [
      { id: "businesses", label: "Businesses" },
      { id: "philosophy", label: "Philosophy" },
      { id: "values", label: "Core Values" },
      { id: "news", label: "News" },
      { id: "channels", label: "Channels" },
    ],
    companiesBtn: "Companies",
    drawerTitle: "Mireyun Group Brand Sites",
    drawerSub: "Each business website opens independently in a new tab.",
    openSite: "Visit site",
    skipToMain: "Skip to main content",
  },
};

export const heroContent: Record<
  Locale,
  {
    eyebrow: string;
    lines: string[];
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollLabel: string;
  }
> = {
  ko: {
    eyebrow: "SOL2 MIREYUN GROUP",
    lines: ["태양처럼 빛나도록,", "그림자처럼 늘 곁에서."],
    sub: "기술의 권리화부터 기업의 성장, 다음 세대를 위한 나눔까지 — 세 개의 독립된 전문성이 하나의 미래연으로 연결됩니다.",
    ctaPrimary: "세 사업 살펴보기",
    ctaSecondary: "그룹 철학",
    scrollLabel: "SCROLL",
  },
  en: {
    eyebrow: "SOL2 MIREYUN GROUP",
    lines: ["So you shine like the Sun,", "always beside you like a Shadow."],
    sub: "From intellectual property to enterprise growth and social impact — three independent pillars connected as one Mireyun Group.",
    ctaPrimary: "Explore Businesses",
    ctaSecondary: "Our Philosophy",
    scrollLabel: "SCROLL",
  },
};

export const businessesSectionContent: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    lead: string;
    openSiteShort: string;
  }
> = {
  ko: {
    eyebrow: "OUR BUSINESSES",
    title: "미래연 그룹의 세 사업",
    lead: "각 사업은 독립된 브랜드와 홈페이지로 운영됩니다. 관심 있는 영역을 선택해 공식 홈페이지로 바로 이동하세요.",
    openSiteShort: "홈페이지 바로가기",
  },
  en: {
    eyebrow: "OUR BUSINESSES",
    title: "Three Pillars of Mireyun Group",
    lead: "Each business operates with its own dedicated website and specialist team. Select a pillar to visit its official site.",
    openSiteShort: "Visit Website",
  },
};

export const philosophyContent: Record<
  Locale,
  {
    eyebrow: string;
    kineticPhrases: Array<{ text: string; highlight?: boolean }>;
    subCaption: string;
    pillars: Array<{
      index: string;
      label: string;
      title: string;
      desc: string;
    }>;
  }
> = {
  ko: {
    eyebrow: "PHILOSOPHY · MISSION · VISION",
    kineticPhrases: [
      { text: "아이디어가" },
      { text: "강한 권리가 되고," },
      { text: "권리가" },
      { text: "기업의 성장으로,", highlight: true },
      { text: "그 성장이 다시" },
      { text: "다음 세대의 꿈으로", highlight: true },
      { text: "이어지도록." },
    ],
    subCaption:
      "미래연은 고객이 태양처럼 빛날 수 있도록 가장 든든한 그림자로 곁을 지키는 대한민국 대표 IP·성장 파트너 그룹입니다.",
    pillars: [
      {
        index: "01",
        label: "MISSION",
        title: "존재 목적",
        desc: "소중한 기술이 서류에 머무르지 않고, 시장에서 살아 움직이는 권리와 성장 자산이 되도록 설계합니다.",
      },
      {
        index: "02",
        label: "VISION",
        title: "지향하는 미래",
        desc: "지식재산 권리화, 기술사업화·IP 금융, 사회적 나눔을 하나의 선순환으로 연결하는 그룹으로 도약합니다.",
      },
      {
        index: "03",
        label: "ETHOS",
        title: "변치 않는 태도",
        desc: "눈에 띄는 수치보다 한 기업과 한 사람의 가능성을 끝까지 책임지는 깊은 전문성과 신뢰를 최우선으로 삼습니다.",
      },
    ],
  },
  en: {
    eyebrow: "PHILOSOPHY · MISSION · VISION",
    kineticPhrases: [
      { text: "Where ideas" },
      { text: "become resilient rights," },
      { text: "where rights" },
      { text: "unlock enterprise growth,", highlight: true },
      { text: "and growth returns" },
      { text: "as light for the next generation.", highlight: true },
    ],
    subCaption:
      "SOL2 MIREYUN stands beside innovators like a steadfast shadow so that their technology and enterprise can shine like the sun.",
    pillars: [
      {
        index: "01",
        label: "MISSION",
        title: "Our Purpose",
        desc: "Ensuring breakthroughs evolve from paperwork into defensible rights and lasting momentum for scale.",
      },
      {
        index: "02",
        label: "VISION",
        title: "Our Horizon",
        desc: "Building a premier group seamlessly linking intellectual property, commercialization, finance, and social impact.",
      },
      {
        index: "03",
        label: "ETHOS",
        title: "Our Principle",
        desc: "Choosing enduring trust and multidisciplinary craft over vanity metrics at every stage of partnership.",
      },
    ],
  },
};

export const valuesContent: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    lead: string;
    strengths: Array<{
      no: string;
      title: string;
      desc: string;
    }>;
    credentialsLabel: string;
    credentials: string[];
  }
> = {
  ko: {
    eyebrow: "CORE VALUES & COMPETITIVENESS",
    title: "세 사업이 공유하는\n미래연의 공통 경쟁력",
    lead: "독립적으로 전문성을 깊게 쌓아가면서도, 고객에게 필요한 순간 하나의 그룹으로 유기적으로 연결됩니다.",
    strengths: [
      {
        no: "01",
        title: "공학 · 법학 · 금융의 융합",
        desc: "전직 특허청 심사관과 이공계·법학·기술경영·금융 전문가가 기술의 본질부터 시장의 언어까지 함께 해석합니다.",
      },
      {
        no: "02",
        title: "권리화에서 사업화까지 원스톱",
        desc: "출원 첫 단계부터 기술평가, TIPS, 정책자금, 기술이전을 함께 내다보는 전략으로 시행착오를 줄입니다.",
      },
      {
        no: "03",
        title: "공공 · 금융이 검증한 공신력",
        desc: "정부 지정 기술거래기관과 금융기관 협력 자문 네트워크를 기반으로 신뢰할 수 있는 파트너십을 제공합니다.",
      },
      {
        no: "04",
        title: "글로벌 확장과 사회적 환원",
        desc: "해외 출원·글로벌 파트너십으로 무대를 넓히는 한편, 공익 법인을 통해 지속 가능한 나눔을 실천합니다.",
      },
    ],
    credentialsLabel: "대외 지정 공신력",
    credentials: [
      "산업통상부 지정 기술거래기관",
      "중기부 · 기술보증기금 민간기술거래기관",
      "KIAT IP사업화 컨설팅 협력업체",
      "금융기관 기술이전 자문기관",
    ],
  },
  en: {
    eyebrow: "CORE VALUES & COMPETITIVENESS",
    title: "Shared Strengths Across\nMireyun Group",
    lead: "Each business deepens its own specialty independently while connecting seamlessly whenever clients need integrated support.",
    strengths: [
      {
        no: "01",
        title: "Engineering, Law & Finance",
        desc: "Former KIPO examiner insight combined with engineering, law, and finance expertise bridges innovation and markets.",
      },
      {
        no: "02",
        title: "One-Stop Continuity",
        desc: "Every IP decision looks ahead to valuation, TIPS, policy funding, and licensing across all growth stages.",
      },
      {
        no: "03",
        title: "Designated Credibility",
        desc: "Backed by government-designated technology transfer credentials and trusted institutional partnerships.",
      },
      {
        no: "04",
        title: "Global Reach & Social Impact",
        desc: "Supporting cross-border growth while reinvesting expertise and care into the next generation.",
      },
    ],
    credentialsLabel: "Designations",
    credentials: [
      "MOTIE-Designated Tech Transfer Agency",
      "MSS & KOTEC Private Tech Transfer Agency",
      "KIAT IP Commercialization Partner",
      "Financial Institution Tech Transfer Advisor",
    ],
  },
};

export const newsSectionContent: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    lead: string;
  }
> = {
  ko: {
    eyebrow: "GROUP NEWS",
    title: "그룹 및 사업별 주요 소식",
    lead: "미래연 그룹과 세 사업의 최근 소식을 간결하게 전합니다.",
  },
  en: {
    eyebrow: "GROUP NEWS",
    title: "Latest Group Updates",
    lead: "Key announcements and highlights across Mireyun Group.",
  },
};

export const channelsContent: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    lead: string;
    generalTitle: string;
    generalDesc: string;
    openFormBtn: string;
    closeFormBtn: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    addressEn: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      sendingLabel: string;
      draftNotice: string;
      draftSuccess: string;
      sentSuccess: string;
      sentError: string;
    };
  }
> = {
  ko: {
    eyebrow: "BRAND PORTALS & INQUIRY",
    title: "사업별 공식 홈페이지 연결",
    lead: "각 사업의 상세 안내, SNS 소통 및 전문 상담은 개별 공식 홈페이지에서 운영됩니다. 그룹 일반 문의는 아래 대표 창구를 이용해 주세요.",
    generalTitle: "미래연 그룹 일반 문의",
    generalDesc: "그룹 제휴·협력 또는 대표 문의가 필요하실 때 편하게 남겨 주세요.",
    openFormBtn: "일반 문의 남기기",
    closeFormBtn: "양식 접기",
    phoneLabel: "대표 전화",
    emailLabel: "이메일",
    addressLabel: "오피스",
    addressEn: "Gangnam-gu, Seoul, Republic of Korea",
    form: {
      nameLabel: "성함",
      namePlaceholder: "홍길동",
      orgLabel: "기업 · 기관명",
      orgPlaceholder: "선택 입력",
      contactLabel: "이메일 또는 연락처",
      contactPlaceholder: "email@company.com / 010-0000-0000",
      messageLabel: "문의 내용",
      messagePlaceholder: "그룹 일반 문의 또는 제휴 내용을 간단히 남겨 주세요.",
      submitLabel: "문의 보내기",
      sendingLabel: "전송 중...",
      draftNotice: "시안 검토 화면에서는 개인정보 저장 및 메일 발송이 비활성화되어 있습니다.",
      draftSuccess: "시안 미리보기입니다. 입력하신 내용은 저장되거나 발송되지 않았습니다.",
      sentSuccess: "문의가 정상 접수되었습니다. 확인 후 회신드리겠습니다.",
      sentError: "현재 온라인 접수가 원활하지 않습니다. 대표 전화 또는 이메일로 연락 부탁드립니다.",
    },
  },
  en: {
    eyebrow: "BRAND PORTALS & INQUIRY",
    title: "Official Brand Websites",
    lead: "Detailed services, social channels, and consultations live on each independent website. Use the group desk below for general inquiries.",
    generalTitle: "Mireyun Group General Desk",
    generalDesc: "Reach out for group-level partnerships or general inquiries.",
    openFormBtn: "General Inquiry",
    closeFormBtn: "Hide Form",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Office",
    addressEn: "Gangnam-gu, Seoul, Republic of Korea",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Jane Doe",
      orgLabel: "Organization",
      orgPlaceholder: "Optional",
      contactLabel: "Email or Phone",
      contactPlaceholder: "name@company.com",
      messageLabel: "Message",
      messagePlaceholder: "Share your general inquiry or partnership note.",
      submitLabel: "Send Inquiry",
      sendingLabel: "Sending...",
      draftNotice: "Preview mode: personal data submission and email dispatch are disabled.",
      draftSuccess: "This is a preview. Your message was not saved or dispatched.",
      sentSuccess: "Your inquiry has been received. We will respond shortly.",
      sentError: "Online submission is currently unavailable. Please contact us via phone or email.",
    },
  },
};

export const footerContent: Record<
  Locale,
  {
    tagline: string;
    businessesTitle: string;
    sitemapTitle: string;
    hubLink: string;
    topLabel: string;
    previewNote: string;
  }
> = {
  ko: {
    tagline: "태양처럼 빛나도록, 그림자처럼 늘 곁에서.",
    businessesTitle: "독립 사업 홈페이지",
    sitemapTitle: "그룹 메뉴",
    hubLink: "전체 시안 비교",
    topLabel: "TOP",
    previewNote: "V6 그룹 게이트웨이 시안",
  },
  en: {
    tagline: "So you shine like the Sun, always beside you like a Shadow.",
    businessesTitle: "Independent Brand Sites",
    sitemapTitle: "Navigation",
    hubLink: "All Design Drafts",
    topLabel: "TOP",
    previewNote: "V6 Group Gateway Preview",
  },
};
