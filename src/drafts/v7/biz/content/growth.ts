/**
 * 기업인증·연구소 — 기업인증 · 기업부설연구소 · 연구소기업 · 세제 혜택
 * 출처: 「통합 사업계획서 확장본.pptx」 6장(기업인증 컨설팅), 「미래연 Group 회사 소개서.pptx」 연구소기업 쪽
 * 감면율 · 요건은 클라이언트 자료 그대로이며, 화면에 '법령에 따라 달라질 수 있음'을 함께 표시한다.
 */
import type { T } from "../i18n";
import type { Service } from "./service";

export type Cert = { id: string; name: T; target: T; review: T; term: T; tone: 1 | 2 | 3 | 4 | 5 };

/**
 * 기업인증 — 대상 · 심사 방식 · 유효기간은 제도의 큰 틀만 적는다. 점수 · 수수료처럼 자주 바뀌는 값은 싣지 않는다.
 * (2026-12-21 확인: 이노비즈 · 메인비즈 업력 3년 이상 · 유효기간 3년, 벤처기업 확인 4개 유형)
 */
export const certs: Cert[] = [
  {
    id: "venture",
    name: { ko: "벤처기업 확인", en: "Venture company" },
    target: { ko: "기술성과 성장성을 갖춘 중소기업 (예비창업자는 예비벤처 유형)", en: "SMEs with proven technology and growth potential, including pre-founders" },
    review: { ko: "벤처투자·연구개발·혁신성장·예비벤처 유형별 요건 심사", en: "Reviewed by type: venture investment, R&D, innovative growth, pre-venture" },
    term: { ko: "3년", en: "3 years" },
    tone: 1,
  },
  {
    id: "innobiz",
    name: { ko: "이노비즈", en: "Inno-Biz" },
    target: { ko: "업력 3년 이상의 기술혁신형 중소기업", en: "Technology-innovating SMEs with 3+ years in business" },
    review: { ko: "온라인 자가진단 후 기술보증기금 현장평가", en: "Online self-assessment, then on-site review by KOTEC" },
    term: { ko: "3년", en: "3 years" },
    tone: 2,
  },
  {
    id: "mainbiz",
    name: { ko: "메인비즈", en: "Main-Biz" },
    target: { ko: "업력 3년 이상의 경영혁신형 중소기업", en: "Management-innovating SMEs with 3+ years in business" },
    review: { ko: "온라인 자가진단 후 현장평가", en: "Online self-assessment, then on-site review" },
    term: { ko: "3년", en: "3 years" },
    tone: 3,
  },
  {
    id: "sobujang",
    name: { ko: "소부장 전문기업", en: "Materials, parts & equipment" },
    target: { ko: "소재·부품·장비 생산을 주력으로 하는 기업", en: "Companies mainly producing materials, parts or equipment" },
    review: { ko: "생산 품목과 매출 비중 확인", en: "Check of products and share of revenue" },
    term: { ko: "확인서 기준", en: "As stated on the certificate" },
    tone: 4,
  },
  {
    id: "iso",
    name: { ko: "ISO 경영시스템", en: "ISO management systems" },
    target: { ko: "품질(9001), 환경(14001), 안전보건(45001) 등 경영시스템 인증이 필요한 기업", en: "Companies that need ISO 9001, 14001 or 45001" },
    review: { ko: "인증기관의 문서 심사와 현장 심사", en: "Document and on-site audit by a certification body" },
    term: { ko: "3년 (매년 사후심사)", en: "3 years, with annual surveillance" },
    tone: 5,
  },
];

export const certCopy = {
  title: { ko: "기업인증 취득", en: "Certifications" } satisfies T,
  lead: {
    ko: "기업의 업력과 기술, 조직 현황을 검토해 취득 가능한 인증을 선정하고 준비부터 신청, 갱신까지 지원합니다. 인증에 따라 정책자금 우대, 정부지원사업 가점, 세제 지원을 받을 수 있습니다.",
    en: "We review your history, technology and organisation, choose the certifications you can obtain, and support preparation, application and renewal. Depending on the certification, you may receive better loan terms, bonus points in public programs or tax support.",
  } satisfies T,
  cols: {
    name: { ko: "인증", en: "Certification" } satisfies T,
    target: { ko: "대상 기업", en: "Eligible companies" } satisfies T,
    review: { ko: "심사 방식", en: "Review" } satisfies T,
    term: { ko: "유효기간", en: "Valid for" } satisfies T,
  },
  note: { ko: "세부 요건은 신청 시점의 법령과 공고를 기준으로 다시 확인합니다.", en: "Detailed requirements are confirmed against the rules in force at the time of application." } satisfies T,
  stepsTitle: { ko: "진행 순서", en: "Steps" } satisfies T,
  steps: [
    { ko: "취득 가능 인증 검토", en: "Review" },
    { ko: "부족 요건 보완", en: "Close the gaps" },
    { ko: "자가진단·서류 작성", en: "Self-assessment, documents" },
    { ko: "신청·심사 대응", en: "Application, audit" },
    { ko: "갱신·사후관리", en: "Renewal, follow-up" },
  ] satisfies T[],
};

export const lab: Service = {
  id: "lab",
  name: { ko: "기업부설연구소·연구개발전담부서 설립", en: "Corporate R&D center or unit" },
  lead: {
    ko: "기업의 연구개발 조직을 공식으로 인정받는 제도입니다. 기업 규모에 맞는 설립 유형을 정하고 요건 검토부터 신고, 사후관리까지 지원합니다.",
    en: "A scheme that officially recognises a company’s R&D organisation. We choose the right type for your size and support requirements, filing and follow-up.",
  },
  work: {
    ko: ["연구소·전담부서 중 적합한 설립 유형 검토", "연구전담요원 자격과 인원 검토", "연구공간·연구 기자재 요건 확인", "설립 신고서류 작성, 변경신고 등 사후관리"],
    en: ["Choosing between a center and a unit", "Review of research staff and qualifications", "Check of research space and equipment", "Filing documents and later change reports"],
  },
  spec: [
    { label: { ko: "인적 요건", en: "Staff" }, value: { ko: "연구전담요원 상시 확보 (필요 인원은 기업 규모와 유형에 따라 다름)", en: "Full-time research staff; the number depends on company size and type" } },
    { label: { ko: "물적 요건", en: "Facilities" }, value: { ko: "구분된 연구공간과 연구 기자재", en: "Separate research space and equipment" } },
    { label: { ko: "주요 혜택", en: "Benefits" }, value: { ko: "연구·인력개발비 세액공제, 정부 R&D 과제 신청 시 활용", en: "R&D tax credit, use in public R&D applications" } },
  ],
};

export const institute = {
  title: { ko: "연구소기업 설립", en: "Research spin-off companies" } satisfies T,
  lead: {
    ko: "대학이나 정부출연연구기관의 기술을 이전받아 연구개발특구에 설립하는 기업입니다. 이전 대상 기술 발굴부터 지분 구조 협의, 설립·등록까지 지원합니다.",
    en: "A Ministry of Science and ICT scheme: a company founded on technology transferred from a university or public institute, which becomes a shareholder and develops with you.",
  } satisfies T,
  needLabel: { ko: "설립 요건", en: "Three requirements" } satisfies T,
  needs: [
    { head: { ko: "기술 이전", en: "Transferred technology" }, body: { ko: "대학·정부출연연구기관에서 기술을 이전받습니다.", en: "From a university or government research institute." } },
    { head: { ko: "지분 10% 이상", en: "10% or more in shares" }, body: { ko: "기술을 낸 연구기관이 회사 지분을 갖습니다.", en: "Held by the institute that contributes the technology." } },
    { head: { ko: "연구개발특구 소재", en: "Head office in a zone" }, body: { ko: "본사를 광역 또는 강소 연구개발특구에 둡니다.", en: "Located in a national or regional R&D zone." } },
  ] satisfies Array<{ head: T; body: T }>,
  gainLabel: { ko: "설립 효과", en: "What it brings" } satisfies T,
  gains: [
    { head: { ko: "연구 인력 지원", en: "Research team" }, body: { ko: "기술이전에 참여한 교수와 석·박사 연구 인력의 지원을 받습니다.", en: "Support from the professors and graduate researchers behind the technology." } },
    { head: { ko: "기업 신뢰도", en: "Company value" }, body: { ko: "대학·연구기관이 주주로 참여해 대외 신뢰도가 높아집니다.", en: "A university or institute as shareholder strengthens your credibility." } },
    { head: { ko: "전용 자금", en: "Dedicated funding" }, body: { ko: "연구소기업 전용 과제와 특구 지역 자금에 신청할 수 있습니다.", en: "Access to dedicated projects and zone funds." } },
  ] satisfies Array<{ head: T; body: T }>,
};

export const tax = {
  title: { ko: "연구소기업 세제 혜택", en: "Tax benefits for research spin-offs" } satisfies T,
  rows: [
    { name: { ko: "법인세", en: "Corporate tax" }, full: 3, half: 2 },
    { name: { ko: "재산세", en: "Property tax" }, full: 7, half: 3 },
  ] satisfies Array<{ name: T; full: number; half: number }>,
  extra: { ko: "본사 지역 토지의 등록세·취득세는 면제됩니다.", en: "Registration and acquisition taxes on head-office land are exempt." } satisfies T,
  note: {
    ko: "감면율과 요건은 법령·지역 조례 개정에 따라 달라질 수 있어, 상담 때 최신 기준으로 다시 확인합니다.",
    en: "Rates and requirements may change with law and local ordinance. We confirm current rules during consultation.",
  } satisfies T,
};

export const taxLabel: Record<"ko" | "en", { year: (n: number) => string; full: (n: number) => string; half: (n: number) => string }> = {
  ko: { year: (n) => `${n}년`, full: (n) => `${n}년 전액 감면`, half: (n) => `${n}년 50%` },
  en: { year: (n) => `Y${n}`, full: (n) => `${n} years at 100%`, half: (n) => `${n} yrs 50%` },
};
