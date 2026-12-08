import type { Locale } from "./businesses";

/**
 * 미래연 그룹 대표 홈페이지 (v6) 다국어 콘텐츠 — 심플 그룹 게이트웨이
 * 순서: Hero → 세 사업 소개(메인) → 그룹 철학 → 공통 가치 → 주요 소식 → 푸터(그룹 일반 문의 흡수)
 * 카피 원칙: 과장·비교 유발 표현과 수치 강조를 지양하고, 쉬운 한 문장으로 씁니다.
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
      { id: "contact", label: "문의" },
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
      { id: "values", label: "Values" },
      { id: "news", label: "News" },
      { id: "contact", label: "Contact" },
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
    lines: string[];
    sub: string;
    cta: string;
  }
> = {
  ko: {
    lines: ["태양처럼 빛나도록,", "그림자처럼 늘 곁에서."],
    sub: "지식재산, 기술사업화, 사회공헌. 세 가지 전문성이 하나의 미래연으로 이어집니다.",
    cta: "세 사업 살펴보기",
  },
  en: {
    lines: ["So you shine like the Sun,", "always beside you like a Shadow."],
    sub: "Intellectual property, commercialization, and social impact — three areas of expertise, one Mireyun.",
    cta: "Explore Businesses",
  },
};

export const businessesSectionContent: Record<
  Locale,
  {
    title: string;
    lead: string;
    openSiteShort: string;
  }
> = {
  ko: {
    title: "미래연 그룹의 세 사업",
    lead: "각 사업은 독립된 홈페이지에서 자세히 안내합니다.",
    openSiteShort: "홈페이지 바로가기",
  },
  en: {
    title: "Three Businesses of Mireyun",
    lead: "Each business introduces its work in detail on its own website.",
    openSiteShort: "Visit Website",
  },
};

export const philosophyContent: Record<
  Locale,
  {
    label: string;
    kineticPhrases: Array<{ text: string; highlight?: boolean }>;
    subCaption: string;
    pillars: Array<{
      label: string;
      desc: string;
    }>;
  }
> = {
  ko: {
    label: "그룹 철학",
    kineticPhrases: [
      { text: "아이디어가 권리로," },
      { text: "권리가 성장으로,", highlight: true },
      { text: "성장이 다시" },
      { text: "다음 세대의 꿈으로.", highlight: true },
    ],
    subCaption:
      "미래연은 고객이 태양처럼 빛날 수 있도록 그림자처럼 곁을 지킵니다. 눈에 띄는 수치보다, 한 기업과 한 사람의 가능성을 끝까지 함께하는 일을 우선합니다.",
    pillars: [
      {
        label: "미션",
        desc: "기술이 서류에 머무르지 않고, 시장에서 쓰이는 권리와 성장 자산이 되도록 돕습니다.",
      },
      {
        label: "비전",
        desc: "지식재산, 기술사업화, 사회공헌을 하나의 선순환으로 잇는 그룹이 됩니다.",
      },
    ],
  },
  en: {
    label: "Philosophy",
    kineticPhrases: [
      { text: "Ideas into rights," },
      { text: "rights into growth,", highlight: true },
      { text: "and growth into" },
      { text: "the next generation’s dreams.", highlight: true },
    ],
    subCaption:
      "Mireyun stands beside its clients like a shadow so they can shine like the sun — valuing the full potential of each company and each person over headline numbers.",
    pillars: [
      {
        label: "Mission",
        desc: "Helping technology move beyond paperwork to become rights and growth assets that work in the market.",
      },
      {
        label: "Vision",
        desc: "A group that links intellectual property, commercialization, and social impact in one virtuous cycle.",
      },
    ],
  },
};

export const valuesContent: Record<
  Locale,
  {
    title: string;
    strengths: Array<{
      title: string;
      desc: string;
    }>;
    credentialsLabel: string;
    credentials: string[];
  }
> = {
  ko: {
    title: "세 사업이 공유하는 경쟁력",
    strengths: [
      {
        title: "공학 · 법학 · 금융의 융합",
        desc: "기술의 본질부터 시장의 언어까지 함께 해석합니다.",
      },
      {
        title: "권리화에서 사업화까지",
        desc: "출원 단계부터 기술평가·자금·기술이전을 함께 내다봅니다.",
      },
      {
        title: "검증된 공신력",
        desc: "정부 지정 기술거래기관으로서 믿을 수 있는 협력을 제공합니다.",
      },
      {
        title: "글로벌 확장과 나눔",
        desc: "해외 출원으로 무대를 넓히고, 공익 법인으로 나눔을 이어갑니다.",
      },
    ],
    credentialsLabel: "대외 지정",
    credentials: [
      "산업통상부 지정 기술거래기관",
      "중기부 · 기술보증기금 민간기술거래기관",
      "KIAT IP사업화 컨설팅 협력업체",
      "금융기관 기술이전 자문기관",
    ],
  },
  en: {
    title: "Strengths We Share",
    strengths: [
      {
        title: "Engineering, Law & Finance",
        desc: "Reading technology from its core to the language of the market.",
      },
      {
        title: "From Rights to Business",
        desc: "Looking ahead to valuation, funding, and licensing from the first filing.",
      },
      {
        title: "Proven Credibility",
        desc: "Trusted collaboration as a government-designated tech transfer agency.",
      },
      {
        title: "Global Reach & Giving",
        desc: "Widening the stage abroad while giving back through a public-interest foundation.",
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
    title: string;
  }
> = {
  ko: {
    title: "주요 소식",
  },
  en: {
    title: "Latest News",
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
    generalDesc: "그룹 제휴·협력 문의를 남겨 주세요. 사업별 상담은 각 홈페이지에서 받습니다.",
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
    generalDesc: "Reach out for group partnerships. Business consultations are handled on each website.",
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
    hubLink: string;
    topLabel: string;
    previewNote: string;
  }
> = {
  ko: {
    familyTitle: "사업별 홈페이지",
    hubLink: "전체 시안 비교",
    topLabel: "맨 위로",
    previewNote: "V6 그룹 게이트웨이 시안",
  },
  en: {
    familyTitle: "Business Websites",
    hubLink: "All Design Drafts",
    topLabel: "Top",
    previewNote: "V6 Group Gateway Preview",
  },
};
