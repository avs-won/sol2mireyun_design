export type Locale = "ko" | "en";
export type AffiliateSlug = "ip" | "biz" | "dream";

export type AffiliateTheme = {
  deep: string;
  glow: string;
  text: string;
  surface: string;
  border: string;
  image: string;
};

export type AffiliateData = {
  slug: AffiliateSlug;
  theme: AffiliateTheme;
  stepNo: string;
  stepRole: Record<Locale, string>;
  headlineKeyword: Record<Locale, string>;
  oneLiner: Record<Locale, string>;
  briefTags: Record<Locale, string[]>;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
  role: Record<Locale, string>;
  tagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  mission: Record<Locale, string>;
  keyPoints: Record<Locale, string[]>;
  services: Record<
    Locale,
    Array<{
      title: string;
      desc: string;
      tags: string[];
    }>
  >;
  highlights: Record<
    Locale,
    Array<{
      title: string;
      desc: string;
    }>
  >;
  snsChannels: Array<{
    name: string;
    desc: Record<Locale, string>;
    status: Record<Locale, string>;
  }>;
  consultationTopic: Record<Locale, string>;
};

export const affiliates: AffiliateData[] = [
  {
    slug: "ip",
    theme: {
      deep: "#0f3d2e",
      glow: "#2a8b66",
      text: "#a8e6cc",
      surface: "#0b1713",
      border: "rgba(42, 139, 102, 0.3)",
      image: "/v5/mirae-ip.jpg",
    },
    stepNo: "01",
    stepRole: {
      ko: "권리 확보",
      en: "Protect IP",
    },
    headlineKeyword: {
      ko: "특허 · 권리화",
      en: "Patents & IP",
    },
    oneLiner: {
      ko: "발명을 지키는 국내외 특허 · 상표 · 분쟁 대응",
      en: "Domestic & global patents, trademarks, and defense",
    },
    briefTags: {
      ko: ["특허 출원", "특허맵", "분쟁 대응"],
      en: ["Patents", "Patent Map", "Disputes"],
    },
    name: {
      ko: "국제특허법률사무소 미래연",
      en: "Mireyun International Patent & Law Firm",
    },
    shortName: {
      ko: "특허법률사무소 미래연",
      en: "Mireyun Patent & Law",
    },
    role: {
      ko: "지식재산 권리화",
      en: "Intellectual Property",
    },
    tagline: {
      ko: "기술이 흔들리지 않는 권리가 되도록 설계합니다.",
      en: "Architecting resilient intellectual property rights for core technologies.",
    },
    summary: {
      ko: "국내외 특허·상표·디자인 출원부터 전략 특허맵, 심판·분쟁 대응까지 — 사업화와 자금 조달을 전제로 강한 권리를 구축합니다.",
      en: "From domestic and global filings to patent maps and dispute defense — crafting strong IP portfolios designed for growth and financing.",
    },
    mission: {
      ko: "단순 출원 대행을 넘어, 기업의 핵심 기술이 시장과 투자 심사에서 독점적 경쟁력으로 인정받도록 권리의 구조를 설계합니다.",
      en: "Beyond routine filings, we structure patent rights that stand up to market competition and investor diligence.",
    },
    keyPoints: {
      ko: ["국내외 특허·PCT 출원", "상표·디자인 보호", "특허맵·IP-R&D 전략", "심판·분쟁 대응"],
      en: ["Domestic & PCT Filings", "Trademark & Design", "Patent Maps & IP-R&D", "Trials & Disputes"],
    },
    services: {
      ko: [
        {
          title: "특허 · 실용신안 권리화",
          desc: "핵심 원천기술을 사업 모델과 투자 관점에서 재해석해 회피 설계가 어려운 강력한 청구항을 작성합니다.",
          tags: ["국내외 출원", "PCT 국제출원", "OA 대응", "포트폴리오 설계"],
        },
        {
          title: "특허맵 · IP-R&D 전략 보고서",
          desc: "거시·미시 특허 분석으로 경쟁사의 장벽을 피하고 핵심 공백 기술을 선점하는 R&D 방향을 제시합니다.",
          tags: ["경쟁사 분석", "회피 설계", "공백 기술 발굴", "침해 리스크 진단"],
        },
        {
          title: "상표 · 디자인 · 영업비밀 보호",
          desc: "브랜드 자산과 제품 디자인, 내부 핵심 노하우를 통합적으로 보호해 시장 확장 시 리스크를 차단합니다.",
          tags: ["브랜드 출원", "해외 마드리드", "디자인 보호", "영업비밀 관리"],
        },
        {
          title: "심판 · 분쟁 · 무효 대응",
          desc: "전직 특허청 심사관 출신 대표 변리사의 실무 통찰을 바탕으로 선제적 분쟁 예방과 전략적 대응을 수행합니다.",
          tags: ["거절결정 불복", "권리범위 확인", "무효 심판", "경고장 대응"],
        },
      ],
      en: [
        {
          title: "Patent & Utility Model Filing",
          desc: "Drafting defensible claims aligned with business models and investor diligence to secure durable exclusivity.",
          tags: ["Domestic & Global", "PCT Filings", "Office Actions", "Portfolio Design"],
        },
        {
          title: "Patent Map & IP-R&D Strategy",
          desc: "Precision patent landscape intelligence guiding R&D roadmaps and capturing high-value white spaces.",
          tags: ["Competitor Landscape", "Design-Around", "White Space", "FTO Analysis"],
        },
        {
          title: "Trademark, Design & Trade Secrets",
          desc: "Comprehensive protection for brand identity, industrial design, and proprietary know-how across global markets.",
          tags: ["Brand Protection", "Madrid Protocol", "Design Rights", "Trade Secrets"],
        },
        {
          title: "Trials, Disputes & Invalidity",
          desc: "Led by a former KIPO examiner, providing strategic defense and proactive conflict mitigation.",
          tags: ["Appeals", "Scope Confirmation", "Invalidity Trials", "Dispute Defense"],
        },
      ],
    },
    highlights: {
      ko: [
        {
          title: "전직 특허청 심사관 직접 총괄",
          desc: "공학박사와 법학석사를 겸비한 심사관 출신 대표 변리사가 기술의 본질을 꿰뚫는 권리화를 지휘합니다.",
        },
        {
          title: "자금·사업화를 내다보는 명세서",
          desc: "㈜솔투미래연과 한 팀으로 협업해 TIPS·정책자금·기술평가에서 높은 평가를 받는 특허 구조를 만듭니다.",
        },
        {
          title: "국내외 동시 확장 대응",
          desc: "미국·유럽·일본·중국 등 주요 거점 해외 대리인 네트워크와 연계해 글로벌 권리망을 구축합니다.",
        },
      ],
      en: [
        {
          title: "Led by a Former KIPO Examiner",
          desc: "Combining a Ph.D. in Engineering and Master of Law to craft technically airtight patent rights.",
        },
        {
          title: "Built for Valuation & Financing",
          desc: "Collaborating directly with Sol2 Mireyun so every patent strengthens TIPS, funding, and technology valuation.",
        },
        {
          title: "Cross-Border Protection",
          desc: "Coordinating filings across the US, Europe, Japan, and China through vetted international counsel.",
        },
      ],
    },
    snsChannels: [
      {
        name: "Instagram",
        desc: { ko: "특허 인사이트 · 주요 소식", en: "IP Insights & News" },
        status: { ko: "오픈 연계 예정", en: "Launching Soon" },
      },
      {
        name: "카카오톡 채널",
        desc: { ko: "국내 빠른 1:1 특허 상담", en: "Direct Korea IP Desk" },
        status: { ko: "연결 준비 중", en: "Preparing" },
      },
      {
        name: "WhatsApp · LINE",
        desc: { ko: "해외 출원 · 글로벌 상담", en: "Global Filing Desk" },
        status: { ko: "연결 준비 중", en: "Preparing" },
      },
    ],
    consultationTopic: {
      ko: "지식재산 권리화 · 특허 상담",
      en: "IP Protection & Patent Inquiry",
    },
  },
  {
    slug: "biz",
    theme: {
      deep: "#0e294b",
      glow: "#3b82d6",
      text: "#a6ceff",
      surface: "#0a1220",
      border: "rgba(59, 130, 214, 0.3)",
      image: "/v5/mirae-biz.jpg",
    },
    stepNo: "02",
    stepRole: {
      ko: "자금 · 사업화",
      en: "Fund & Scale",
    },
    headlineKeyword: {
      ko: "자금 · 기술사업화",
      en: "IP Finance & Growth",
    },
    oneLiner: {
      ko: "특허로 여는 TIPS · 정책자금 · 기술이전",
      en: "Unlocking TIPS, policy funding, and tech transfer",
    },
    briefTags: {
      ko: ["TIPS · 자금", "기술이전", "기업인증"],
      en: ["TIPS & Capital", "Tech Transfer", "Valuation"],
    },
    name: {
      ko: "㈜솔투미래연",
      en: "Sol2 Mireyun Co., Ltd.",
    },
    shortName: {
      ko: "㈜솔투미래연",
      en: "Sol2 Mireyun",
    },
    role: {
      ko: "기술사업화 · IP 금융",
      en: "Commercialization & IP Finance",
    },
    tagline: {
      ko: "확보된 권리가 기업의 자금과 성장 동력이 되도록 연결합니다.",
      en: "Turning intellectual property into capital, partnerships, and enterprise growth.",
    },
    summary: {
      ko: "정부 지정 기술거래기관으로서 산학연 기술이전, TIPS·R&D·정책자금, 기술가치평가 및 투자 연계까지 기업의 전 주기 성장을 동행합니다.",
      en: "As a government-designated technology transfer agency, we bridge tech transfer, TIPS, policy finance, valuation, and investment.",
    },
    mission: {
      ko: "기술과 시장, 금융 사이의 간극을 메워 스타트업과 중소·벤처기업이 보유한 IP로 실질적인 자금을 확보하고 도약할 수 있게 돕습니다.",
      en: "Closing the gap between innovation and capital so technology firms turn IP assets into tangible financing and scale.",
    },
    keyPoints: {
      ko: ["산학연 기술이전", "IP 금융 · 정책자금 · TIPS", "기술가치평가 · 인증", "사업화 · 글로벌 진출"],
      en: ["Tech Transfer", "IP Finance & TIPS", "Valuation & Certification", "Global Scale-Up"],
    },
    services: {
      ko: [
        {
          title: "기술이전 · 산학연 기술거래",
          desc: "대학·연구기관의 유망 기술을 발굴해 수요기업에 매칭하고, 협상·계약·후속 사업화까지 전 과정을 중개합니다.",
          tags: ["민간기술거래기관", "기술 매칭", "양도·실시권 계약", "산학연 협력"],
        },
        {
          title: "IP 금융 · TIPS · 정책자금 전략",
          desc: "보유 특허의 현황과 기업 성장 단계를 진단해 IP 담보대출, 보증, R&D 과제, TIPS 및 민간 투자로 연결합니다.",
          tags: ["IP 담보·보증", "TIPS 연계", "정부 R&D", "IR·투자 자문"],
        },
        {
          title: "기업인증 · 기술가치평가 컨설팅",
          desc: "벤처·이노비즈·기업부설연구소 인증과 기술신용평가(TCB) 대응을 체계적으로 지원해 대외 신인도를 높입니다.",
          tags: ["기업 인증", "기술가치평가", "사업계획서 고도화", "재무 연계"],
        },
        {
          title: "전 주기 사업화 로드맵",
          desc: "초기 창업부터 시제품·인증·마케팅·해외 진출까지 끊김 없이 이어지는 맞춤형 성장 전략을 설계합니다.",
          tags: ["사업화 전략", "비즈니스 모델", "해외 진출", "경영 자문"],
        },
      ],
      en: [
        {
          title: "Technology Transfer & Licensing",
          desc: "Matching industry demand with university and public lab innovations, from scouting to negotiation and launch.",
          tags: ["Designated Agency", "Tech Scouting", "Licensing", "Industry-Academia"],
        },
        {
          title: "IP Finance, TIPS & Policy Funding",
          desc: "Structuring IP-backed loans, guarantees, government R&D grants, TIPS programs, and private investment readiness.",
          tags: ["IP Financing", "TIPS Program", "R&D Grants", "IR Advisory"],
        },
        {
          title: "Valuation & Corporate Certifications",
          desc: "Guiding technology valuation, TCB assessments, venture certifications, and R&D center establishment.",
          tags: ["Certifications", "Tech Valuation", "Growth Planning", "Credit Strength"],
        },
        {
          title: "End-to-End Commercialization",
          desc: "Seamless advisory spanning early structuring, certification, market entry, and global expansion.",
          tags: ["Growth Roadmap", "Business Model", "Global Entry", "Advisory"],
        },
      ],
    },
    highlights: {
      ko: [
        {
          title: "정부 지정 기술거래 · 컨설팅 기관",
          desc: "산업통상부·중기부·기술보증기금·KIAT 지정 및 금융기관 기술이전 자문기관으로 검증된 공신력을 갖추었습니다.",
        },
        {
          title: "권리화부터 자금 조달까지 한 팀",
          desc: "국제특허법률사무소 미래연과 유기적으로 연결되어 특허 전략과 자금 전략이 끊어지지 않습니다.",
        },
        {
          title: "교육 · 전문 컨설팅 확장 기반",
          desc: "기업 실무자를 위한 IP 경영·기술사업화 교육 및 맞춤형 성장 컨설팅 영역으로 지속 확장하고 있습니다.",
        },
      ],
      en: [
        {
          title: "Government-Designated Credentials",
          desc: "Recognized by MOTIE, MSS, KOTEC, KIAT, and financial institutions as a trusted technology transfer advisor.",
        },
        {
          title: "Seamless IP-to-Capital Integration",
          desc: "Working alongside Mireyun Patent & Law Firm so IP filings directly unlock funding pathways.",
        },
        {
          title: "Expanding into Education & Advisory",
          desc: "Building scalable frameworks for IP management education and specialized corporate growth consulting.",
        },
      ],
    },
    snsChannels: [
      {
        name: "Instagram",
        desc: { ko: "사업화 인사이트 · 지원사업 안내", en: "Commercialization & Funding Feed" },
        status: { ko: "오픈 연계 예정", en: "Launching Soon" },
      },
      {
        name: "카카오톡 채널",
        desc: { ko: "정책자금 · 기술거래 상담", en: "Funding & Transfer Desk" },
        status: { ko: "연결 준비 중", en: "Preparing" },
      },
      {
        name: "WhatsApp · LINE",
        desc: { ko: "글로벌 사업화 · 파트너십", en: "Global Partnership Desk" },
        status: { ko: "연결 준비 중", en: "Preparing" },
      },
    ],
    consultationTopic: {
      ko: "기술사업화 · IP 금융 · 자금 상담",
      en: "Commercialization & IP Finance Inquiry",
    },
  },
  {
    slug: "dream",
    theme: {
      deep: "#5c1830",
      glow: "#c9527a",
      text: "#f5b4ca",
      surface: "#170b11",
      border: "rgba(201, 82, 122, 0.3)",
      image: "/v5/mirae-dream.jpg",
    },
    stepNo: "03",
    stepRole: {
      ko: "사회적 환원",
      en: "Give Back",
    },
    headlineKeyword: {
      ko: "사회공헌 · 나눔",
      en: "Social Impact",
    },
    oneLiner: {
      ko: "다음 세대의 꿈을 키우는 교육 · 멘토링 · 공익",
      en: "Education, mentoring, and support for the next generation",
    },
    briefTags: {
      ko: ["청소년 교육", "멘토링", "공익 나눔"],
      en: ["Education", "Mentoring", "Outreach"],
    },
    name: {
      ko: "사단법인 꿈을 키우는 세상",
      en: "Growing Dreams Association",
    },
    shortName: {
      ko: "꿈을 키우는 세상",
      en: "Growing Dreams",
    },
    role: {
      ko: "사회공헌 · 다음 세대",
      en: "Social Impact & Foundation",
    },
    tagline: {
      ko: "기술과 기업의 성장이 다음 세대의 꿈으로 이어지도록 나눕니다.",
      en: "Extending the light of innovation to nurture the dreams of the next generation.",
    },
    summary: {
      ko: "미래연 그룹이 추구하는 따뜻한 동행의 가치를 사회로 확장하는 공익 법인입니다. 교육·멘토링·문화 나눔을 통해 더 밝은 내일을 함께 만듭니다.",
      en: "The social impact pillar of Mireyun Group, sharing the warmth of innovation through education, mentoring, and community programs.",
    },
    mission: {
      ko: "기업과 전문가의 지식·경험·자원을 사회와 나누어, 청년과 청소년이 자신의 가능성을 발견하고 꿈을 키워갈 수 있는 토양을 만듭니다.",
      en: "Connecting corporate expertise and community goodwill so young people can discover their potential and grow their dreams.",
    },
    keyPoints: {
      ko: ["다음 세대 꿈·진로 지원", "지식·멘토링 나눔", "교육·문화 공익 프로그램", "사회공헌 파트너십"],
      en: ["Next-Gen Support", "Knowledge Mentoring", "Education & Culture", "CSR Partnerships"],
    },
    services: {
      ko: [
        {
          title: "다음 세대 교육 · 진로 멘토링",
          desc: "미래 세대가 창의적 사고와 도전 정신을 기를 수 있도록 전문가 멘토링과 체험형 교육 프로그램을 운영합니다.",
          tags: ["청년·청소년", "창의 교육", "진로 멘토링", "발명 소양"],
        },
        {
          title: "지역사회 문화 · 나눔 활동",
          desc: "소외된 이웃과 지역사회에 실질적인 온기를 전하는 지속 가능한 공익 캠페인과 후원을 이어갑니다.",
          tags: ["지역사회 동행", "정기 나눔", "문화 지원", "공익 캠페인"],
        },
        {
          title: "기업·전문가 사회공헌 연대",
          desc: "미래연 그룹과 파트너 기업, 전문가 네트워크가 함께 참여하는 선순환형 사회공헌 생태계를 넓혀갑니다.",
          tags: ["파트너십", "재능 기부", "ESG 연계", "함께하는 성장"],
        },
      ],
      en: [
        {
          title: "Next-Gen Education & Mentoring",
          desc: "Empowering youth and young innovators through hands-on workshops and mentorship from seasoned experts.",
          tags: ["Youth Growth", "Creative Learning", "Career Mentoring", "Innovation"],
        },
        {
          title: "Community & Cultural Outreach",
          desc: "Running sustained public-interest campaigns and cultural programs bringing warmth to local communities.",
          tags: ["Community Care", "Ongoing Giving", "Cultural Programs", "Public Impact"],
        },
        {
          title: "Partner & Expert CSR Alliance",
          desc: "Building a virtuous social-impact ecosystem alongside Mireyun Group partners and pro-bono professionals.",
          tags: ["Partnerships", "Pro-Bono", "ESG Alignment", "Shared Growth"],
        },
      ],
    },
    highlights: {
      ko: [
        {
          title: "그룹 철학의 사회적 실천",
          desc: "'태양처럼 빛나도록, 그림자처럼 늘 곁에서'라는 그룹의 신념을 기업의 성장을 넘어 사회 전체로 확장합니다.",
        },
        {
          title: "지속 가능한 동행",
          desc: "단발성 기부를 넘어 교육과 멘토링으로 스스로 설 수 있는 힘을 기르는 데 집중합니다.",
        },
        {
          title: "열린 참여 플랫폼",
          desc: "후원자, 멘토, 파트너 기업 누구나 선한 영향력에 동참할 수 있는 투명한 소통 창구를 준비하고 있습니다.",
        },
      ],
      en: [
        {
          title: "Group Philosophy in Action",
          desc: "Living out 'Shine like the Sun, Stand beside like a Shadow' beyond business into society.",
        },
        {
          title: "Lasting Companionship",
          desc: "Focusing on education and mentoring that build lasting self-reliance rather than one-off charity.",
        },
        {
          title: "Open Civic Platform",
          desc: "Preparing transparent channels where supporters, mentors, and partner firms can join our mission.",
        },
      ],
    },
    snsChannels: [
      {
        name: "Instagram",
        desc: { ko: "공익 활동 · 나눔 이야기", en: "Impact Stories & Outreach" },
        status: { ko: "오픈 연계 예정", en: "Launching Soon" },
      },
      {
        name: "카카오톡 채널",
        desc: { ko: "후원 · 참여 문의", en: "Support & Participation" },
        status: { ko: "연결 준비 중", en: "Preparing" },
      },
      {
        name: "활동 소식",
        desc: { ko: "정기 프로그램 · 공지", en: "Programs & Notices" },
        status: { ko: "콘텐츠 준비 중", en: "Preparing" },
      },
    ],
    consultationTopic: {
      ko: "사회공헌 · 후원 · 협력 문의",
      en: "Social Impact & Partnership Inquiry",
    },
  },
];

export function getAffiliate(slug: AffiliateSlug): AffiliateData {
  return affiliates.find((a) => a.slug === slug) ?? affiliates[0];
}

export const futureExpansion = {
  title: {
    ko: "교육과 전문 컨설팅으로 확장되는 미래연",
    en: "Expanding into Education & Specialized Consulting",
  },
  desc: {
    ko: "핵심 세 사업의 기반 위에서 기업 실무자와 창업가를 위한 IP 경영 교육 및 맞춤형 성장 컨설팅으로 자연스럽게 확장할 수 있도록 설계했습니다.",
    en: "Built on our three core pillars, designed to expand smoothly into IP management education and tailored growth consulting.",
  },
};
