/**
 * ㈜솔투미래연 — 회사 정보 · 메뉴 · 인사말 · 회사 개요 · 관계사 · 협력 기관 · 유의 문구
 *
 * 출처
 *  - 「미래연 Group 회사 소개서.pptx」 7쪽(조직 및 Network), 기존 사이트 sol2mireyun.com → `src/content/{ceo,site}.ts`
 *  - 「통합 사업계획서 확장본.pptx」 17장(운영 리스크) → 유의 문구
 *  - 메뉴는 "회사가 하는 일" 이름으로만 짓는다 (도표 제목 · 질문 · 구호를 메뉴로 쓰지 않는다)
 *  - 미션 · 비전 문장은 초린님 시안(sol2mireyun-backup.pages.dev/v7-biz/about)의 제안 문구를 다듬은 것 (클라이언트 확인 필요)
 *
 * 확인 필요(AGENTS.md 참고): 설립연도(초린님 시안은 2009년 — 우리 자료에서는 확인 안 됨), 영문 법인명, 공개 가능한 수행 사례
 */
import type { BizPage, T } from "../i18n";

export const company = {
  name: { ko: "㈜솔투미래연", en: "SOL2 MIREYUN Co., Ltd." } satisfies T,
  slogan: { ko: "기술을 {b}가치로{/b},\n가치를 {b}성장으로{/b}.", en: "Technology into {b}value{/b},\nvalue into {b}growth{/b}." } satisfies T,
};

export type NavItem = { label: T; page: BizPage; sub: Array<{ label: T; hash: string }> };

export const nav: NavItem[] = [
  {
    label: { ko: "회사소개", en: "Company" },
    page: "about",
    sub: [
      { label: { ko: "대표 인사말", en: "CEO message" }, hash: "greeting" },
      { label: { ko: "회사 개요", en: "Overview" }, hash: "overview" },
      { label: { ko: "관계사", en: "Affiliates" }, hash: "group" },
      { label: { ko: "지정·협력기관", en: "Partners" }, hash: "partners" },
      { label: { ko: "오시는 길", en: "Location" }, hash: "location" },
    ],
  },
  {
    label: { ko: "IP금융", en: "IP finance" },
    page: "finance",
    sub: [
      { label: { ko: "정책자금 융자·보증", en: "Loans & guarantees" }, hash: "loan" },
      { label: { ko: "정부지원사업", en: "Government grants" }, hash: "grant" },
      { label: { ko: "IP담보·가치평가", en: "IP-backed loans" }, hash: "ip-loan" },
      { label: { ko: "투자유치", en: "Investment" }, hash: "invest" },
      { label: { ko: "기술이전 연계자금", en: "Transfer funding" }, hash: "transfer" },
    ],
  },
  {
    label: { ko: "기술거래·사업화", en: "Tech transfer" },
    page: "technology",
    sub: [
      { label: { ko: "기술이전 중개", en: "Brokerage" }, hash: "brokerage" },
      { label: { ko: "기술마케팅", en: "Tech marketing" }, hash: "marketing" },
      { label: { ko: "기술소개서(SMK)", en: "Technology briefs" }, hash: "smk" },
      { label: { ko: "사업화 전략 수립", en: "Commercialization" }, hash: "strategy" },
      { label: { ko: "산학협력", en: "University programs" }, hash: "university" },
    ],
  },
  {
    label: { ko: "기업인증·연구소", en: "Certification" },
    page: "growth",
    sub: [
      { label: { ko: "기업인증 취득", en: "Certifications" }, hash: "certification" },
      { label: { ko: "기업부설연구소 설립", en: "R&D center" }, hash: "lab" },
      { label: { ko: "연구소기업 설립", en: "Research spin-off" }, hash: "research-company" },
      { label: { ko: "세제 혜택", en: "Tax benefits" }, hash: "tax" },
    ],
  },
  {
    label: { ko: "수행실적", en: "Track record" },
    page: "results",
    sub: [
      { label: { ko: "IP 컨설팅", en: "IP consulting" }, hash: "consulting" },
      { label: { ko: "사업화 컨설팅", en: "Commercialization" }, hash: "commercial" },
      { label: { ko: "특허맵·기술조사", en: "Patent research" }, hash: "research" },
    ],
  },
  {
    label: { ko: "고객지원", en: "Support" },
    page: "contact",
    sub: [
      { label: { ko: "온라인 상담", en: "Contact form" }, hash: "form" },
      { label: { ko: "컨설팅 절차", en: "Process" }, hash: "process" },
      { label: { ko: "자주 묻는 질문", en: "FAQ" }, hash: "faq" },
      { label: { ko: "기업 사전진단", en: "Company check" }, hash: "diagnosis" },
    ],
  },
];

/**
 * 대표 인사말 — 공개된 경력(대우전자 · 특허청 · 변리사)과 회사가 하는 일만으로 쓴 초안.
 * 정식 오픈 전 조경화 대표의 확인 · 수정이 필요하다.
 */
export const greeting = {
  title: { ko: "대표 인사말", en: "CEO message" } satisfies T,
  headline: { ko: "기업의 기술이\n자금과 사업으로 이어지도록\n함께하겠습니다.", en: "Turning your technology\ninto funding and business." } satisfies T,
  body: {
    ko: [
      "㈜솔투미래연 홈페이지를 방문해 주셔서 감사합니다.",
      "솔투미래연은 기업이 보유한 특허와 기술을 바탕으로 자금 조달, 기술거래, 기업인증을 지원하는 기술사업화 컨설팅 회사입니다.",
      "저는 대우전자 전략연구소에서 반도체와 디스플레이를 연구했고, 이후 특허청 심사관으로 근무했습니다. 기술을 개발하는 일과 심사하는 일을 모두 경험한 만큼, 기업의 기술을 정확히 이해하는 것에서 컨설팅을 시작하고 있습니다.",
      "국제특허법률사무소 미래연과 한 그룹으로 일하고 있어 특허 출원부터 자금 신청, 기술이전까지 한 곳에서 상담하실 수 있습니다. 기업의 규모와 단계에 맞는 방법을 제안하고, 신청과 사후관리까지 책임 있게 지원하겠습니다.",
      "감사합니다.",
    ],
    en: [
      "Thank you for visiting SOL2 MIREYUN.",
      "We are a technology commercialization consultancy. We help companies raise funds, trade technology and obtain certifications on the strength of the patents and technology they hold.",
      "I researched semiconductors and displays at Daewoo Electronics and later served as a patent examiner at the Korean Intellectual Property Office. Having both built and examined technology, I begin every project by understanding yours.",
      "Because we work in the same group as Mireyun Patent & Law, you can discuss patent filing, funding and licensing in one place. We will propose an approach that suits your size and stage, and support you through application and follow-up.",
      "Thank you.",
    ],
  } satisfies T<string[]>,
  sign: { ko: "㈜솔투미래연 대표", en: "CEO, SOL2 MIREYUN Co., Ltd." } satisfies T,
  career: { ko: "주요 경력", en: "Career" } satisfies T,
};

/** 회사 개요 — 설립연도 · 연혁은 자료가 없어 싣지 않는다(클라이언트 확인 후 행 추가) */
export const overview = {
  title: { ko: "회사 개요", en: "Company overview" } satisfies T,
  rows: [
    { k: { ko: "회사명", en: "Company" }, v: { ko: "㈜솔투미래연", en: "SOL2 MIREYUN Co., Ltd." } },
    { k: { ko: "대표", en: "CEO" }, v: { ko: "조경화", en: "Kyunghwa Cho" } },
    {
      k: { ko: "사업 분야", en: "Business" },
      v: { ko: "IP금융, 기술거래·기술사업화, 기업인증·연구소 설립 컨설팅", en: "IP finance, technology transfer and commercialization, certification and R&D center consulting" },
    },
    {
      k: { ko: "전문 인력", en: "Professionals" },
      v: {
        ko: "변리사, 기술사, 기술거래사, 기술가치평가사, 지식재산분석사",
        en: "Patent attorneys, professional engineers, technology transaction agents, valuation and IP analysts",
      },
    },
    { k: { ko: "소속", en: "Group" }, v: { ko: "미래연 그룹", en: "SOL2 MIREYUN Group" } },
  ] satisfies Array<{ k: T; v: T }>,
  mission: [
    {
      head: { ko: "미션", en: "Mission" },
      body: { ko: "기업이 가진 기술의 가능성을 경제적 가치로 연결합니다.", en: "Connect the potential of a company’s technology to economic value." },
    },
    {
      head: { ko: "비전", en: "Vision" },
      body: { ko: "기술과 자본, 기업을 잇는 기술사업화 전문기업", en: "A commercialization specialist linking technology, capital and companies" },
    },
  ] satisfies Array<{ head: T; body: T }>,
};

/** 관계사 — 미래연 그룹 세 법인 */
export const affiliates: Array<{ id: "ip" | "biz" | "dream"; name: T; field: T; body: T }> = [
  {
    id: "ip",
    name: { ko: "국제특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    field: { ko: "특허·상표·디자인", en: "Patents, trademarks, designs" },
    body: { ko: "선행기술조사, 국내외 출원, 심판·분쟁 대응", en: "Prior art search, filing in Korea and abroad, trials and disputes" },
  },
  {
    id: "biz",
    name: { ko: "㈜솔투미래연", en: "SOL2 MIREYUN Co., Ltd." },
    field: { ko: "기술사업화·IP금융", en: "Commercialization & IP finance" },
    body: { ko: "자금 조달, 기술거래, 기업인증·연구소 설립 컨설팅", en: "Funding, technology transfer, certification and R&D center consulting" },
  },
  {
    id: "dream",
    name: { ko: "(사)꿈을 키우는 세상", en: "Growing Dreams Association" },
    field: { ko: "문화예술교육·사회공헌", en: "Arts education & social contribution" },
    body: { ko: "청소년 문화예술교육, 공연 기획, 지역 나눔 활동", en: "Arts education for young people, performances, community work" },
  },
];

export const ceoCopy = {
  name: { ko: "조경화", en: "Kyunghwa Cho" } satisfies T,
  role: { ko: "㈜솔투미래연 대표", en: "CEO, SOL2 MIREYUN Co., Ltd." } satisfies T,
  path: [
    {
      period: { ko: "1987–1997", en: "1987–1997" },
      title: { ko: "대우전자 전략연구소 책임연구원", en: "Senior Researcher, Daewoo Electronics Strategy Lab" },
      note: { ko: "반도체·디스플레이 연구", en: "Semiconductors and displays" },
    },
    {
      period: { ko: "1997–2004", en: "1997–2004" },
      title: { ko: "특허청 심사관·중소기업전략자문 사무관", en: "Patent Examiner, Korean Intellectual Property Office" },
      note: { ko: "영상·LCD·OLED·3D 디스플레이 심사", en: "Imaging, LCD, OLED and 3D displays" },
    },
    {
      period: { ko: "현재", en: "Today" },
      title: { ko: "㈜솔투미래연·국제특허법률사무소 미래연 대표", en: "CEO of SOL2 MIREYUN and Mireyun Patent & Law" },
      note: {
        ko: "공학박사, 법학석사, 변리사, 기술거래사, 기업평가사",
        en: "Ph.D. in engineering and LL.M. Patent attorney, technology transaction agent, valuation analyst",
      },
    },
  ] satisfies Array<{ period: T; title: T; note: T }>,
  advisoryLabel: { ko: "자문·위촉", en: "Advisory roles" } satisfies T,
  advisory: {
    ko: ["기술신용보증기금 자문위원", "산업통상자원부 사업화 자문 서비스 지정 전문기관", "KIAT IP 사업화 컨설팅 인증 전문기관", "테크노파크·지식재산센터 기술평가 자문"],
    en: [
      "Advisory member, Korea Technology Finance Corporation",
      "Designated institution, government commercialization advisory program",
      "Certified IP commercialization consultant, KIAT",
      "Technology valuation adviser to Techno Parks and IP Centers",
    ],
  } satisfies T<string[]>,
};

/** 회사 소개서 7쪽 「정부 및 금융기관」 */
export const network: Array<{ name: T; role: T; items: T<string[]> }> = [
  {
    name: { ko: "강소특구", en: "Regional innopolis zones" },
    role: { ko: "연구소기업 설립, 특구 지원사업", en: "Research spin-offs, zone programs" },
    items: {
      ko: ["청주", "천안·아산", "인천", "창원", "군산", "광주", "부산", "춘천"],
      en: ["Cheongju", "Cheonan–Asan", "Incheon", "Changwon", "Gunsan", "Gwangju", "Busan", "Chuncheon"],
    },
  },
  {
    name: { ko: "기술보증기금 기술혁신센터", en: "KOTEC Technology Innovation Centers" },
    role: { ko: "기술이전 사업화 자금, 기술보증", en: "Transfer funding, guarantees" },
    items: { ko: ["경기", "서울동부", "서울서부", "인천", "대덕"], en: ["Gyeonggi", "Seoul East", "Seoul West", "Incheon", "Daedeok"] },
  },
  {
    name: { ko: "은행", en: "Banks" },
    role: { ko: "IP담보대출, 시설자금", en: "IP-backed loans, facility loans" },
    items: { ko: ["우리은행", "IBK기업은행", "하나은행", "KB국민은행"], en: ["Woori", "IBK", "Hana", "KB Kookmin"] },
  },
];

export const credentials: Array<{ kind: T; text: T }> = [
  { kind: { ko: "지정", en: "Designated" }, text: { ko: "산업통상부 지정\n기술거래기관", en: "Technology transaction agency, Ministry of Trade, Industry and Resources" } },
  { kind: { ko: "지정", en: "Designated" }, text: { ko: "중소벤처기업부·기술보증기금\n민간기술거래기관", en: "Private technology transaction agency, Ministry of SMEs and KOTEC" } },
  { kind: { ko: "선정", en: "Selected" }, text: { ko: "KIAT IP사업화\n컨설팅 협력업체", en: "IP commercialization consulting partner, KIAT" } },
  { kind: { ko: "자문", en: "Advisory" }, text: { ko: "금융기관\n기술이전 자문기관", en: "Technology transfer adviser to financial institutions" } },
];

export const notices: T<string[]> = {
  ko: [
    "자금 선정과 대출·보증 승인은 해당 기관이 결정하며, 솔투미래연은 결과를 보장하지 않습니다.",
    "특허 출원·심판 등 대리 업무는 국제특허법률사무소 미래연의 변리사가 수행합니다.",
    "공개하지 않은 기술의 상세 내용은 신청서에 기재하지 마시고 상담 과정에서 전달해 주세요.",
  ],
  en: [
    "Funding, loan and guarantee decisions rest with each institution. We do not guarantee outcomes.",
    "Patent filing and other representation are carried out by the attorneys of Mireyun Patent & Law.",
    "Please keep undisclosed technical details out of the form and share them only during consultation.",
  ],
};

export const location = {
  // 주의: 동 이름 · 번지 · 한글 건물명은 쓰지 않는다 (scripts/deploy-draft.mjs 연락처 점검에 걸림)
  addressEn: "Gangnam-gu, Seoul",
  address: { ko: "주소", en: "Address" } satisfies T,
  phone: { ko: "전화", en: "Phone" } satisfies T,
  fax: { ko: "팩스", en: "Fax" } satisfies T,
  email: { ko: "이메일", en: "Email" } satisfies T,
};
