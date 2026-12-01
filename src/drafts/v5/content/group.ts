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
      { id: "vision", label: "그룹소개" },
      { id: "affiliates", label: "사업분야" },
      { id: "onestop", label: "원스톱 가치" },
      { id: "stories", label: "주요사례" },
      { id: "connect", label: "문의하기" },
    ],
    affiliatesBtn: "그룹사",
    affiliatesDrawerTitle: "미래연 그룹사 바로가기",
    affiliatesDrawerSub: "선택한 사업의 공식 홈페이지가 새 탭에서 열립니다.",
    openNewTab: "새 탭 열기",
    skipToMain: "본문으로 건너뛰기",
  },
  en: {
    brandSub: "Mireyun Group",
    links: [
      { id: "vision", label: "About" },
      { id: "affiliates", label: "Businesses" },
      { id: "onestop", label: "One-Stop" },
      { id: "stories", label: "Stories" },
      { id: "connect", label: "Contact" },
    ],
    affiliatesBtn: "Companies",
    affiliatesDrawerTitle: "Mireyun Group Companies",
    affiliatesDrawerSub: "Each company website opens in a new tab.",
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
    lines: ["기술이 권리가 되고,", "권리가 자금이 되며,", "성장이 내일이 되도록."],
    sub: "태양처럼 빛나도록, 그림자처럼 늘 곁에서 — 지식재산·기술사업화·사회적 가치를 하나로 잇는 미래연 그룹입니다.",
    ctaPrimary: "사업분야 보기",
    ctaSecondary: "상담 및 채널",
    floatingLabel: "미래연 소식",
    floatingTitle: "그룹 대표 홈페이지 및 3개 사업별 독립 채널 오픈 준비",
    floatingLink: "자세히 보기",
    scrollLabel: "아래로 스크롤",
  },
  en: {
    lines: ["Where technology becomes rights,", "rights become capital,", "and growth shapes tomorrow."],
    sub: "So you shine like the Sun, always beside you like a Shadow — Mireyun Group connects IP, enterprise growth, and social impact.",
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
    lead: "우리는 단순한 출원 건수를 앞세우지 않습니다. 기업이 현장에서 마주한 기술·자금·성장의 문제를 끝까지 함께 해결하는 것이 미래연 그룹의 존재 이유입니다.",
    pillars: [
      {
        title: "존재 목적",
        desc: "아이디어와 R&D 성과가 서류에 머무르지 않고, 기업의 생존과 도약을 이끄는 실질적 자산이 되도록 설계합니다.",
      },
      {
        title: "원스톱 연결",
        desc: "법률·공학·금융 전문가가 처음부터 한 테이블에서 설계해 출원·인증·자금 조달의 단절을 없앱니다.",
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
    lead: "We do not measure our worth by volume alone. We exist to solve the real technological, financial, and growth challenges innovative enterprises face.",
    pillars: [
      {
        title: "Our Purpose",
        desc: "Ensuring R&D breakthroughs never stay on paper, but become strategic assets that drive enterprise scale.",
      },
      {
        title: "One-Stop Integration",
        desc: "Engineers, patent attorneys, and finance specialists work together from day one to connect IP directly to capital.",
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
    lead: "각 사업은 독립된 브랜드와 전용 채널로 운영됩니다. 원하는 사업을 선택하면 새 탭에서 전용 홈페이지가 열립니다.",
    openSite: "홈페이지 바로가기",
  },
  en: {
    kicker: "Businesses",
    title: "Three Specialized Pillars, One Group",
    lead: "Each company operates with its own brand identity and dedicated channels. Select any business to open its website in a new tab.",
    openSite: "Visit Website",
  },
};

export const oneStopContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    credentialsTitle: string;
    credentialsSub: string;
    officialCredentials: Array<{
      authority: string;
      status: string;
      designation: string;
      scope: string;
    }>;
    steps: Array<{
      step: string;
      title: string;
      desc: string;
      owner: AffiliateSlug;
      ownerLabel: string;
    }>;
  }
> = {
  ko: {
    kicker: "원스톱 가치",
    title: "특허에서 멈추지 않고\n자금과 시장, 내일까지 이어집니다.",
    lead: "권리화와 사업화·금융이 분리되지 않도록, 여섯 단계의 흐름을 하나의 팀으로 연결합니다.",
    credentialsTitle: "정부 지정 및 주요 공신력",
    credentialsSub: "대한민국 주요 정부 부처·공공기관 및 금융권이 공식 지정·인정한 전문기관입니다.",
    officialCredentials: [
      {
        authority: "산업통상자원부",
        status: "정부 공식 지정",
        designation: "지정 기술거래기관",
        scope: "국가 공인 기술이전 · 기술거래 중개 및 사업화 전문기관 자격",
      },
      {
        authority: "중소벤처기업부 · 기술보증기금",
        status: "공식 지정",
        designation: "민간기술거래기관",
        scope: "중소·벤처기업 유망 기술 매칭 및 기술금융 연계 지원",
      },
      {
        authority: "한국산업기술진흥원 (KIAT)",
        status: "공식 협력 선정",
        designation: "IP사업화 컨설팅 협력업체",
        scope: "국가 R&D 성과물의 지재권 확보 및 사업화 전략 컨설팅",
      },
      {
        authority: "국내 주요 금융기관",
        status: "공식 자문 위촉",
        designation: "기술이전 자문기관",
        scope: "보유 특허 기반 IP 금융 · 투자 연계 및 기술가치 자문",
      },
    ],
    steps: [
      {
        step: "1",
        title: "기술 진단 · 전략 설계",
        desc: "시장성과 공백 기술을 특허맵 관점에서 정밀하게 진단합니다.",
        owner: "ip",
        ownerLabel: "특허법률사무소",
      },
      {
        step: "2",
        title: "지식재산 권리화",
        desc: "투자 심사와 분쟁을 버틸 수 있는 강력한 국내외 특허를 구축합니다.",
        owner: "ip",
        ownerLabel: "특허법률사무소",
      },
      {
        step: "3",
        title: "인증 · 기술가치평가",
        desc: "기업 인증과 기술평가로 대외 신뢰도와 금융 접근성을 높입니다.",
        owner: "biz",
        ownerLabel: "솔투미래연",
      },
      {
        step: "4",
        title: "IP 금융 · 정책자금 · TIPS",
        desc: "권리화된 자산을 정책자금·보증·R&D·민간 투자로 연결합니다.",
        owner: "biz",
        ownerLabel: "솔투미래연",
      },
      {
        step: "5",
        title: "기술이전 · 글로벌 사업화",
        desc: "산학연 기술거래와 사업 모델 고도화로 시장 진입을 가속합니다.",
        owner: "biz",
        ownerLabel: "솔투미래연",
      },
      {
        step: "6",
        title: "사회적 가치 환원",
        desc: "기업의 성장이 다음 세대의 교육과 꿈으로 이어지게 합니다.",
        owner: "dream",
        ownerLabel: "꿈을 키우는 세상",
      },
    ],
  },
  en: {
    kicker: "One-Stop Value",
    title: "Beyond Patent Filings.\nConnected to Capital and Markets.",
    lead: "We unite IP protection, financing, and commercialization into six continuous stages under one roof.",
    credentialsTitle: "Government Designations & Recognition",
    credentialsSub: "Officially designated and accredited by Korean ministries, public agencies, and financial institutions.",
    officialCredentials: [
      {
        authority: "Ministry of Trade, Industry & Energy (MOTIE)",
        status: "Officially Designated",
        designation: "Designated Technology Transfer Agency",
        scope: "Accredited to broker national technology transfers and commercialization",
      },
      {
        authority: "Ministry of SMEs & Startups · KOTEC",
        status: "Officially Designated",
        designation: "Private Technology Transfer Institution",
        scope: "Matching SMEs with validated R&D and technology-backed financing",
      },
      {
        authority: "Korea Institute for Advancement of Technology (KIAT)",
        status: "Selected Partner",
        designation: "IP Commercialization Consulting Partner",
        scope: "Strategic IP acquisition and commercialization advisory for R&D outputs",
      },
      {
        authority: "Major Financial Institutions",
        status: "Appointed Advisor",
        designation: "Technology Transfer Advisory Institution",
        scope: "Advisory on IP-backed financing, valuation, and technology transactions",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Technology Diagnosis",
        desc: "Mapping white spaces and competitor landscapes before R&D or filing.",
        owner: "ip",
        ownerLabel: "Patent & Law",
      },
      {
        step: "2",
        title: "IP Protection",
        desc: "Building defensible domestic and international patent portfolios.",
        owner: "ip",
        ownerLabel: "Patent & Law",
      },
      {
        step: "3",
        title: "Valuation & Certification",
        desc: "Elevating market credibility through valuation and corporate certifications.",
        owner: "biz",
        ownerLabel: "Sol2 Mireyun",
      },
      {
        step: "4",
        title: "IP Finance & TIPS",
        desc: "Unlocking IP-backed loans, grants, TIPS, and venture capital pathways.",
        owner: "biz",
        ownerLabel: "Sol2 Mireyun",
      },
      {
        step: "5",
        title: "Transfer & Scale-Up",
        desc: "Accelerating market entry via licensing and global partnerships.",
        owner: "biz",
        ownerLabel: "Sol2 Mireyun",
      },
      {
        step: "6",
        title: "Social Impact",
        desc: "Channeling enterprise growth back into education for the next generation.",
        owner: "dream",
        ownerLabel: "Growing Dreams",
      },
    ],
  },
};

export type CaseStory = {
  id: string;
  category: "all" | "ip" | "biz" | "update";
  affiliate: AffiliateSlug;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  result: Record<Locale, string>;
};

export const caseStories: CaseStory[] = [
  {
    id: "case-ip-finance",
    category: "biz",
    affiliate: "biz",
    tag: { ko: "IP · 자금 연계", en: "IP & Finance" },
    title: {
      ko: "초기 딥테크 기업의 원천특허 재설계 및 TIPS · 정책자금 연계",
      en: "Core Patent Restructuring & TIPS Financing for a Deep-Tech Startup",
    },
    summary: {
      ko: "권리 범위가 좁아 투자 심사에 어려움을 겪던 기업의 핵심 청구항을 보강하고, 사업화 자금 로드맵을 동시에 설계했습니다.",
      en: "Reinforced narrow core patent claims while structuring a parallel funding and commercialization roadmap.",
    },
    result: {
      ko: "기술성 평가 신뢰도 확보 및 정부 R&D · 정책자금 연계 기반 완성",
      en: "Elevated technical credibility and secured a structured funding pathway.",
    },
  },
  {
    id: "case-patent-map",
    category: "ip",
    affiliate: "ip",
    tag: { ko: "특허맵 · 기술전략", en: "Patent Strategy" },
    title: {
      ko: "제조 · 전자 분야 선행기술 정밀 분석 및 회피·공백 특허 구축",
      en: "Prior-Art Landscape & White-Space Portfolio for Electronics Manufacturing",
    },
    summary: {
      ko: "글로벌 선도 기업의 특허 장벽을 정밀 분석해 침해 회피 설계 방향을 제시하고 핵심 공백 영역의 권리를 선점했습니다.",
      en: "Analyzed global patent thickets to guide design-around engineering and capture key white-space filings.",
    },
    result: {
      ko: "해외 수출 분쟁 리스크 사전 차단 및 독자 기술 권리망 확보",
      en: "Mitigated export litigation risks while securing proprietary protection.",
    },
  },
  {
    id: "case-tech-transfer",
    category: "biz",
    affiliate: "biz",
    tag: { ko: "산학연 기술이전", en: "Tech Transfer" },
    title: {
      ko: "대학·연구기관 유망 기술 발굴 및 중소기업 맞춤형 기술이전",
      en: "University Technology Scouting & Licensing for Growth SMEs",
    },
    summary: {
      ko: "정부 지정 기술거래기관 네트워크를 통해 수요기업에 꼭 맞는 외부 원천기술을 매칭하고 후속 사업화를 밀착 지원했습니다.",
      en: "Matched validated university IP to industry demand and guided licensing through commercial launch.",
    },
    result: {
      ko: "R&D 기간 단축 및 신규 제품군 조기 시장 진입 발판 마련",
      en: "Shortened R&D timelines and accelerated new product launch.",
    },
  },
  {
    id: "update-group-gateway",
    category: "update",
    affiliate: "dream",
    tag: { ko: "그룹 소식", en: "Group News" },
    title: {
      ko: "미래연 그룹 통합 홈페이지 및 글로벌 소통 채널 확대",
      en: "Launching Mireyun Group Gateway & Global Communication Channels",
    },
    summary: {
      ko: "세 법인의 독립 홈페이지 구조와 Instagram · 카카오톡 · WhatsApp · LINE 연계 체계를 구축해 국내외 고객 접점을 넓힙니다.",
      en: "Connecting three independent brand websites with Instagram, KakaoTalk, WhatsApp, and LINE.",
    },
    result: {
      ko: "지속 업데이트 가능한 그룹 허브 및 멀티 채널 상담 체계 마련",
      en: "Established an evergreen digital hub ready for continuous updates.",
    },
  },
];

export const storiesSectionContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    filters: Array<{ key: "all" | "ip" | "biz" | "update"; label: string }>;
    archiveBtn: string;
    archiveTitle: string;
    archiveSub: string;
    close: string;
  }
> = {
  ko: {
    kicker: "주요 사례 및 소식",
    title: "현장에서 증명된 해법",
    lead: "단순 건수 대신 기업의 문제를 권리와 자금으로 해결한 대표 사례와 최신 그룹 소식을 전합니다.",
    filters: [
      { key: "all", label: "전체" },
      { key: "ip", label: "특허 · IP" },
      { key: "biz", label: "사업화 · 금융" },
      { key: "update", label: "그룹 소식" },
    ],
    archiveBtn: "전체 수행실적 아카이브 보기",
    archiveTitle: "분야별 수행실적 아카이브",
    archiveSub: "전자 · 기계 · 화학 · 소프트웨어 등 다양한 산업 분야에서 축적된 컨설팅 및 특허맵 이력입니다.",
    close: "닫기",
  },
  en: {
    kicker: "Cases & Updates",
    title: "Solutions Proven in Practice",
    lead: "Highlighting how Mireyun resolves technical and financial hurdles into lasting outcomes.",
    filters: [
      { key: "all", label: "All" },
      { key: "ip", label: "IP Strategy" },
      { key: "biz", label: "Commercialization" },
      { key: "update", label: "Group News" },
    ],
    archiveBtn: "View Full Track Record",
    archiveTitle: "Consulting Track Record Archive",
    archiveSub: "Accumulated consulting and patent-map track record across electronics, mechanics, chemistry, and software.",
    close: "Close",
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
    teamTitle: "10년 이상 경력의 융합 전문가 그룹",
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
    teamTitle: "Multidisciplinary Experts with 10+ Years Experience",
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
    lead: "공식 소셜·메신저 채널과 온라인 상담을 하나로 연결했습니다. 문의하실 사업 영역을 선택해 남겨 주시면 담당 전문가가 회신합니다.",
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
    draftSuccess: "시안 미리보기 확인 완료 — 정식 오픈 시 선택하신 담당 부서로 즉시 연결됩니다.",
    sendingLabel: "전송 중...",
    sentSuccess: "상담 요청이 정상 접수되었습니다. 확인 후 빠르게 회신드리겠습니다.",
    sentError: "현재 온라인 접수가 원활하지 않습니다. 대표 전화 또는 이메일로 연락 부탁드립니다.",
  },
  en: {
    kicker: "Contact",
    title: "Connect with Mireyun\non Your Preferred Channel.",
    lead: "Official social channels and online consultation in one place. Select an entity and our specialist will get back to you.",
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
    draftSuccess: "Preview confirmed — upon launch, inquiries route directly to the selected team.",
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
