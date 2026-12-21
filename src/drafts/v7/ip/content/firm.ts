/**
 * 국제특허법률사무소 미래연 — 사무소 정보 · 메뉴 · 대표 변리사 · 지정 이력
 *
 * 출처
 *  - 기존 사이트 sol2mireyun.com (대표 변리사 CEO 섹션, Expertise & Network, 첫 화면 지정 이력) → `src/content/{ceo,site}.ts`
 *  - 「미래연 Group 회사 소개서.pptx」, 「통합 사업계획서 확장본.pptx」(특허 출원 신청 흐름 · 사전진단 · 운영 리스크)
 *
 * 확인 필요(클라이언트 미팅 질문 목록 — AGENTS.md 참고)
 *  - 영문 법인명: 현재 "Mireyun International Patent & Law Firm"은 그룹 V7에서 쓰던 가칭
 *  - 사무소 설립연도 · 연혁, 로고 원본
 *  (소속 변리사 · 구성원 목록은 클라이언트 요청으로 싣지 않는다 — 2026-12-21)
 */
import { ceo as ceoKo } from "@/content/ceo";
import type { Locale } from "../i18n";

export const firm = {
  name: { ko: "국제특허법률사무소 미래연", en: "Mireyun International Patent & Law Firm" },
  shortName: { ko: "특허법률사무소 미래연", en: "Mireyun Patent & Law" },
  entity: { ko: "국제특허법률사무소", en: "Patent & Law Firm" },
  slogan: {
    ko: "기술이 권리가 되고,\n권리가 {em}자금{/em}이 되도록.",
    en: "Turning technology into rights,\nand rights into {em}capital{/em}.",
  },
} as const;

export type NavItem = {
  label: string;
  page: "home" | "about" | "practice" | "results" | "contact";
  hash?: string;
  sub?: Array<{ label: string; hash: string }>;
};

export const nav: Record<Locale, NavItem[]> = {
  ko: [
    {
      label: "사무소 소개",
      page: "about",
      sub: [
        { label: "사무소 개요", hash: "overview" },
        { label: "대표 변리사", hash: "attorney" },
        { label: "전문 인력", hash: "team" },
        { label: "지정·자문 현황", hash: "credentials" },
        { label: "오시는 길", hash: "location" },
      ],
    },
    {
      label: "업무 분야",
      page: "practice",
      sub: [
        { label: "특허·실용신안", hash: "patents" },
        { label: "상표·디자인", hash: "trademarks" },
        { label: "해외출원", hash: "overseas" },
        { label: "심판·분쟁", hash: "disputes" },
        { label: "선행기술조사·특허맵", hash: "research" },
        { label: "특허 포트폴리오 관리", hash: "portfolio" },
        { label: "대학·연구기관", hash: "university" },
      ],
    },
    { label: "수행 실적", page: "results" },
    {
      label: "상담 안내",
      page: "contact",
      sub: [
        { label: "상담 신청", hash: "form" },
        { label: "상담 절차", hash: "process" },
        { label: "자주 묻는 질문", hash: "faq" },
        { label: "특허 사전진단", hash: "diagnosis" },
      ],
    },
  ],
  en: [
    {
      label: "About",
      page: "about",
      sub: [
        { label: "Overview", hash: "overview" },
        { label: "Managing attorney", hash: "attorney" },
        { label: "Our team", hash: "team" },
        { label: "Designations", hash: "credentials" },
        { label: "Location", hash: "location" },
      ],
    },
    {
      label: "Practice areas",
      page: "practice",
      sub: [
        { label: "Patents and utility models", hash: "patents" },
        { label: "Trademarks and designs", hash: "trademarks" },
        { label: "International filing", hash: "overseas" },
        { label: "Trials and disputes", hash: "disputes" },
        { label: "Prior art and patent maps", hash: "research" },
        { label: "Portfolio management", hash: "portfolio" },
        { label: "Universities and institutes", hash: "university" },
      ],
    },
    { label: "Track record", page: "results" },
    {
      label: "Contact",
      page: "contact",
      sub: [
        { label: "Contact form", hash: "form" },
        { label: "Process", hash: "process" },
        { label: "FAQ", hash: "faq" },
        { label: "Patentability check", hash: "diagnosis" },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- 사무소 개요 */

export const overview: Record<Locale, { title: string; motto: string; body: string[]; rows: Array<{ k: string; v: string }> }> = {
  ko: {
    title: "사무소 개요",
    motto: "태양처럼 빛나도록,\n{em}그림자처럼{/em} 늘 곁에서.",
    body: [
      "국제특허법률사무소 미래연은 특허와 실용신안, 상표, 디자인의 출원과 심사 대응, 심판을 수행하는 특허사무소입니다. 전기·전자, 반도체·디스플레이, 정보통신, 소재 분야를 중심으로 기업과 대학, 연구기관의 권리화를 맡아 왔습니다.",
      "관계사인 ㈜솔투미래연과 협력해 등록한 특허의 기술이전과 IP금융, 연구소기업 설립도 지원합니다.",
    ],
    rows: [
      { k: "사무소명", v: "국제특허법률사무소 미래연" },
      { k: "대표", v: "변리사 조경화" },
      { k: "업무 분야", v: "특허·실용신안·상표·디자인 출원, 해외출원, 심판·분쟁, 선행기술조사·특허맵" },
      { k: "소속", v: "미래연 그룹" },
    ],
  },
  en: {
    title: "Overview",
    motto: "To let you shine like the sun,\nand stay by your side {em}like a shadow{/em}.",
    body: [
      "Mireyun International Patent & Law Firm handles filing, prosecution and trials for patents, utility models, trademarks and designs. We work with companies, universities and research institutes, mainly in electronics, semiconductors and displays, ICT and materials.",
      "With our affiliate SOL2 MIREYUN, we also support licensing, IP finance and research spin-offs based on registered patents.",
    ],
    rows: [
      { k: "Firm", v: "Mireyun International Patent & Law Firm" },
      { k: "Head", v: "Kyunghwa Cho, Patent Attorney" },
      { k: "Practice", v: "Patents, utility models, trademarks, designs, international filing, trials, prior art search" },
      { k: "Group", v: "SOL2 MIREYUN Group" },
    ],
  },
};

/* ---------------------------------------------------------------- 대표 변리사 */

export type Attorney = {
  name: string;
  role: string;
  statement: string;
  licenses: string[];
  companies: string[];
  education: { label: string; items: string[] }[];
  timeline: Array<{ period: string; title: string; detail: string; track: "engineering" | "examiner" | "attorney" }>;
  career: string[];
};

export const attorney: Record<Locale, Attorney> = {
  ko: {
    name: ceoKo.name,
    role: ceoKo.role,
    statement: "공학박사이자 법학석사로 특허청 심사관을 지냈으며, 특허 출원과 심사 대응, 기술이전 업무를 이끌고 있습니다.",
    licenses: ceoKo.licenses,
    companies: ceoKo.companies,
    education: [
      { label: "공학", items: ceoKo.education.engineering },
      { label: "법학", items: ceoKo.education.law },
    ],
    timeline: [
      { period: "1987–1997", title: "대우전자 전략연구소 책임연구원", detail: "반도체·디스플레이 연구", track: "engineering" },
      {
        period: "1997–2004",
        title: "특허청 심사관·중소기업전략자문 사무관",
        detail: "영상, LCD, OLED, 3D 디스플레이 심사",
        track: "examiner",
      },
      {
        period: "현재",
        title: "국제특허법률사무소 미래연 대표 변리사",
        detail: "특허 출원·심판, 기술이전, IP금융",
        track: "attorney",
      },
    ],
    career: ceoKo.career.slice(2),
  },
  en: {
    name: "Kyunghwa Cho",
    role: "Managing Patent Attorney",
    statement:
      "Ph.D. in engineering and LL.M. A former examiner at the Korean Intellectual Property Office, now leading patent filing, prosecution and licensing work.",
    licenses: ["Patent Attorney", "Technology Transaction Agent", "Business Valuation Analyst", "Copyright Manager"],
    companies: ["CEO, Growing Dreams Association", "CEO, SOL2 MIREYUN Co., Ltd. (IP commercialization)"],
    education: [
      {
        label: "Engineering",
        items: [
          "Ph.D., Electronic Ceramics, Graduate School of Yonsei University",
          "M.S., Electronic Ceramics, Graduate School of Yonsei University",
          "B.S., Ceramic Engineering, Yonsei University",
        ],
      },
      {
        label: "Law",
        items: [
          "LL.M., Industrial Property Law, Yonsei University Graduate School of Law",
          "LL.B., Korea National Open University",
        ],
      },
    ],
    timeline: [
      {
        period: "1987–1997",
        title: "Senior Researcher, Daewoo Electronics Strategy Lab",
        detail: "Semiconductors & displays",
        track: "engineering",
      },
      {
        period: "1997–2004",
        title: "Patent Examiner, Korean Intellectual Property Office",
        detail: "Imaging, LCD, OLED and 3D display",
        track: "examiner",
      },
      {
        period: "Today",
        title: "Managing Attorney, Mireyun Patent & Law",
        detail: "Filing, trials, licensing and IP finance",
        track: "attorney",
      },
    ],
    career: [
      "IP commercialization consulting partner certified by KIAT (Ministry of Trade, Industry and Resources)",
      "Designated advisory institution, MOTIR commercialization advisory program (consortium with SNU Engineering Consulting Center)",
      "Advisory member, SERI venture and management consulting forum",
      "Technology valuation adviser to Techno Parks and IP Centers in Gyeonggi, Jeonnam, Mokpo, Gwangju, Seoul, North Chungnam and Daegu",
      "Patent adviser, G4B (Government for Business) programme",
      "Trademark attorney, Korea Culture & Content Agency",
      "Advisory member, Korea Technology Finance Corporation",
      "Lecturer on trade secrets, Small & Medium Business Corporation",
      "Research fellow, APEC patent information e-learning project",
      "Head of Asia region, VESA (USA)",
      "Visiting researcher & post-doc, University of Illinois at Urbana-Champaign",
      "Visiting researcher, Clemson University technology transfer office; training at McNair Law Firm",
      "Member, Korea Patent Attorneys Association",
    ],
  },
};

/* ---------------------------------------------------------------- 전문 인력 · 지정 */

export const team: Record<Locale, { title: string; lead: string; rows: Array<{ head: string; text: string }> }> = {
  ko: {
    title: "전문 인력",
    lead: "변리사와 기술·금융·경영 분야 전문가가 사건의 성격에 맞춰 함께 참여합니다.",
    rows: [
      { head: "자격", text: "변리사, 기술사, 기술거래사, 기술가치평가사, 지식재산분석사" },
      { head: "경력", text: "해당 분야 경력 10년 이상" },
      { head: "이공계 전공", text: "전기, 전자, 화학, 기계, 통신" },
      { head: "인문·경영 전공", text: "법학, 경제, 경영, 회계, 기술경영(MOT)" },
    ],
  },
  en: {
    title: "Our team",
    lead: "Patent attorneys work with technology, finance and management specialists according to the case.",
    rows: [
      { head: "Qualifications", text: "Patent attorneys, professional engineers, technology transaction agents, valuation analysts, IP analysts" },
      { head: "Experience", text: "10+ years in the relevant field" },
      { head: "Science and engineering", text: "Electrical, electronic, chemical, mechanical, telecom" },
      { head: "Law and business", text: "Law, economics, business, accounting, management of technology" },
    ],
  },
};

export const credentials: Record<Locale, Array<{ kind: string; text: string }>> = {
  ko: [
    { kind: "지정", text: "산업통상부 지정 기술거래기관" },
    { kind: "지정", text: "중소벤처기업부·기술보증기금 민간기술거래기관" },
    { kind: "선정", text: "KIAT IP사업화 컨설팅 협력업체" },
    { kind: "자문", text: "금융기관 기술이전 자문기관" },
  ],
  en: [
    { kind: "Designated", text: "Technology transaction agency, Ministry of Trade, Industry and Resources" },
    { kind: "Designated", text: "Private technology transaction agency, Ministry of SMEs & Startups · KOTEC" },
    { kind: "Selected", text: "IP commercialization consulting partner, KIAT" },
    { kind: "Advisory", text: "Technology transfer adviser to financial institutions" },
  ],
};

/** 법률 고지 — 사업계획서 「운영 리스크 및 관리방안」을 공개 문구로 옮김 */
export const notices: Record<Locale, string[]> = {
  ko: [
    "특허 출원·심판 등 대리 업무는 변리사가 직접 수행합니다.",
    "사전진단과 상담 내용은 참고 자료이며, 특허 등록을 보장하지 않습니다.",
    "출원 전 기술은 공개되면 등록받지 못할 수 있습니다. 상세 내용은 상담 과정에서 담당 변리사에게 전달해 주세요.",
  ],
  en: [
    "Filing and other representation before the IP office are carried out by registered patent attorneys.",
    "Our online check and initial guidance are for reference only and do not guarantee registration.",
    "Disclosing an invention before filing can destroy its novelty. Please share technical details only with your attorney during consultation.",
  ],
};

export const location = {
  // 주의: 동 이름 · 번지 · 한글 건물명은 쓰지 않는다 (scripts/deploy-draft.mjs 연락처 점검에 걸림)
  addressEn: "Gangnam-gu, Seoul",
  labels: {
    address: { ko: "주소", en: "Address" },
    phone: { ko: "전화", en: "Phone" },
    fax: { ko: "팩스", en: "Fax" },
    email: { ko: "이메일", en: "Email" },
  },
  title: { ko: "오시는 길", en: "Location" },
};
