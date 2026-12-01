import type { AffiliateSlug, Locale } from "./affiliates";

export type InsightScope = "group" | AffiliateSlug;

export type InsightItem = {
  id: string;
  scope: InsightScope;
  category: Record<Locale, string>;
  label: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  takeaways: Record<Locale, string[]>;
  tag: Record<Locale, string>;
};

/**
 * 지속적으로 업데이트할 수 있는 미래연 그룹 통합 인사이트 · 소식 데이터.
 * - 새 칼럼, IP 동향, 지원사업 안내, 공익 소식을 이 배열에 추가하면
 *   그룹 대표 홈페이지(/v5)와 각 법인 독립 페이지(/v5/ip · biz · dream)에 자동 반영됩니다.
 */
export const insights: InsightItem[] = [
  {
    id: "ip-claim-architecture",
    scope: "ip",
    category: { ko: "IP 인사이트", en: "IP Insight" },
    label: { ko: "국제특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    title: {
      ko: "투자 심사와 기술평가를 통과하는 강한 특허 청구항의 조건",
      en: "Structuring Defensible Patent Claims Built for Investor Diligence",
    },
    summary: {
      ko: "단순 등록을 목표로 한 명세서와 달리, TIPS·IP 금융·후속 투자 단계에서 기업 가치를 지키는 청구항 설계 전략을 정리합니다.",
      en: "Beyond basic registration: how claim architecture protects valuation across TIPS, IP finance, and venture diligence.",
    },
    takeaways: {
      ko: [
        "경쟁사의 회피 설계를 차단하는 핵심 구성요소 중심의 권리 범위 설정",
        "기술가치평가(TCB)와 투자 IR에서 직관적으로 설명되는 포트폴리오 계층화",
        "국내 출원 단계부터 PCT·주요국 진입을 고려한 해외 확장 명세서 설계",
      ],
      en: [
        "Drafting claim scope around core technical mechanisms to deter design-arounds",
        "Structuring tiered patent portfolios legible to TCB evaluators and VCs",
        "Preparing domestic specifications ready for PCT and global market entry",
      ],
    },
    tag: { ko: "특허 전략", en: "Patent Strategy" },
  },
  {
    id: "biz-ip-finance-roadmap",
    scope: "biz",
    category: { ko: "사업화 · IP 금융", en: "IP Finance" },
    label: { ko: "㈜솔투미래연", en: "Sol2 Mireyun" },
    title: {
      ko: "보유 특허 현황별 정책자금 · TIPS · IP 금융 연계 가이드",
      en: "Connecting Patent Assets to Policy Funding, TIPS, and IP Finance",
    },
    summary: {
      ko: "창업 초기부터 성장기까지, 기업이 보유한 지식재산권을 실질적인 운전자금과 R&D 재원으로 전환하는 단계별 접근법을 소개합니다.",
      en: "A practical stage-by-stage view on converting intellectual property into working capital, R&D grants, and growth funding.",
    },
    takeaways: {
      ko: [
        "출원 전·등록 후 보유 특허 단계에 맞춘 보증·담보·투자 연계 포인트 진단",
        "대학·연구기관 유망 기술이전(도입)을 통한 단기간 핵심 기술력 및 인증 확보",
        "기업부설연구소·벤처·이노비즈 인증과 기술평가 대응의 유기적 연결",
      ],
      en: [
        "Matching patent maturity stages to guarantees, IP-backed loans, and equity",
        "Accelerating core capability via university and public-lab tech transfer",
        "Aligning corporate certifications and valuation milestones with funding cycles",
      ],
    },
    tag: { ko: "자금 전략", en: "Funding Guide" },
  },
  {
    id: "ip-patent-map-rnd",
    scope: "ip",
    category: { ko: "특허맵 · IP-R&D", en: "Patent Landscape" },
    label: { ko: "국제특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    title: {
      ko: "R&D 착수 전 특허맵 분석이 연구개발 리스크를 줄이는 방식",
      en: "How Pre-R&D Patent Mapping Reduces Technical and Legal Risk",
    },
    summary: {
      ko: "거시·미시 특허 동향 분석으로 침해 장벽을 사전에 확인하고, 선점 가능한 공백 기술 영역을 도출하는 실무 프레임워크를 다룹니다.",
      en: "Using macro and micro patent intelligence to clear infringement barriers early and capture high-value white spaces.",
    },
    takeaways: {
      ko: [
        "글로벌 선도 기업의 장벽 특허 분포 및 권리 만료·무효 가능성 사전 파악",
        "소재·전자·환경 등 산업 특성에 맞춘 핵심 공백 기술(White Space) 발굴",
        "R&D 과제 제안서와 후속 핵심 특허 출원을 하나로 잇는 IP-R&D 기획",
      ],
      en: [
        "Identifying blocking patents and freedom-to-operate risks before R&D spend",
        "Pinpointing white-space opportunities across materials, electronics, and clean tech",
        "Linking R&D grant proposals directly to next-generation core patent filings",
      ],
    },
    tag: { ko: "IP-R&D", en: "IP-R&D" },
  },
  {
    id: "group-gateway-launch",
    scope: "group",
    category: { ko: "그룹 소식", en: "Group News" },
    label: { ko: "미래연 그룹", en: "Mireyun Group" },
    title: {
      ko: "미래연 그룹 대표 홈페이지 및 3개 사업별 독립 채널 개편 안내",
      en: "Introducing Mireyun Group Gateway and Three Dedicated Brand Sites",
    },
    summary: {
      ko: "권리화, 기술사업화·IP 금융, 사회공헌의 세 축을 하나의 철학 아래 연결하고 국내외 고객과의 소통 채널을 확장합니다.",
      en: "Uniting IP protection, commercialization & finance, and social impact under one philosophy with expanded global channels.",
    },
    takeaways: {
      ko: [
        "그룹 대표 홈페이지를 중심으로 3개 법인 독립 웹사이트 새 탭 연결 구조 구축",
        "한국어·영어(KR/EN) 다국어 지원 및 글로벌 메신저(WhatsApp·LINE) 상담 확장",
        "최신 수행 사례와 IP·사업화 인사이트를 지속적으로 공유하는 열린 아카이브 운영",
      ],
      en: [
        "Launching a unified corporate gateway linked to three independent brand portals",
        "Full KR/EN bilingual experience with expanded Instagram, Kakao, WhatsApp, and LINE desks",
        "Continuously updated archive sharing practical IP insights and commercialization stories",
      ],
    },
    tag: { ko: "공지", en: "Announcement" },
  },
  {
    id: "dream-next-gen-mentoring",
    scope: "dream",
    category: { ko: "사회공헌", en: "Social Impact" },
    label: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams" },
    title: {
      ko: "기술과 전문가의 지식이 다음 세대의 꿈으로 이어지는 멘토링 동행",
      en: "Mentoring the Next Generation Through Shared Knowledge and Care",
    },
    summary: {
      ko: "변리사·연구원·기업가 네트워크가 청소년과 청년의 진로 탐색과 창의적 발명 교육을 지원하는 공익 프로그램을 준비하고 있습니다.",
      en: "Connecting patent attorneys, engineers, and entrepreneurs with youth for creative learning and career mentorship.",
    },
    takeaways: {
      ko: [
        "청소년·청년 대상 창의 발명 소양 및 진로 탐색 멘토링 프로그램 운영",
        "파트너 기업과 전문가가 함께 참여하는 지속 가능한 지역사회 나눔 연대",
        "후원·재능기부 참여자를 위한 투명한 활동 소식 및 소통 창구 확대",
      ],
      en: [
        "Hands-on creative thinking and career mentoring programs for students and youth",
        "Long-term community impact built alongside partner firms and professionals",
        "Transparent updates and open participation channels for mentors and sponsors",
      ],
    },
    tag: { ko: "나눔 · 교육", en: "Education" },
  },
];

export type IndustryDomain = {
  code: string;
  name: Record<Locale, string>;
  desc: Record<Locale, string>;
  keywords: Record<Locale, string[]>;
};

/**
 * 국제특허법률사무소 미래연(/v5/ip) 전용 기술 · 산업별 전문 분야.
 * 리앤목특허법인의 산업별 전문성 IA를 참고하되, 미래연 대표 변리사의 전자·공학 박사·전직 심사관 경력 및
 * 실제 수행이력(소재·섬유·ICT·환경·바이오 등)에 맞춰 정교하게 구성했습니다.
 */
export const ipIndustryDomains: IndustryDomain[] = [
  {
    code: "01",
    name: { ko: "전자 · 반도체 · 디스플레이", en: "Electronics, Semiconductors & Display" },
    desc: {
      ko: "회로·센서·임베디드 시스템부터 차세대 반도체 공정 및 디스플레이 소자까지 핵심 원천특허를 정밀하게 권리화합니다.",
      en: "Precision patent protection across circuits, sensors, embedded systems, semiconductors, and display architectures.",
    },
    keywords: {
      ko: ["반도체 소자", "센서·제어", "디스플레이", "가전·하드웨어"],
      en: ["Semiconductors", "Sensors", "Display", "Hardware"],
    },
  },
  {
    code: "02",
    name: { ko: "AI · 소프트웨어 · ICT 플랫폼", en: "AI, Software & ICT Platforms" },
    desc: {
      ko: "인공지능 알고리즘, 데이터 처리, 디지털 헬스·핀테크·BM 특허 등 심사 기준 변화가 빠른 SW 영역의 등록 가능성을 극대화합니다.",
      en: "Maximizing patentability across AI models, data pipelines, cloud systems, and software business methods.",
    },
    keywords: {
      ko: ["AI 알고리즘", "데이터·클라우드", "BM 특허", "보안·네트워크"],
      en: ["AI Models", "Data & Cloud", "BM Patents", "Security"],
    },
  },
  {
    code: "03",
    name: { ko: "소재 · 섬유 · 화학 · 나노", en: "Advanced Materials, Textiles & Chemistry" },
    desc: {
      ko: "스마트 의류·기능성 섬유, 복합 소재, 고분자·표면처리 등 물성과 제조 공정을 아우르는 강한 권리망을 설계합니다.",
      en: "Protecting functional textiles, smart wearables, polymers, coatings, and proprietary manufacturing processes.",
    },
    keywords: {
      ko: ["스마트 섬유", "기능성 소재", "고분자·화학", "제조 공정"],
      en: ["Smart Textiles", "Materials", "Polymers", "Processes"],
    },
  },
  {
    code: "04",
    name: { ko: "기계 · 로봇 · 모빌리티", en: "Mechanics, Robotics & Mobility" },
    desc: {
      ko: "정밀 기구, 자동화 설비, 로봇 제어 및 친환경 모빌리티 부품의 구조적 차별점을 도면과 청구항으로 견고히 보호합니다.",
      en: "Defending mechanical assemblies, industrial automation, robotics, and next-generation mobility components.",
    },
    keywords: {
      ko: ["정밀 기구", "로봇·자동화", "모빌리티", "생산 설비"],
      en: ["Precision Mechanics", "Robotics", "Mobility", "Automation"],
    },
  },
  {
    code: "05",
    name: { ko: "환경 · 에너지 · 재난안전", en: "Clean Tech, Energy & Safety Systems" },
    desc: {
      ko: "홍수·재난 예측, 수처리, 신재생에너지 및 탄소저감 기술의 공공 R&D 연계와 기술사업화를 함께 지원합니다.",
      en: "Supporting climate resilience, disaster mitigation, water systems, and clean energy from R&D to deployment.",
    },
    keywords: {
      ko: ["재난·안전", "친환경·ESG", "에너지 효율", "공공 R&D"],
      en: ["Disaster Safety", "Clean Tech", "Energy", "Public R&D"],
    },
  },
  {
    code: "06",
    name: { ko: "바이오 · 헬스케어 · 의료기기", en: "Bio, Healthcare & Medical Devices" },
    desc: {
      ko: "진단·치료 기기, 디지털 헬스케어, 기능성 바이오 기술의 국내외 출원 및 규제·사업화 단계별 IP 전략을 제시합니다.",
      en: "Strategic IP filings and commercialization roadmaps for diagnostics, medical devices, and digital health.",
    },
    keywords: {
      ko: ["의료기기", "디지털 헬스", "바이오 소재", "해외 PCT"],
      en: ["MedTech", "Digital Health", "Bio Materials", "Global PCT"],
    },
  },
];
