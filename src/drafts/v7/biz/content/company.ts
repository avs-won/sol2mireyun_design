/**
 * ㈜솔투미래연 — 회사 정보 · 메뉴 · 그룹 안의 역할 · 협력 기관 · 유의 문구
 *
 * 출처
 *  - 「미래연 Group 회사 소개서.pptx」 7쪽(조직 및 Network), 기존 사이트 sol2mireyun.com → `src/content/{ceo,site}.ts`
 *  - 「통합 사업계획서 확장본.pptx」 17장(운영 리스크) → 유의 문구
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
    label: { ko: "회사 소개", en: "Company" },
    page: "about",
    sub: [
      { label: { ko: "미션 · 비전", en: "Mission & vision" }, hash: "mission" },
      { label: { ko: "그룹 안의 역할", en: "Our role in the group" }, hash: "group" },
      { label: { ko: "대표 소개", en: "Leadership" }, hash: "ceo" },
      { label: { ko: "협력 네트워크", en: "Network" }, hash: "network" },
      { label: { ko: "오시는 길", en: "Location" }, hash: "location" },
    ],
  },
  {
    label: { ko: "IP 금융", en: "IP finance" },
    page: "finance",
    sub: [
      { label: { ko: "자금 5종 비교", en: "Five types of funding" }, hash: "funding" },
      { label: { ko: "기술이전 자금 로드맵", en: "Technology transfer roadmap" }, hash: "transfer" },
      { label: { ko: "준비 자료", en: "What to prepare" }, hash: "prepare" },
    ],
  },
  {
    label: { ko: "기술사업화", en: "Commercialization" },
    page: "technology",
    sub: [
      { label: { ko: "수요 기업 발굴", en: "Finding buyers" }, hash: "marketing" },
      { label: { ko: "기술소개서(SMK)", en: "Technology brief (SMK)" }, hash: "smk" },
      { label: { ko: "사업화 경로", en: "Routes to market" }, hash: "routes" },
      { label: { ko: "산학 과제", en: "University programs" }, hash: "programs" },
    ],
  },
  {
    label: { ko: "기업성장", en: "Corporate growth" },
    page: "growth",
    sub: [
      { label: { ko: "기업 인증 · 연구조직", en: "Certifications & R&D units" }, hash: "certification" },
      { label: { ko: "연구소기업", en: "Research institute company" }, hash: "research-company" },
      { label: { ko: "세금 감면 기간", en: "Tax relief timeline" }, hash: "tax" },
    ],
  },
  {
    label: { ko: "진단 · 상담", en: "Check & contact" },
    page: "contact",
    sub: [
      { label: { ko: "기업 사전진단", en: "Company check" }, hash: "diagnosis" },
      { label: { ko: "상담 신청", en: "Request form" }, hash: "form" },
      { label: { ko: "진행 순서", en: "How it works" }, hash: "process" },
    ],
  },
];

export const mission: { statement: T; items: Array<{ head: T; body: T }> } = {
  statement: {
    ko: "특허증은 서랍 안에서 자금이 되지 않습니다. 솔투미래연은 기술의 가능성을 기업의 경제적 가치로 바꾸는 일을 합니다. 맞는 자금을 찾고, 필요한 인증을 갖추고, 기술을 쓸 회사를 만나는 데까지 함께합니다.",
    en: "A patent certificate raises no capital sitting in a drawer. We turn the potential of technology into economic value: finding the right funding, securing the certifications it needs, and meeting the companies that will use it.",
  },
  items: [
    {
      head: { ko: "미션", en: "Mission" },
      body: { ko: "기술의 가능성을 기업의 경제적 가치로 연결합니다.", en: "Connect the potential of technology to real economic value for companies." },
    },
    {
      head: { ko: "비전", en: "Vision" },
      body: { ko: "기술과 자본, 기업을 잇는 기업성장 전문기업이 되겠습니다.", en: "To be the growth specialist that links technology, capital and companies." },
    },
    {
      head: { ko: "일하는 방식", en: "How we work" },
      body: {
        ko: "회사의 기술과 회계, 조직을 먼저 이해하고 바로 할 수 있는 다음 단계부터 시작합니다.",
        en: "We first understand your technology, accounts and team, then start with the next step you can take now.",
      },
    },
  ],
};

/** 그룹 안에서 권리 → 자금 · 사업 → 사회로 이어지는 흐름 */
export const groupFlow: Array<{ id: "ip" | "biz" | "dream"; name: T; verb: T; body: T }> = [
  {
    id: "ip",
    name: { ko: "국제특허법률사무소 미래연", en: "Mireyun Patent & Law" },
    verb: { ko: "기술을 권리로", en: "Technology into rights" },
    body: { ko: "선행기술조사, 출원, 분쟁 대응은 특허법률사무소의 변리사가 맡습니다.", en: "Patent attorneys handle prior art search, filing and disputes." },
  },
  {
    id: "biz",
    name: { ko: "㈜솔투미래연", en: "SOL2 MIREYUN Co., Ltd." },
    verb: { ko: "권리를 자금과 사업으로", en: "Rights into capital and business" },
    body: {
      ko: "그 권리를 근거로 자금을 찾고, 인증과 기술이전, 수요 기업 발굴로 이어 갑니다.",
      en: "We use those rights to find funding, certifications, licensing deals and buyers.",
    },
  },
  {
    id: "dream",
    name: { ko: "(사)꿈을 키우는 세상", en: "Growing Dreams Association" },
    verb: { ko: "성장을 다시 사회로", en: "Growth back into society" },
    body: { ko: "그룹이 만든 가치를 문화예술교육과 나눔으로 다음 세대에 돌려줍니다.", en: "The value we create returns to the next generation through arts education." },
  },
];

export const ceoCopy = {
  name: { ko: "조경화", en: "Kyunghwa Cho" } satisfies T,
  role: { ko: "㈜솔투미래연 대표", en: "CEO, SOL2 MIREYUN Co., Ltd." } satisfies T,
  statement: {
    ko: "연구원으로 기술을 만들고,\n심사관으로 기술을 가려냈습니다.\n지금은 {b}그 기술이 회사의 자금이 되는 길{/b}을 설계합니다.",
    en: "First a researcher who built technology,\nthen an examiner who judged it.\nNow {b}designing how it becomes capital{/b}.",
  } satisfies T,
  path: [
    {
      period: { ko: "1987–1997", en: "1987–1997" },
      title: { ko: "대우전자 전략연구소 책임연구원", en: "Senior Researcher, Daewoo Electronics Strategy Lab" },
      note: { ko: "반도체 · 디스플레이 연구", en: "Semiconductors and displays" },
    },
    {
      period: { ko: "1997–2004", en: "1997–2004" },
      title: { ko: "특허청 심사관 · 중소기업전략자문 사무관", en: "Patent Examiner, Korean Intellectual Property Office" },
      note: { ko: "영상 · LCD · OLED · 3D 디스플레이 심사", en: "Imaging, LCD, OLED and 3D displays" },
    },
    {
      period: { ko: "현재", en: "Today" },
      title: { ko: "㈜솔투미래연 · 국제특허법률사무소 미래연 대표", en: "CEO of SOL2 MIREYUN and Mireyun Patent & Law" },
      note: {
        ko: "공학박사, 법학석사, 변리사, 기술거래사, 기업평가사",
        en: "Ph.D. in engineering and LL.M. Patent attorney, technology transaction agent, valuation analyst",
      },
    },
  ] satisfies Array<{ period: T; title: T; note: T }>,
  advisoryLabel: { ko: "자문 · 지정", en: "Advisory roles" } satisfies T,
  advisory: {
    ko: ["기술신용보증기금 자문위원", "산업통상자원부 사업화 자문 서비스 지정 전문기관", "KIAT IP 사업화 컨설팅 인증 전문기관", "테크노파크 · 지식재산센터 기술평가 자문"],
    en: [
      "Advisory member, Korea Technology Finance Corporation",
      "Designated institution, MOTIE commercialization advisory program",
      "Certified IP commercialization consultant, KIAT",
      "Technology valuation adviser to Techno Parks and IP Centers",
    ],
  } satisfies T<string[]>,
};

/** 회사 소개서 7쪽 「정부 및 금융기관」 */
export const network: Array<{ name: T; role: T; items: T<string[]> }> = [
  {
    name: { ko: "강소특구", en: "Regional innopolis zones" },
    role: { ko: "연구소기업 설립과 특구 지원 사업을 연결합니다.", en: "For research institute companies and zone programs." },
    items: {
      ko: ["청주", "천안 · 아산", "인천", "창원", "군산", "광주", "부산", "춘천"],
      en: ["Cheongju", "Cheonan–Asan", "Incheon", "Changwon", "Gunsan", "Gwangju", "Busan", "Chuncheon"],
    },
  },
  {
    name: { ko: "기술보증기금 기술혁신센터", en: "KOTEC Technology Innovation Centers" },
    role: { ko: "기술이전 사업화 자금과 기술보증을 연결합니다.", en: "For technology transfer funding and guarantees." },
    items: { ko: ["경기", "서울동부", "서울서부", "인천", "대덕"], en: ["Gyeonggi", "Seoul East", "Seoul West", "Incheon", "Daedeok"] },
  },
  {
    name: { ko: "은행", en: "Banks" },
    role: { ko: "IP 금융과 시설자금을 연결합니다.", en: "For IP finance and facility loans." },
    items: { ko: ["우리은행", "IBK기업은행", "하나은행", "KB국민은행"], en: ["Woori", "IBK", "Hana", "KB Kookmin"] },
  },
];

export const credentials: Array<{ kind: T; text: T }> = [
  { kind: { ko: "지정", en: "Designated" }, text: { ko: "산업통상부 지정\n기술거래기관", en: "Technology transaction agency, Ministry of Trade, Industry and Energy" } },
  { kind: { ko: "지정", en: "Designated" }, text: { ko: "중소벤처기업부 · 기술보증기금\n민간기술거래기관", en: "Private technology transaction agency, Ministry of SMEs and KOTEC" } },
  { kind: { ko: "선정", en: "Selected" }, text: { ko: "KIAT IP사업화\n컨설팅 협력업체", en: "IP commercialization consulting partner, KIAT" } },
  { kind: { ko: "자문", en: "Advisory" }, text: { ko: "금융기관\n기술이전 자문기관", en: "Technology transfer adviser to financial institutions" } },
];

export const notices: T<string[]> = {
  ko: [
    "자금 선정과 대출 · 보증 승인은 해당 기관이 결정하며, 솔투미래연은 결과를 보장하지 않습니다.",
    "특허 출원 · 심판 등 대리 업무는 국제특허법률사무소 미래연의 변리사가 수행합니다.",
    "공개하지 않은 기술의 자세한 내용은 신청서에 적지 말고 상담 과정에서만 전달해 주세요.",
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
