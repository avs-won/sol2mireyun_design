/**
 * 기업성장 — 기업 인증 · 연구조직 · 연구소기업
 * 출처: 「통합 사업계획서 확장본.pptx」 6장(기업인증 컨설팅), 「미래연 Group 회사 소개서.pptx」 연구소기업 쪽
 * 감면율 · 요건은 클라이언트 자료 그대로이며, 화면에 '법령에 따라 달라질 수 있음'을 함께 표시한다.
 */
import type { T } from "../i18n";

export type Cert = { id: string; name: T; short: T; what: T; next: T; tone: 1 | 2 | 3 | 4 | 5; tilt: number };

/** 순서 = 처음 준비하는 회사에 권하는 검토 순서 */
export const certs: Cert[] = [
  {
    id: "lab",
    name: { ko: "연구소 · 전담부서", en: "Corporate R&D unit" },
    short: { ko: "연구\n조직", en: "R&D\nunit" },
    what: { ko: "연구 인력과 공간을 갖춘 조직으로 인정받는 제도입니다.", en: "Recognises a unit with dedicated research staff and space." },
    next: {
      ko: "연구개발 자금의 바탕이 되므로 먼저 검토합니다. 전담 인력과 공간부터 확인하세요.",
      en: "Review this first, as R&D funding builds on it. Start with staff and space.",
    },
    tone: 1,
    tilt: -9,
  },
  {
    id: "venture",
    name: { ko: "벤처기업 확인", en: "Venture company" },
    short: { ko: "벤처\n기업", en: "Venture" },
    what: { ko: "기술성과 성장 가능성을 갖춘 기업임을 확인받는 제도입니다.", en: "Confirms a company’s technology and growth potential." },
    next: { ko: "설립 초기라면 맞는 확인 유형부터 살펴봅니다.", en: "If you are newly founded, begin with the type that fits." },
    tone: 2,
    tilt: 6,
  },
  {
    id: "innobiz",
    name: { ko: "이노비즈", en: "Inno-Biz" },
    short: { ko: "이노\n비즈", en: "Inno\nBiz" },
    what: { ko: "기술혁신형 중소기업 인증입니다.", en: "Certification for technology-innovating SMEs." },
    next: { ko: "기술혁신 활동을 기록과 자료로 정리해 두면 준비가 빨라집니다.", en: "Keeping records of technical innovation speeds this up." },
    tone: 3,
    tilt: -5,
  },
  {
    id: "mainbiz",
    name: { ko: "메인비즈", en: "Main-Biz" },
    short: { ko: "메인\n비즈", en: "Main\nBiz" },
    what: { ko: "경영혁신형 중소기업 인증입니다.", en: "Certification for management-innovating SMEs." },
    next: { ko: "경영 체계와 성과를 보여 줄 자료를 정리합니다.", en: "Organise evidence of your management system and results." },
    tone: 4,
    tilt: 10,
  },
  {
    id: "sobujang",
    name: { ko: "소부장 전문기업", en: "Materials & parts specialist" },
    short: { ko: "소부장", en: "Parts" },
    what: { ko: "소재 · 부품 · 장비 분야 전문기업임을 확인받습니다.", en: "Confirms specialists in materials, parts and equipment." },
    next: { ko: "소재 · 부품 · 장비를 만든다면 매출 구성부터 확인합니다.", en: "If you make materials or parts, check your revenue mix." },
    tone: 5,
    tilt: -12,
  },
  {
    id: "iso",
    name: { ko: "ISO 경영시스템", en: "ISO management systems" },
    short: { ko: "ISO", en: "ISO" },
    what: { ko: "품질 · 환경 등 경영시스템 국제 규격입니다.", en: "International standards for quality, environment and more." },
    next: { ko: "거래처나 수출에서 요구받고 있다면 문서 정비부터 시작합니다.", en: "If buyers ask for it, start by putting documents in order." },
    tone: 2,
    tilt: 4,
  },
  {
    id: "institute",
    name: { ko: "연구소기업", en: "Research institute company" },
    short: { ko: "연구소\n기업", en: "Institute\nco." },
    what: { ko: "대학 · 연구기관의 기술을 이전받아 연구개발특구에 세우는 회사입니다.", en: "Founded in an R&D zone on technology transferred from a university or institute." },
    next: {
      ko: "이전받을 기술과 특구 입주 여부를 확인하면 세금 감면까지 검토할 수 있습니다.",
      en: "Confirm the technology and location, then review tax relief.",
    },
    tone: 1,
    tilt: -4,
  },
];

export const certCopy = {
  homeTitle: { ko: "인증 하나가\n{b}다음 자금을 엽니다{/b}", en: "Each certification\n{b}opens the next funding{/b}" } satisfies T,
  homeLead: {
    ko: "이미 갖춘 인증을 눌러 도장을 찍어 보세요. 다음에 검토할 인증을 알려 드립니다.",
    en: "Select the certifications you already hold. We will show what to look at next.",
  } satisfies T,
  card: { ko: "우리 회사 인증 카드", en: "Your certification card" } satisfies T,
  empty: { ko: "갖춘 인증을 누르면\n여기에 도장이 찍힙니다.", en: "Your certifications\nwill be stamped here." } satisfies T,
  next: { ko: "다음에 검토할 인증", en: "Look at next" } satisfies T,
  allName: { ko: "출연자금 · 투자연계", en: "R&D and linked funding" } satisfies T,
  all: { ko: "모두 갖추셨습니다. 이제 신청할 수 있는 자금을 함께 살펴볼 차례입니다.", en: "You have them all. Time to look at the funding they open." } satisfies T,
  more: { ko: "기업성장 자세히", en: "More on corporate growth" } satisfies T,
};

export const institute = {
  title: { ko: "자금과 세금을 함께 푸는\n{b}연구소기업{/b}", en: "Funding and tax together:\n{b}the research institute company{/b}" } satisfies T,
  lead: {
    ko: "과학기술정보통신부의 제도로, 대학이나 정부출연연구기관의 기술을 이전받아 세우는 회사입니다. 연구기관이 주주가 되어 기술 개발을 함께합니다.",
    en: "A Ministry of Science and ICT scheme: a company founded on technology transferred from a university or public institute, which becomes a shareholder and develops with you.",
  } satisfies T,
  needLabel: { ko: "설립에 필요한 세 가지", en: "Three requirements" } satisfies T,
  needs: [
    { head: { ko: "기술 이전", en: "Transferred technology" }, body: { ko: "대학 · 정부출연연구기관에서 기술을 이전받습니다.", en: "From a university or government research institute." } },
    { head: { ko: "지분 10% 이상", en: "10% or more in shares" }, body: { ko: "기술을 낸 연구기관이 회사 지분을 갖습니다.", en: "Held by the institute that contributes the technology." } },
    { head: { ko: "특구 본사", en: "Head office in a zone" }, body: { ko: "본사를 광역 또는 강소 연구개발특구에 둡니다.", en: "Located in a national or regional R&D zone." } },
  ] satisfies Array<{ head: T; body: T }>,
  gainLabel: { ko: "설립하면 얻는 것", en: "What it brings" } satisfies T,
  gains: [
    { head: { ko: "연구진", en: "Research team" }, body: { ko: "기술이전에 참여한 교수와 석 · 박사 연구 인력의 지원을 받습니다.", en: "Support from the professors and graduate researchers behind the technology." } },
    { head: { ko: "기업가치", en: "Company value" }, body: { ko: "연구기관의 지분 참여가 투자의 의미를 가집니다.", en: "The institute’s stake carries the weight of an investment." } },
    { head: { ko: "전용 자금", en: "Dedicated funding" }, body: { ko: "연구소기업 전용 과제와 특구 지역 자금에 신청할 수 있습니다.", en: "Access to dedicated projects and zone funds." } },
  ] satisfies Array<{ head: T; body: T }>,
};

export const tax = {
  title: { ko: "연구소기업의\n{b}세금 감면 10년{/b}", en: "Ten years of\n{b}tax relief{/b}" } satisfies T,
  rows: [
    { name: { ko: "법인세", en: "Corporate tax" }, full: 3, half: 2 },
    { name: { ko: "재산세", en: "Property tax" }, full: 7, half: 3 },
  ] satisfies Array<{ name: T; full: number; half: number }>,
  extra: { ko: "본사 지역 토지의 등록세 · 취득세는 면제됩니다.", en: "Registration and acquisition taxes on head-office land are exempt." } satisfies T,
  note: {
    ko: "감면율과 요건은 법령 · 지역 조례 개정에 따라 달라질 수 있어, 상담 때 최신 기준으로 다시 확인합니다.",
    en: "Rates and requirements may change with law and local ordinance. We confirm current rules during consultation.",
  } satisfies T,
};

export const taxLabel: Record<"ko" | "en", { year: (n: number) => string; full: (n: number) => string; half: (n: number) => string }> = {
  ko: { year: (n) => `${n}년`, full: (n) => `${n}년 전액 감면`, half: (n) => `${n}년 50%` },
  en: { year: (n) => `Y${n}`, full: (n) => `${n} years at 100%`, half: (n) => `${n} yrs 50%` },
};
