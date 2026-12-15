/**
 * 국제특허법률사무소 미래연 — 사무소 정보 · 메뉴 · 대표 변리사 · 지정 이력
 *
 * 출처
 *  - 기존 사이트 sol2mireyun.com (대표 변리사 CEO 섹션, Expertise & Network, 첫 화면 지정 이력) → `src/content/{ceo,site}.ts`
 *  - 「미래연 Group 회사 소개서.pptx」, 「통합 사업계획서 확장본.pptx」(특허 출원 신청 흐름 · 사전진단 · 운영 리스크)
 *
 * 확인 필요(클라이언트 미팅 질문 목록 — AGENTS.md 참고)
 *  - 영문 법인명: 현재 "Mireyun International Patent & Law Firm"은 그룹 V7에서 쓰던 가칭
 *  - 소속 변리사 · 직원 구성, 사무소 설립연도 · 연혁, 로고 원본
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
        { label: "철학", hash: "philosophy" },
        { label: "대표 변리사", hash: "attorney" },
        { label: "전문 인력", hash: "team" },
        { label: "지정 · 인증", hash: "credentials" },
        { label: "오시는 길", hash: "location" },
      ],
    },
    {
      label: "업무 분야",
      page: "practice",
      sub: [
        { label: "선행기술조사 · 특허맵", hash: "research" },
        { label: "출원 · 명세서", hash: "filing" },
        { label: "등급별 특허 관리", hash: "grades" },
        { label: "심사 · 분쟁 대응", hash: "trends" },
        { label: "대학 · 연구기관", hash: "university" },
      ],
    },
    {
      label: "수행 실적",
      page: "results",
      sub: [
        { label: "분야별 실적", hash: "list" },
        { label: "대표 사례", hash: "cases" },
      ],
    },
    {
      label: "특허 상담",
      page: "contact",
      sub: [
        { label: "특허 사전진단", hash: "diagnosis" },
        { label: "상담 신청", hash: "form" },
        { label: "상담 절차", hash: "process" },
      ],
    },
  ],
  en: [
    {
      label: "About",
      page: "about",
      sub: [
        { label: "Philosophy", hash: "philosophy" },
        { label: "Managing Attorney", hash: "attorney" },
        { label: "Our Team", hash: "team" },
        { label: "Designations", hash: "credentials" },
        { label: "Location", hash: "location" },
      ],
    },
    {
      label: "Practice",
      page: "practice",
      sub: [
        { label: "Prior Art & Patent Maps", hash: "research" },
        { label: "Filing & Drafting", hash: "filing" },
        { label: "Portfolio Grades", hash: "grades" },
        { label: "Prosecution & Disputes", hash: "trends" },
        { label: "Universities & Institutes", hash: "university" },
      ],
    },
    {
      label: "Track Record",
      page: "results",
      sub: [
        { label: "By Field", hash: "list" },
        { label: "Case Studies", hash: "cases" },
      ],
    },
    {
      label: "Consultation",
      page: "contact",
      sub: [
        { label: "Patentability Check", hash: "diagnosis" },
        { label: "Request Form", hash: "form" },
        { label: "How It Works", hash: "process" },
      ],
    },
  ],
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
    statement: ceoKo.statement,
    licenses: ceoKo.licenses,
    companies: ceoKo.companies,
    education: [
      { label: "공학", items: ceoKo.education.engineering },
      { label: "법학", items: ceoKo.education.law },
    ],
    timeline: [
      { period: "1987–1997", title: "대우전자 전략연구소 책임연구원", detail: "반도체 · 디스플레이 연구", track: "engineering" },
      {
        period: "1997–2004",
        title: "특허청 심사관 · 중소기업전략자문 사무관",
        detail: "영상 Division · LCD · OLED · 3D Display 심사",
        track: "examiner",
      },
      {
        period: "현재",
        title: "국제특허법률사무소 미래연 대표 변리사",
        detail: "권리화부터 기술이전 · 사업화 · IP 금융까지",
        track: "attorney",
      },
    ],
    career: ceoKo.career.slice(2),
  },
  en: {
    name: "Kyunghwa Cho",
    role: "Managing Patent Attorney",
    statement:
      "A former examiner at the Korean Intellectual Property Office with both a Ph.D. in engineering and a master’s in law, leading clients from protection all the way to commercialization.",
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
        detail: "Imaging division — LCD, OLED and 3D display",
        track: "examiner",
      },
      {
        period: "Today",
        title: "Managing Attorney, Mireyun Patent & Law",
        detail: "From protection to licensing, commercialization and IP finance",
        track: "attorney",
      },
    ],
    career: [
      "IP commercialization consulting partner certified by KIAT (Ministry of Trade, Industry and Energy)",
      "Designated advisory institution, MOTIE commercialization advisory program (consortium with SNU Engineering Consulting Center)",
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

export const team: Record<Locale, { title: string; body: string; parts: Array<{ head: string; text: string; icon: TeamIcon }> }> = {
  ko: {
    title: "분야별 전문가가\n한 사건을 함께 봅니다",
    body: "변리사와 기술 · 금융 · 경영 전문가가 한 팀으로 움직입니다. 수요 기업의 애로 기술과 연구자의 개발 방향을 맞춰 서로 도움이 되는 연결을 만듭니다.",
    parts: [
      { head: "자격", text: "변리사 · 기술사 · 기술거래사 · 기술가치평가사 · 지식재산분석사", icon: "badge" },
      { head: "경력", text: "해당 분야 경력 10년 이상의 전문 인력", icon: "clock" },
      { head: "전공", text: "전기 · 전자 · 화학 · 기계 · 통신 / 법학 · 경제 · 경영 · 회계 / 기술경영(MOT)", icon: "atom" },
      { head: "네트워크", text: "산 · 학 · 연 기술이전, 전문 인력 중개, 기술 매칭과 사업화 인프라", icon: "network" },
    ],
  },
  en: {
    title: "Specialists from every field\nlook at each case together",
    body: "Patent attorneys work alongside technology, finance and management specialists as one team, matching companies’ technical needs with researchers’ development paths.",
    parts: [
      {
        head: "Qualifications",
        text: "Patent attorneys, professional engineers, technology transaction agents, valuation analysts, IP analysts",
        icon: "badge",
      },
      { head: "Experience", text: "Specialists with 10+ years in their field", icon: "clock" },
      {
        head: "Disciplines",
        text: "Electrical, electronic, chemical, mechanical, telecom / law, economics, business, accounting / MOT",
        icon: "atom",
      },
      {
        head: "Network",
        text: "Industry–academia–research transfer, specialist referral, technology matching and commercialization",
        icon: "network",
      },
    ],
  },
};

export type TeamIcon = "badge" | "clock" | "atom" | "network";

export const credentials: Record<Locale, Array<{ kind: string; text: string }>> = {
  ko: [
    { kind: "지정", text: "산업통상부 지정 기술거래기관" },
    { kind: "지정", text: "중소벤처기업부 · 기술보증기금 민간기술거래기관" },
    { kind: "선정", text: "KIAT IP사업화 컨설팅 협력업체" },
    { kind: "자문", text: "금융기관 기술이전 자문기관" },
  ],
  en: [
    { kind: "Designated", text: "Technology transaction agency, Ministry of Trade, Industry and Energy" },
    { kind: "Designated", text: "Private technology transaction agency, Ministry of SMEs & Startups · KOTEC" },
    { kind: "Selected", text: "IP commercialization consulting partner, KIAT" },
    { kind: "Advisory", text: "Technology transfer adviser to financial institutions" },
  ],
};

/** 법률 고지 — 사업계획서 「운영 리스크 및 관리방안」을 공개 문구로 옮김 */
export const notices: Record<Locale, string[]> = {
  ko: [
    "특허 출원 · 심판 등 대리 업무는 변리사가 직접 수행합니다.",
    "사전진단과 상담 안내는 참고용이며, 특허 등록 · 자금 선정을 보장하지 않습니다.",
    "출원 전 기술은 공개되면 신규성을 잃을 수 있습니다. 자세한 기술 내용은 상담 과정에서 담당 변리사에게만 전달해 주세요.",
  ],
  en: [
    "Filing and other representation before the IP office are carried out by registered patent attorneys.",
    "Our online check and initial guidance are for reference only and do not guarantee registration or funding.",
    "Disclosing an invention before filing can destroy its novelty. Please share technical details only with your attorney during consultation.",
  ],
};

export const location = {
  // 주의: 동 이름 · 번지 · 한글 건물명은 쓰지 않는다 (scripts/deploy-draft.mjs 연락처 점검에 걸림)
  addressEn: "3F Hanlim Bldg., 22 Teheran-ro 88-gil, Gangnam-gu, Seoul",
  labels: {
    address: { ko: "주소", en: "Address" },
    phone: { ko: "전화", en: "Phone" },
    fax: { ko: "팩스", en: "Fax" },
    email: { ko: "이메일", en: "Email" },
  },
  title: { ko: "서울 강남, 그룹과 같은 공간에 있습니다.", en: "In Gangnam, Seoul — alongside the group." },
};
