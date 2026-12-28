import type { BusinessSlug, Locale } from "./businesses";

/**
 * 미래연 그룹 대표 홈페이지 (v7) 다국어 콘텐츠
 *
 * 문구 원칙 (2026-12-21)
 * - 메뉴와 제목은 '무엇이 있는 자리인지'가 드러나는 이름으로 쓴다(구호 · 영문 소제목 · 끝 마침표 장식 금지).
 * - 본문은 계열사가 실제로 하는 일과 확인된 사실만 쓴다. 소식은 날짜가 확인된 것만 날짜를 적는다.
 */
export const navContent: Record<
  Locale,
  {
    logoAlt: string;
    links: Array<{ id: string; label: string }>;
    companiesBtn: string;
    drawerTitle: string;
    drawerSub: string;
    drawerTabs: {
      all: string;
      business: string;
      foundation: string;
    };
    openSite: string;
    newTabHint: string;
    skipToMain: string;
  }
> = {
  ko: {
    logoAlt: "미래연 그룹 로고",
    links: [
      { id: "businesses", label: "계열사" },
      { id: "philosophy", label: "그룹 소개" },
      { id: "process", label: "사업 체계" },
      { id: "values", label: "고객별 서비스" },
      { id: "contact", label: "문의" },
    ],
    companiesBtn: "계열사 홈페이지",
    drawerTitle: "계열사 홈페이지",
    drawerSub: "새 탭에서 열립니다.",
    drawerTabs: {
      all: "전체",
      business: "사업 법인",
      foundation: "공익 법인",
    },
    openSite: "홈페이지 바로가기",
    newTabHint: "새 탭에서 열림",
    skipToMain: "본문으로 건너뛰기",
  },
  en: {
    logoAlt: "Mireyun Group Logo",
    links: [
      { id: "businesses", label: "Companies" },
      { id: "philosophy", label: "About" },
      { id: "process", label: "Process" },
      { id: "values", label: "Services" },
      { id: "contact", label: "Contact" },
    ],
    companiesBtn: "Company sites",
    drawerTitle: "Company websites",
    drawerSub: "Each site opens in a new tab.",
    drawerTabs: {
      all: "All",
      business: "Businesses",
      foundation: "Nonprofit",
    },
    openSite: "Visit website",
    newTabHint: "Opens in a new tab",
    skipToMain: "Skip to main content",
  },
};

export const heroContent: Record<
  Locale,
  {
    identityLine: string;
    lines: string[];
    sub: string;
    entitiesHeading: string;
  }
> = {
  ko: {
    identityLine: "미래연 그룹",
    lines: ["태양처럼 빛나도록,", "그림자처럼 늘 곁에서."],
    sub: "특허·상표 출원은 국제특허법률사무소 미래연, 기술이전과 IP 금융은 ㈜솔투미래연, 청소년 문화예술교육은 사단법인 꿈을 키우는 세상이 맡고 있습니다.",
    entitiesHeading: "계열사 홈페이지 바로가기",
  },
  en: {
    identityLine: "SOL2 MIREYUN GROUP",
    lines: ["So you shine like the Sun,", "always beside you like a Shadow."],
    sub: "Mireyun International Patent & Law Firm files patents and trademarks, Sol2 Mireyun Co., Ltd. handles technology transfer and IP finance, and Growing Dreams Association runs arts education for young people.",
    entitiesHeading: "Company websites",
  },
};

export const businessesSectionContent: Record<
  Locale,
  {
    title: string;
    lead: string;
    servicesLabel: string;
  }
> = {
  ko: {
    title: "계열사",
    lead: "특허법률사무소, 기술사업화 회사, 사단법인이 각자의 사업을 운영합니다. 상담과 문의는 각 홈페이지에서 받습니다.",
    servicesLabel: "업무별 바로가기",
  },
  en: {
    title: "Our companies",
    lead: "A patent and law firm, a commercialization company and a nonprofit association, each running its own work. Consultations are handled on each website.",
    servicesLabel: "Go to a service",
  },
};

export type KineticWord = {
  text: string;
  highlight?: boolean;
  breakAfter?: boolean;
};

export const philosophyContent: Record<
  Locale,
  {
    label: string;
    kineticWords: KineticWord[];
    subCaption: string;
    pillars: Array<{
      label: string;
      desc: string;
    }>;
  }
> = {
  ko: {
    label: "그룹 소개",
    kineticWords: [
      { text: "기술을", highlight: true },
      { text: "권리로", highlight: true },
      { text: "만들고,", breakAfter: true },
      { text: "권리를", highlight: true },
      { text: "사업", highlight: true },
      { text: "자금으로", highlight: true },
      { text: "잇고,", breakAfter: true },
      { text: "얻은", highlight: true },
      { text: "것을", highlight: true },
      { text: "다음", highlight: true },
      { text: "세대와", highlight: true },
      { text: "나눕니다." },
    ],
    subCaption:
      "고객이 태양처럼 빛나도록 그림자처럼 곁에서 돕는 것이 미래연이 일하는 태도입니다. 특허 출원이 끝난 뒤에도 기술이전과 자금 조달, 기업인증까지 같은 그룹 안에서 이어서 맡습니다.",
    pillars: [
      {
        label: "미션",
        desc: "기업과 연구자의 기술을 권리로 보호하고, 그 권리가 시장에서 쓰이도록 돕습니다.",
      },
      {
        label: "비전",
        desc: "특허, 기술사업화, 사회공헌을 함께 하는 전문가 그룹이 되겠습니다.",
      },
    ],
  },
  en: {
    label: "About the group",
    kineticWords: [
      { text: "We" },
      { text: "turn" },
      { text: "technology", highlight: true },
      { text: "into", highlight: true },
      { text: "rights,", highlight: true, breakAfter: true },
      { text: "rights", highlight: true },
      { text: "into", highlight: true },
      { text: "business", highlight: true },
      { text: "funding,", highlight: true, breakAfter: true },
      { text: "and" },
      { text: "share" },
      { text: "what" },
      { text: "we" },
      { text: "gain" },
      { text: "with" },
      { text: "the", highlight: true },
      { text: "next", highlight: true },
      { text: "generation.", highlight: true },
    ],
    subCaption:
      "We stand beside our clients like a shadow so they can shine like the sun. After a patent is filed, the same group goes on to handle technology transfer, funding and company certification.",
    pillars: [
      {
        label: "Mission",
        desc: "Protect the technology of companies and researchers, and help those rights get used in the market.",
      },
      {
        label: "Vision",
        desc: "To be a group of specialists in patents, commercialization and community work.",
      },
    ],
  },
};

/**
 * 고객별 서비스 — 찾아오는 고객에 따라 어느 계열사가 무엇을 하는지 (2026-12-21, 추상적인 강점 3칸을 대체)
 * 항목은 계열사 사이트에 실제로 있는 서비스만 적는다.
 */
export const valuesContent: Record<
  Locale,
  {
    title: string;
    lead: string;
    customers: Array<{
      id: "company" | "campus" | "community";
      slug: BusinessSlug;
      name: string;
      services: string[];
      link: { label: string; path: string; anchor: string };
    }>;
    credentialsLabel: string;
    credentialsDesc: string;
    credentials: Array<{
      org: string;
      role: string;
    }>;
  }
> = {
  ko: {
    title: "고객별 서비스",
    lead: "문의가 많은 업무를 고객별로 정리했습니다.",
    customers: [
      {
        id: "company",
        slug: "biz",
        name: "중소·벤처기업",
        services: ["융자, 정부지원금, IP 담보대출", "벤처기업확인, 이노비즈·메인비즈 인증", "기업부설연구소 설립"],
        link: { label: "솔투미래연 IP금융", path: "/finance", anchor: "loan" },
      },
      {
        id: "campus",
        slug: "ip",
        name: "대학·연구기관",
        services: ["대학·연구기관 전담 특허 서비스", "특허 등급 평가와 포트폴리오 관리", "선행기술조사, 특허맵"],
        link: { label: "특허법률사무소 업무 분야", path: "/practice", anchor: "university" },
      },
      {
        id: "community",
        slug: "dream",
        name: "학교·복지기관",
        services: ["청소년 연극교실, 진로직업체험", "어르신·취약계층 문화예술교육", "기업·기관 공동 프로그램"],
        link: { label: "꿈을 키우는 세상 주요사업", path: "/programs", anchor: "targets" },
      },
    ],
    credentialsLabel: "기관 지정·협력",
    credentialsDesc: "기술거래와 IP 사업화 업무와 관련해 받은 지정과 협력 현황입니다.",
    credentials: [
      { org: "산업통상부", role: "지정 기술거래기관" },
      { org: "중소벤처기업부·기술보증기금", role: "민간기술거래기관" },
      { org: "한국산업기술진흥원(KIAT)", role: "IP사업화 컨설팅 협력업체" },
      { org: "금융기관", role: "기술이전 자문기관" },
    ],
  },
  en: {
    title: "Services by client",
    lead: "The work we are asked about most, by type of client.",
    customers: [
      {
        id: "company",
        slug: "biz",
        name: "SMEs & startups",
        services: ["Loans, grants and IP-backed loans", "Venture, Inno-Biz and Main-Biz certification", "Setting up a corporate R&D center"],
        link: { label: "Sol2 Mireyun: IP finance", path: "/finance", anchor: "loan" },
      },
      {
        id: "campus",
        slug: "ip",
        name: "Universities & institutes",
        services: ["Dedicated patent service for universities", "Patent grading and portfolio management", "Prior art search and patent maps"],
        link: { label: "Patent & law firm: practice areas", path: "/practice", anchor: "university" },
      },
      {
        id: "community",
        slug: "dream",
        name: "Schools & welfare centers",
        services: ["Drama classes and career days for students", "Arts programmes for seniors and vulnerable groups", "Joint programmes with companies"],
        link: { label: "Growing Dreams: programmes", path: "/programs", anchor: "targets" },
      },
    ],
    credentialsLabel: "Designations & partnerships",
    credentialsDesc: "Held for technology transfer and IP commercialization work.",
    credentials: [
      { org: "Ministry of Trade, Industry and Resources", role: "Designated technology transaction agency" },
      { org: "Ministry of SMEs and Startups, KOTEC", role: "Private technology transaction agency" },
      { org: "KIAT", role: "IP commercialization consulting partner" },
      { org: "Financial institutions", role: "Technology transfer advisor" },
    ],
  },
};

/**
 * 메인 "사업 체계" 섹션 — 클라이언트 회사 소개서(2026-12 수령) 그룹 공통 내용
 * - 사업화 6단계(비즈니스 모델 → 기술 로드맵 → IP 확보 → 제품 개발 → 시장 진입 → 확산·성장)와 단계별 담당 법인
 * - 전문가 네트워크(조직 및 Network) · 정부·금융기관 협력 네트워크
 */
export const processContent: Record<
  Locale,
  {
    title: string;
    lead: string;
    /** 화면 낭독기용 단계 이름 */
    stepLabel: string;
    /** 단계마다 담당 법인(slug) · 하는 일(works) · 상담 버튼(cta) · 그 법인 홈페이지의 업무 위치(path). 원의 색과 아래 판이 여기서 나온다 */
    steps: Array<{ title: string; links: Array<{ slug: "ip" | "biz"; works: string[]; cta: string; path: string }> }>;
    ownerNames: Record<"ip" | "biz", string>;
    /** 담당 법인 이름 위 표기 — "{n}"에 단계 번호가 들어간다 */
    stageOwner: string;
    worksLabel: string;
    workLink: string;
    newTabHint: string;
    expertsLabel: string;
    expertsDesc: string;
    experts: string[];
    networkLabel: string;
    networkDesc: string;
    network: Array<{ label: string; role: string; items: string }>;
    detailLinks: Array<{ slug: "ip" | "biz"; label: string; path: string }>;
  }
> = {
  ko: {
    title: "기술사업화 업무 단계",
    lead: "비즈니스 모델 수립부터 투자 유치까지 특허법률사무소와 솔투미래연이 단계를 나누어 맡습니다. 한 단계만 따로 맡기실 수도 있습니다.",
    stepLabel: "{n}단계",
    steps: [
      {
        title: "비즈니스 모델 수립",
        links: [
          { slug: "biz", works: ["사업 기회 발굴", "시장 분석"], cta: "사업화 전략 상담 신청", path: "/technology#strategy" },
        ],
      },
      {
        title: "기술 로드맵 구축",
        links: [
          { slug: "biz", works: ["기술사업화 전략", "기술로드맵"], cta: "기술로드맵 상담 신청", path: "/technology#strategy" },
          { slug: "ip", works: ["선행기술조사", "특허맵"], cta: "선행기술조사 상담 신청", path: "/practice#research" },
        ],
      },
      {
        title: "지식재산권 확보",
        links: [
          { slug: "ip", works: ["출원", "권리화", "분쟁 점검"], cta: "특허 출원 상담 신청", path: "/practice#patents" },
        ],
      },
      {
        title: "제품 개발",
        links: [
          { slug: "biz", works: ["R&D", "시제품", "정부 과제 연계"], cta: "정부지원사업 상담 신청", path: "/finance#grant" },
        ],
      },
      {
        title: "시장 진입",
        links: [
          { slug: "biz", works: ["인증", "규제 대응", "수요 기업 발굴"], cta: "기업인증 상담 신청", path: "/growth#certification" },
        ],
      },
      {
        title: "확산·성장",
        links: [
          { slug: "biz", works: ["투자 유치", "IP 금융", "해외 진출"], cta: "투자유치 상담 신청", path: "/finance#invest" },
        ],
      },
    ],
    ownerNames: { ip: "특허법률사무소", biz: "솔투미래연" },
    stageOwner: "{n}단계 담당",
    worksLabel: "주요 업무",
    workLink: "업무 내용 보기",
    newTabHint: "새 탭에서 열림",
    expertsLabel: "참여 인력",
    expertsDesc: "단계별 업무를 담당하는 변리사와 분야별 전문가입니다.",
    experts: [
      "대기업 현장 경험의 변리사",
      "특허청 심사관 출신 전문가",
      "기술가치평가 변리사",
      "동종 업계 15년 이상 경력",
      "정부 융자·출연자금 전문가",
      "은행·시설자금 전문가",
      "사업화 모델·시장 전문가",
    ],
    networkLabel: "협력기관",
    networkDesc: "지원사업과 사업화 자금을 연계하기 위해 함께 일하는 기관입니다.",
    network: [
      {
        label: "강소특구",
        role: "연구소기업 설립, 특구 지원사업 연계",
        items: "청주 · 천안/아산 · 인천 · 창원 · 군산 · 광주 · 부산 · 춘천",
      },
      {
        label: "기술보증기금 기술혁신센터",
        role: "기술평가, 기술보증 연계",
        items: "경기 · 서울동부 · 서울서부 · 인천 · 대덕",
      },
      {
        label: "금융기관",
        role: "IP 금융, 시설자금 연계",
        items: "우리은행 · IBK기업은행 · 하나은행 · KB국민은행",
      },
    ],
    detailLinks: [
      { slug: "ip", label: "특허법률사무소 업무 분야", path: "/practice" },
      { slug: "biz", label: "솔투미래연 기술거래·사업화", path: "/technology" },
    ],
  },
  en: {
    title: "Six stages of commercialization",
    lead: "From the business model to investment, the patent & law firm and Sol2 Mireyun share the stages. You can also ask for a single stage.",
    stepLabel: "Stage {n}",
    steps: [
      {
        title: "Business model",
        links: [
          { slug: "biz", works: ["Opportunity search", "Market analysis"], cta: "Ask about strategy", path: "/technology#strategy" },
        ],
      },
      {
        title: "Technology roadmap",
        links: [
          { slug: "biz", works: ["Commercialization strategy", "Technology roadmap"], cta: "Ask about roadmaps", path: "/technology#strategy" },
          { slug: "ip", works: ["Prior art search", "Patent maps"], cta: "Ask about prior art", path: "/practice#research" },
        ],
      },
      {
        title: "IP protection",
        links: [
          { slug: "ip", works: ["Filing", "Prosecution", "Dispute check"], cta: "Ask about filing", path: "/practice#patents" },
        ],
      },
      {
        title: "Product development",
        links: [
          { slug: "biz", works: ["R&D", "Prototypes", "Government projects"], cta: "Ask about grants", path: "/finance#grant" },
        ],
      },
      {
        title: "Market entry",
        links: [
          { slug: "biz", works: ["Certification", "Regulation", "Buyer search"], cta: "Ask about certification", path: "/growth#certification" },
        ],
      },
      {
        title: "Scale & growth",
        links: [
          { slug: "biz", works: ["Investment", "IP finance", "Overseas markets"], cta: "Ask about investment", path: "/finance#invest" },
        ],
      },
    ],
    ownerNames: { ip: "Patent & Law", biz: "Sol2 Mireyun" },
    stageOwner: "Stage {n}, handled by",
    worksLabel: "What we do",
    workLink: "See the service",
    newTabHint: "Opens in a new tab",
    expertsLabel: "Our people",
    expertsDesc: "Patent attorneys and specialists who handle each stage.",
    experts: [
      "Patent attorneys with industry field experience",
      "Former KIPO patent examiners",
      "Technology valuation attorneys",
      "15+ years in the field",
      "Public loan & R&D funding specialists",
      "Bank & facility finance specialists",
      "Business model & market specialists",
    ],
    networkLabel: "Partner institutions",
    networkDesc: "Institutions we work with on support programs and commercialization funding.",
    network: [
      {
        label: "Innopolis Special Zones",
        role: "Research institute companies, zone support programs",
        items: "Cheongju · Cheonan/Asan · Incheon · Changwon · Gunsan · Gwangju · Busan · Chuncheon",
      },
      {
        label: "KOTEC Technology Innovation Centers",
        role: "Technology appraisal and guarantees",
        items: "Gyeonggi · Seoul East · Seoul West · Incheon · Daedeok",
      },
      {
        label: "Banks",
        role: "IP finance, facility loans",
        items: "Woori · IBK · Hana · KB Kookmin",
      },
    ],
    detailLinks: [
      { slug: "ip", label: "Patent & law firm: practice areas", path: "/practice" },
      { slug: "biz", label: "Sol2 Mireyun: technology transfer", path: "/technology" },
    ],
  },
};

export const contactContent: Record<
  Locale,
  {
    generalTitle: string;
    generalDesc: string;
    openFormBtn: string;
    closeFormBtn: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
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
    generalTitle: "그룹 문의",
    generalDesc: "제휴·협력 문의를 받습니다. 특허, 자금, 후원 상담은 각 계열사 홈페이지에서 신청해 주세요.",
    openFormBtn: "문의 남기기",
    closeFormBtn: "양식 접기",
    phoneLabel: "대표 전화",
    emailLabel: "이메일",
    addressLabel: "주소",
    form: {
      nameLabel: "성함",
      namePlaceholder: "홍길동",
      orgLabel: "기업·기관명",
      orgPlaceholder: "선택 입력",
      contactLabel: "이메일 또는 연락처",
      contactPlaceholder: "email@company.com 또는 010-0000-0000",
      messageLabel: "문의 내용",
      messagePlaceholder: "문의하실 내용을 적어 주세요.",
      submitLabel: "문의 보내기",
      sendingLabel: "전송 중...",
      draftNotice: "시안 검토 화면에서는 개인정보 저장 및 메일 발송이 비활성화되어 있습니다.",
      draftSuccess: "시안 미리보기입니다. 입력하신 내용은 저장되거나 발송되지 않았습니다.",
      sentSuccess: "문의가 정상 접수되었습니다. 확인 후 회신드리겠습니다.",
      sentError: "현재 온라인 접수가 원활하지 않습니다. 대표 전화 또는 이메일로 연락 부탁드립니다.",
    },
  },
  en: {
    generalTitle: "Contact the group",
    generalDesc: "For partnerships and general questions. Please ask about patents, funding or giving on each company website.",
    openFormBtn: "Send an Inquiry",
    closeFormBtn: "Hide Form",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Office",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Jane Doe",
      orgLabel: "Organization",
      orgPlaceholder: "Optional",
      contactLabel: "Email or Phone",
      contactPlaceholder: "name@company.com",
      messageLabel: "Message",
      messagePlaceholder: "How can we help?",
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
    menuTitle: string;
    familyTitle: string;
    channelsTitle: string;
    hubLink: string;
    topLabel: string;
    previewNote: string;
    copyright: string;
  }
> = {
  ko: {
    menuTitle: "메뉴",
    familyTitle: "계열사 홈페이지",
    channelsTitle: "공식 채널",
    hubLink: "전체 시안 비교",
    topLabel: "맨 위로",
    previewNote: "시안 V7",
    copyright: "COPYRIGHT © 2026 SOL2 MIREYUN. ALL RIGHTS RESERVED.",
  },
  en: {
    menuTitle: "Menu",
    familyTitle: "Company websites",
    channelsTitle: "Channels",
    hubLink: "All design drafts",
    topLabel: "Top",
    previewNote: "Draft V7",
    copyright: "COPYRIGHT © 2026 SOL2 MIREYUN. ALL RIGHTS RESERVED.",
  },
};
