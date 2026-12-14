import type { BusinessSlug, Locale } from "./businesses";

/**
 * 미래연 그룹 대표 홈페이지 (v7 — Flagship Corporate Group Gateway) 다국어 콘텐츠
 * 5대 그룹사(기흥·한화·두산·LG·코오롱) 벤치마킹 반영:
 * - Hero: 풀블리드 WebM + 그룹 정체성 선언 + 3사업 컬러 퀵 스트립
 * - Businesses: 한화식 3열 스태거드 포토 컬럼 + 고유 컬러 포인트
 * - Philosophy: 한화식 블랙 캔버스 + 밑줄형 3축 순환 탭 + AE SplitText 라이트 스윕
 * - Values: LG식 마침표 헤딩 + 비대칭 2×2 + 대외 지정 스트립
 * - News: 법인 고유 컬러 라벨 3행 인라인 아코디언 브리프
 * - Footer: 라이트 스톤 일반 문의 + 패밀리 사이트 + 공식 채널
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
    brandSub: "미래연 그룹",
    logoAlt: "미래연 그룹 로고",
    links: [
      { id: "businesses", label: "계열 법인" },
      { id: "philosophy", label: "그룹 철학" },
      { id: "process", label: "일하는 방식" },
      { id: "values", label: "핵심 경쟁력" },
      { id: "news", label: "그룹 소식" },
      { id: "contact", label: "그룹 문의" },
    ],
    companiesBtn: "그룹 계열사",
    drawerTitle: "미래연 그룹 계열 법인",
    drawerSub: "각 독립 법인의 공식 홈페이지는 새 탭에서 열립니다.",
    drawerTabs: {
      all: "전체 (3)",
      business: "사업 법인",
      foundation: "공익 법인",
    },
    openSite: "홈페이지 이동",
    newTabHint: "새 탭에서 열림",
    skipToMain: "본문으로 건너뛰기",
  },
  en: {
    brandSub: "Mireyun Group",
    logoAlt: "Mireyun Group Logo",
    links: [
      { id: "businesses", label: "Group Entities" },
      { id: "philosophy", label: "Philosophy" },
      { id: "process", label: "How We Work" },
      { id: "values", label: "Strengths" },
      { id: "news", label: "Newsroom" },
      { id: "contact", label: "Contact" },
    ],
    companiesBtn: "Group Sites",
    drawerTitle: "Mireyun Group Entities",
    drawerSub: "Each independent entity website opens in a new tab.",
    drawerTabs: {
      all: "All (3)",
      business: "Businesses",
      foundation: "Foundation",
    },
    openSite: "Visit site",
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
    cta: string;
    entitiesHeading: string;
  }
> = {
  ko: {
    identityLine: "미래연 그룹  ·  3개 독립 법인 대표 홈페이지",
    lines: ["태양처럼 빛나도록,", "그림자처럼 늘 곁에서."],
    sub: "국제특허법률사무소 미래연, ㈜솔투미래연, 사단법인 꿈을 키우는 세상. 지식재산 권리화에서 기술사업화·IP 금융, 사회적 나눔까지 세 독립 법인이 하나의 그룹으로 함께합니다.",
    cta: "세 계열 법인 살펴보기",
    entitiesHeading: "미래연 그룹 계열 법인 바로가기",
  },
  en: {
    identityLine: "SOL2 MIREYUN GROUP  ·  HEADQUARTERS OF THREE ENTITIES",
    lines: ["So you shine like the Sun,", "always beside you like a Shadow."],
    sub: "Uniting Mireyun International Patent & Law Firm, Sol2 Mireyun Co., Ltd., and Growing Dreams Association — from IP protection to commercialization, finance, and social impact.",
    cta: "Explore Group Entities",
    entitiesHeading: "Direct Access to Group Entities",
  },
};

export const businessesSectionContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    openSiteShort: string;
    newTabHint: string;
    servicesLabel: string;
    nextHint: string;
    loopHint: string;
  }
> = {
  ko: {
    kicker: "GROUP ENTITIES",
    title: "미래연 그룹을 이루는 세 법인",
    lead: "기술을 권리로, 권리를 자금과 사업으로, 성장을 다시 사회로. 세 법인이 각자의 전문 영역을 독립적으로 운영하며 하나의 선순환을 만듭니다.",
    openSiteShort: "공식 홈페이지 바로가기",
    newTabHint: "새 탭에서 열림",
    servicesLabel: "주요 업무",
    nextHint: "다음 단계로 이어짐",
    loopHint: "다시 첫 단계로 이어짐",
  },
  en: {
    kicker: "GROUP ENTITIES",
    title: "Three Independent Entities of Mireyun Group",
    lead: "Our patent & law firm, commercialization & IP finance company, and public foundation operate independently in one unified value cycle.",
    openSiteShort: "Visit Official Website",
    newTabHint: "Opens in a new tab",
    servicesLabel: "Key services",
    nextHint: "leads to the next stage",
    loopHint: "returns to the first stage",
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
    label: "그룹 철학",
    kineticWords: [
      { text: "아이디어가" },
      { text: "권리로," },
      { text: "권리가", highlight: true },
      { text: "자금과", highlight: true },
      { text: "성장으로,", highlight: true, breakAfter: true },
      { text: "성장이" },
      { text: "다시" },
      { text: "다음", highlight: true },
      { text: "세대의", highlight: true },
      { text: "꿈으로.", highlight: true },
    ],
    subCaption:
      "미래연은 고객이 태양처럼 빛날 수 있도록 그림자처럼 곁을 지킵니다. 화려한 숫자보다 한 기업과 한 사람의 가능성을 끝까지 함께하는 일을 우선합니다.",
    pillars: [
      {
        label: "미션",
        desc: "기술이 서류에 머무르지 않고, 시장에서 쓰이는 권리와 성장 자금이 되도록 돕습니다.",
      },
      {
        label: "비전",
        desc: "지식재산, 기술사업화, 사회공헌이 하나의 선순환으로 이어지는 전문가 그룹이 됩니다.",
      },
    ],
  },
  en: {
    label: "Philosophy",
    kineticWords: [
      { text: "Ideas" },
      { text: "into" },
      { text: "rights," },
      { text: "rights", highlight: true },
      { text: "into", highlight: true },
      { text: "capital", highlight: true },
      { text: "&", highlight: true },
      { text: "growth,", highlight: true, breakAfter: true },
      { text: "and" },
      { text: "growth" },
      { text: "into" },
      { text: "the", highlight: true },
      { text: "next", highlight: true },
      { text: "generation’s", highlight: true },
      { text: "dreams.", highlight: true },
    ],
    subCaption:
      "Mireyun stands beside its clients like a shadow so they can shine like the sun — valuing each company’s and each person’s full potential over headline numbers.",
    pillars: [
      {
        label: "Mission",
        desc: "Helping technology move beyond paperwork into market-ready rights and growth capital.",
      },
      {
        label: "Vision",
        desc: "A professional group uniting intellectual property, commercialization, and social impact in one virtuous cycle.",
      },
    ],
  },
};

export const valuesContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    steps: Array<{
      id: "fusion" | "onestop" | "impact";
      keyword: string;
      caption: string;
      accent: string;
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
    kicker: "WHY MIREYUN",
    title: "권리에서 자금, 나눔까지 한 흐름으로",
    steps: [
      {
        id: "fusion",
        keyword: "융합 설계",
        caption: "공학 · 법학 · 금융을 한 시선으로",
        accent: "#12543f",
      },
      {
        id: "onestop",
        keyword: "원스톱 연결",
        caption: "특허 출원부터 기술이전 · IP 금융까지",
        accent: "#0d4a7a",
      },
      {
        id: "impact",
        keyword: "지속적 동행",
        caption: "해외 진출과 다음 세대 나눔까지",
        accent: "#862642",
      },
    ],
    credentialsLabel: "정부 · 금융기관 공식 지정",
    credentialsDesc: "기술거래와 IP 사업화를 맡을 수 있도록 공식 지정을 받았습니다.",
    credentials: [
      { org: "산업통상부", role: "지정 기술거래기관" },
      { org: "중기부 · 기술보증기금", role: "민간기술거래기관" },
      { org: "KIAT", role: "IP사업화 컨설팅 협력업체" },
      { org: "주요 금융기관", role: "기술이전 자문기관" },
    ],
  },
  en: {
    kicker: "WHY MIREYUN",
    title: "From Rights to Capital and Impact, In One Flow",
    steps: [
      {
        id: "fusion",
        keyword: "Integrated Lens",
        caption: "Engineering, law, and finance read together",
        accent: "#12543f",
      },
      {
        id: "onestop",
        keyword: "One-Stop Execution",
        caption: "From first patent filing to licensing & IP finance",
        accent: "#0d4a7a",
      },
      {
        id: "impact",
        keyword: "Lasting Partnership",
        caption: "Global expansion paired with public giving",
        accent: "#862642",
      },
    ],
    credentialsLabel: "Official Designations",
    credentialsDesc: "Officially designated to handle technology transfer and IP commercialization.",
    credentials: [
      { org: "MOTIE", role: "Designated Tech Transfer Agency" },
      { org: "MSS & KOTEC", role: "Private Tech Transfer Agency" },
      { org: "KIAT", role: "IP Commercialization Partner" },
      { org: "Financial Institutions", role: "Tech Transfer Advisor" },
    ],
  },
};

/**
 * 메인 "일하는 방식" 섹션 — 클라이언트 회사 소개서(2026-12 수령) 그룹 공통 내용
 * - 사업화 6단계(비즈니스 모델 → 기술 로드맵 → IP 확보 → 제품 개발 → 시장 진입 → 확산·성장)와 단계별 담당 법인
 * - 전문가 네트워크(조직 및 Network) · 정부·금융기관 협력 네트워크
 */
export const processContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    stepLabel: string;
    steps: Array<{ title: string; caption: string; owners: BusinessSlug[] }>;
    ownerNames: Record<"ip" | "biz", string>;
    expertsLabel: string;
    expertsDesc: string;
    experts: string[];
    networkLabel: string;
    networkDesc: string;
    network: Array<{ label: string; role: string; items: string }>;
    detailLinks: Array<{ slug: "ip" | "biz"; label: string }>;
  }
> = {
  ko: {
    kicker: "HOW WE WORK",
    title: "기술이 사업이 되기까지, 한 그룹 안에서",
    lead: "비즈니스 모델 수립부터 확산·성장까지 단계마다 필요한 전문가가 이어서 맡습니다. 특허를 근거로 사업화 자금과 절세 혜택까지 연결하는 것이 미래연의 방식입니다.",
    stepLabel: "단계",
    steps: [
      { title: "비즈니스 모델 수립", caption: "사업 기회 발굴 · 시장 분석", owners: ["biz"] },
      { title: "기술 로드맵 구축", caption: "기술사업화 전략 · 선행기술조사", owners: ["biz", "ip"] },
      { title: "지식재산권 확보", caption: "출원 · 권리화 · 분쟁 점검", owners: ["ip"] },
      { title: "제품 개발", caption: "R&D · 시제품 · 정부 과제 연계", owners: ["biz"] },
      { title: "시장 진입", caption: "인증 · 규제 대응 · 수요 기업 발굴", owners: ["biz"] },
      { title: "확산 및 성장", caption: "투자 유치 · IP 금융 · 글로벌 확장", owners: ["biz"] },
    ],
    ownerNames: { ip: "특허법률사무소", biz: "솔투미래연" },
    expertsLabel: "전문가 네트워크",
    expertsDesc: "위 6단계를 실제로 맡는 사람들입니다. 단계가 바뀔 때마다 그 분야 전문가가 이어서 담당합니다.",
    experts: [
      "대기업 현장 경험의 변리사",
      "특허청 심사관 출신 전문가",
      "기술가치평가 변리사",
      "동종 업계 15년 이상 경력",
      "정부 융자·출연자금 전문가",
      "은행·시설자금 전문가",
      "사업화 모델·시장 전문가",
    ],
    networkLabel: "정부 · 금융기관 협력 네트워크",
    networkDesc: "고객이 지원 사업과 사업화 자금을 받을 수 있도록 미래연이 함께 일하는 기관입니다.",
    network: [
      {
        label: "강소특구",
        role: "연구소기업 설립 · 특구 지원 사업 연계",
        items: "청주 · 천안/아산 · 인천 · 창원 · 군산 · 광주 · 부산 · 춘천",
      },
      {
        label: "기술보증기금 기술혁신센터",
        role: "기술평가 · 기술보증 연계",
        items: "경기 · 서울동부 · 서울서부 · 인천 · 대덕",
      },
      {
        label: "금융기관",
        role: "IP 금융 · 시설자금 연계",
        items: "우리은행 · IBK기업은행 · 하나은행 · KB국민은행",
      },
    ],
    detailLinks: [
      { slug: "ip", label: "특허법률사무소 업무 자세히" },
      { slug: "biz", label: "솔투미래연 사업화·IP 금융 자세히" },
    ],
  },
  en: {
    kicker: "HOW WE WORK",
    title: "From technology to business, within one group",
    lead: "From the business model to scale-up, the right experts take over at every stage — connecting patents to commercialization funding and tax benefits.",
    stepLabel: "Stage",
    steps: [
      { title: "Business model", caption: "Opportunity discovery · market analysis", owners: ["biz"] },
      { title: "Technology roadmap", caption: "Commercialization strategy · prior art search", owners: ["biz", "ip"] },
      { title: "IP protection", caption: "Filing · prosecution · dispute check", owners: ["ip"] },
      { title: "Product development", caption: "R&D · prototypes · government projects", owners: ["biz"] },
      { title: "Market entry", caption: "Certification · regulation · buyer discovery", owners: ["biz"] },
      { title: "Scale & growth", caption: "Investment · IP finance · global expansion", owners: ["biz"] },
    ],
    ownerNames: { ip: "Patent & Law", biz: "Sol2 Mireyun" },
    expertsLabel: "Expert Network",
    expertsDesc: "The people who carry out the six stages above — a specialist in each field takes over as the stage changes.",
    experts: [
      "Patent attorneys with industry field experience",
      "Former KIPO patent examiners",
      "Technology valuation attorneys",
      "15+ years in the field",
      "Public loan & R&D funding specialists",
      "Bank & facility finance specialists",
      "Business model & market specialists",
    ],
    networkLabel: "Public & Financial Network",
    networkDesc: "Institutions we work with so clients can access support programs and commercialization funding.",
    network: [
      {
        label: "Innopolis Special Zones",
        role: "Research institute companies · zone support programs",
        items: "Cheongju · Cheonan/Asan · Incheon · Changwon · Gunsan · Gwangju · Busan · Chuncheon",
      },
      {
        label: "KOTEC Technology Innovation Centers",
        role: "Technology appraisal · technology guarantees",
        items: "Gyeonggi · Seoul East · Seoul West · Incheon · Daedeok",
      },
      {
        label: "Banks",
        role: "IP finance · facility loans",
        items: "Woori · IBK · Hana · KB Kookmin",
      },
    ],
    detailLinks: [
      { slug: "ip", label: "Patent & Law services" },
      { slug: "biz", label: "Commercialization & IP finance" },
    ],
  },
};

export const newsSectionContent: Record<
  Locale,
  {
    title: string;
    hint: string;
    expandLabel: string;
    collapseLabel: string;
    visitSource: string;
    newTabHint: string;
  }
> = {
  ko: {
    title: "주요 소식",
    hint: "각 항목을 누르면 핵심 브리프를 바로 확인하고 해당 홈페이지로 이동할 수 있습니다.",
    expandLabel: "내용 펼치기",
    collapseLabel: "내용 접기",
    visitSource: "홈페이지에서 더 보기",
    newTabHint: "새 탭에서 열림",
  },
  en: {
    title: "Latest News",
    hint: "Select any item to read the brief here and visit the corresponding website.",
    expandLabel: "Expand summary",
    collapseLabel: "Collapse summary",
    visitSource: "Read more on site",
    newTabHint: "Opens in a new tab",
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
    generalTitle: "미래연 그룹 일반 문의",
    generalDesc: "그룹 제휴·협력 문의를 남겨 주세요. 사업별 전문 상담은 각 홈페이지에서 받습니다.",
    openFormBtn: "문의 남기기",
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
    generalTitle: "Mireyun Group General Inquiry",
    generalDesc: "Reach out for group partnerships. Practice consultations are handled on each website.",
    openFormBtn: "Send an Inquiry",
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
    familyTitle: string;
    channelsTitle: string;
    channelsNote: string;
    channels: Array<{ label: string; status: string }>;
    hubLink: string;
    topLabel: string;
    previewNote: string;
    copyright: string;
  }
> = {
  ko: {
    familyTitle: "사업별 홈페이지",
    channelsTitle: "공식 채널",
    channelsNote: "정식 오픈 시 각 사업별 상담·소식 채널이 연결됩니다.",
    channels: [
      { label: "Instagram", status: "연계 예정" },
      { label: "카카오톡 채널", status: "준비 중" },
      { label: "WhatsApp", status: "준비 중" },
      { label: "LINE", status: "준비 중" },
    ],
    hubLink: "전체 시안 비교",
    topLabel: "맨 위로",
    previewNote: "V7 그룹 플래그십 시안",
    copyright: "COPYRIGHT © 2026 SOL2 MIREYUN. ALL RIGHTS RESERVED.",
  },
  en: {
    familyTitle: "Business Websites",
    channelsTitle: "Official Channels",
    channelsNote: "Direct messaging & social channels will connect upon official launch.",
    channels: [
      { label: "Instagram", status: "Soon" },
      { label: "KakaoTalk", status: "Soon" },
      { label: "WhatsApp", status: "Soon" },
      { label: "LINE", status: "Soon" },
    ],
    hubLink: "All Design Drafts",
    topLabel: "Top",
    previewNote: "V7 Group Flagship Preview",
    copyright: "COPYRIGHT © 2026 SOL2 MIREYUN. ALL RIGHTS RESERVED.",
  },
};
