/**
 * 기술거래·사업화 — 기술이전 중개 · 기술마케팅 · 기술소개서 · 사업화 전략 · 산학협력
 * 출처: 「미래연 Group 회사 소개서.pptx」 34~35쪽(기술마케팅)과 산학 과제 쪽, 기존 사이트 서비스 2·3·4·5번(`src/content/services.ts`). 기술 · 기업 짝짓기는 이해를 돕는 예시다.
 */
import type { T } from "../i18n";
import { serviceUi, type Service } from "./service";

export const brokerage: Service = {
  id: "brokerage",
  name: { ko: "기술이전 중개", en: "Technology brokerage" },
  lead: {
    ko: "대학·연구소·기업이 보유한 기술을 필요한 기업에 연결하고, 협상과 계약, 계약 이후 관리까지 지원합니다.",
    en: "We connect technology held by universities, institutes and companies with the firms that need it, and support negotiation, contracts and follow-up.",
  },
  work: {
    ko: ["이전 대상 기술 발굴과 사업성 분석", "수요기업 발굴과 중개·알선", "기술이전 설명회와 상담 주선", "협상 전략 수립과 거래조건 검토", "계약서 작성 지원, 계약 이행 관리와 로열티 실사"],
    en: ["Identifying transferable technology and analysing its business case", "Finding buyers and brokering introductions", "Arranging briefings and meetings", "Negotiation strategy and review of terms", "Contract drafting support, compliance monitoring and royalty audits"],
  },
  spec: [
    { label: serviceUi.target, value: { ko: "기술을 이전하려는 대학·연구소·기업, 외부 기술을 도입하려는 기업", en: "Technology owners, and companies seeking outside technology" } },
    { label: { ko: "거래 방식", en: "Deal types" }, value: { ko: "특허 양도, 실시권(라이선스) 설정, 공동 연구개발", en: "Assignment, licensing, joint development" } },
    { label: serviceUi.prepare, value: { ko: "특허 등록증·출원서, 개발 단계 자료, 시험 결과", en: "Patent documents, development status, test results" } },
  ],
};

export const strategy: Service = {
  id: "strategy",
  name: { ko: "사업화 전략 수립", en: "Commercialization strategy" },
  lead: {
    ko: "기업의 권리화 현황과 재무 상태, 시장 동향을 분석해 기술에 맞는 사업화 방식과 추진 일정을 정합니다.",
    en: "We analyse your rights, finances and market to decide how and when to commercialize the technology.",
  },
  work: {
    ko: ["권리화·재무·시장 동향 등 기업 내·외부 환경 분석", "기술로드맵과 IP 포트폴리오 수립", "비즈니스 모델 수립", "시장 진입, 마케팅·홍보 전략 수립"],
    en: ["Analysis of rights, finances and market trends", "Technology roadmap and IP portfolio", "Business model", "Market entry, marketing and promotion strategy"],
  },
  spec: [
    { label: serviceUi.target, value: { ko: "보유 특허의 활용 방안을 찾는 기업, 신사업을 준비하는 기업", en: "Companies with unused patents or a new business in preparation" } },
    { label: { ko: "결과물", en: "Deliverables" }, value: { ko: "환경 분석 보고서, 기술로드맵, 사업화 추진 계획", en: "Analysis report, technology roadmap, commercialization plan" } },
  ],
};

export const matchCopy = {
  title: { ko: "기술마케팅", en: "Technology marketing" } satisfies T,
  lead: {
    ko: "특허 데이터와 공급망을 분석해 기술이 필요한 기업을 찾고, 기업별 제안서로 직접 제안합니다.",
    en: "We analyse patent data and supply chains to find companies that need the technology, and approach each with its own proposal.",
  } satisfies T,
  exampleTitle: { ko: "수요기업 매칭 예시", en: "Matching example" } satisfies T,
  tech: { ko: "보유 기술", en: "Technology" } satisfies T,
  buyer: { ko: "수요기업", en: "Potential buyer" } satisfies T,
  why: { ko: "제안 근거", en: "Reason" } satisfies T,
  example: { ko: "이해를 돕기 위한 예시이며 실제 거래 사례가 아닙니다.", en: "For illustration only, not an actual deal." } satisfies T,
};

export const matchBuyers: T[] = [
  { ko: "전기차 부품사", en: "EV parts maker" },
  { ko: "서버 제조사", en: "Server maker" },
  { ko: "식품 포장사", en: "Food packaging" },
  { ko: "가전 제조사", en: "Appliance maker" },
  { ko: "물류 자동화 기업", en: "Logistics automation" },
  { ko: "의료기기사", en: "Medical devices" },
];

export const matchTechs: Array<{ name: T; to: number[]; why: T }> = [
  {
    name: { ko: "냉각 구조", en: "Cooling structure" },
    to: [0, 1],
    why: { ko: "발열을 줄여야 하는 제품을 생산합니다.", en: "Their products perform only when heat is kept down." },
  },
  {
    name: { ko: "친환경 코팅", en: "Eco coating" },
    to: [2, 3],
    why: { ko: "환경 규제에 맞는 소재가 필요합니다.", en: "They are looking for materials that meet new rules." },
  },
  {
    name: { ko: "영상 인식 센서", en: "Vision sensor" },
    to: [4, 5],
    why: { ko: "육안 검사를 자동화하려는 수요가 있습니다.", en: "They want to automate checks done by eye." },
  },
  {
    name: { ko: "저전력 제어", en: "Low-power control" },
    to: [3, 5],
    why: { ko: "배터리 사용 시간이 중요한 제품을 생산합니다.", en: "Their products must run long on a battery." },
  },
];

export const marketingTitle: T = { ko: "수행 업무", en: "What we do" };

export const marketing: Array<{ head: T; body: T }> = [
  {
    head: { ko: "수요기업 조사", en: "Buyer research" },
    body: { ko: "특허 인용 기업, 완제품 업체의 협력사와 경쟁사를 조사해 후보 기업을 선정합니다.", en: "We shortlist companies that cite the patent, and suppliers and rivals of product makers." },
  },
  {
    head: { ko: "기술 패키징", en: "Technology packaging" },
    body: { ko: "유사하거나 보완되는 기술을 묶어 기업이 바로 사업화할 수 있는 형태로 구성합니다.", en: "Similar and complementary technologies are combined so that a company can use them at once." },
  },
  {
    head: { ko: "발명자 인터뷰", en: "Inventor interviews" },
    body: { ko: "연구자와 면담해 기술의 특징과 적용 분야, 개발 수준을 정리합니다.", en: "We interview researchers to document features, applications and maturity." },
  },
  {
    head: { ko: "기업별 제안서 작성", en: "Tailored proposals" },
    body: { ko: "원가 절감, 품질 개선, 신규 시장 등 기업이 얻을 수 있는 효과를 중심으로 작성합니다.", en: "Proposals focus on what the company gains: lower cost, better quality, new markets." },
  },
  {
    head: { ko: "기술거래 플랫폼 등록", en: "Public listings" },
    body: { ko: "국가기술은행(NTB)과 연구산업 지원포털에 기술을 등록해 노출을 넓힙니다.", en: "Technologies are listed on the National Technology Bank and research industry portals." },
  },
];

export type SmkPart = "line" | "problem" | "diagram" | "use" | "rights";

export const smk = {
  title: { ko: "기술소개서(SMK) 제작", en: "Technology briefs (SMK)" } satisfies T,
  lead: {
    ko: "수요기업 담당자가 기술의 용도와 효과를 바로 이해할 수 있도록 한 장 분량의 소개서로 제작합니다. 항목별 구성은 아래와 같습니다.",
    en: "A one-page document that lets a buyer understand the use and benefit at a glance. It covers the items below.",
  } satisfies T,
  sheet: { ko: "기술소개서", en: "Technology brief" } satisfies T,
  parts: [
    { id: "line", name: { ko: "한 줄 요약", en: "One-line summary" }, body: { ko: "기술의 용도와 개선 효과를 한 문장으로 정리합니다.", en: "One sentence on what it improves and by how much." } },
    { id: "problem", name: { ko: "기존 기술의 문제점", en: "Problem solved" }, body: { ko: "현장의 비용·품질·규제 문제를 정리합니다.", en: "Starts from the cost, quality or regulatory issue on site." } },
    { id: "diagram", name: { ko: "기술 구성도", en: "Diagram" }, body: { ko: "기술의 구조와 원리를 도식으로 설명합니다.", en: "An infographic explains the principle instead of text." } },
    { id: "use", name: { ko: "적용 분야", en: "Use cases" }, body: { ko: "적용할 수 있는 제품과 부위를 제시합니다.", en: "Which part of which product it goes into." } },
    { id: "rights", name: { ko: "권리 현황과 이전 조건", en: "Rights and proof" }, body: { ko: "특허 현황, 시험 결과, 희망 거래 방식을 정리합니다.", en: "Patent status, test results and transfer terms." } },
  ] as Array<{ id: SmkPart; name: T; body: T }>,
};

export const routes = {
  title: { ko: "사업화 방식 비교", en: "Commercialization options" } satisfies T,
  who: { ko: "생산 주체", en: "Produced by" } satisfies T,
  gain: { ko: "수익", en: "Return" } satisfies T,
  fit: { ko: "적합한 경우", en: "Suitable when" } satisfies T,
  items: [
    { name: { ko: "직접 사업화", en: "In-house" }, who: { ko: "기술 보유 기업", en: "Your company" }, gain: { ko: "제품 매출", en: "Product revenue" }, fit: { ko: "생산·판매 역량을 갖춘 경우", en: "You can already make and sell" } },
    { name: { ko: "공동 연구", en: "Joint research" }, who: { ko: "수요기업과 공동", en: "With a buyer" }, gain: { ko: "개발비 분담, 납품처 확보", en: "Shared cost, first customer" }, fit: { ko: "현장 검증이 더 필요한 경우", en: "Field proof is still needed" } },
    { name: { ko: "라이선스", en: "License" }, who: { ko: "실시권을 받은 기업", en: "The licensee" }, gain: { ko: "기술료", en: "Royalties" }, fit: { ko: "여러 산업에 적용되는 경우", en: "It fits several markets" } },
    { name: { ko: "특허 양도", en: "Assignment" }, who: { ko: "기술을 양수한 기업", en: "The buyer" }, gain: { ko: "양도 대금", en: "Transfer fee" }, fit: { ko: "직접 사업화할 계획이 없는 경우", en: "You will not run the business" } },
  ] satisfies Array<{ name: T; who: T; gain: T; fit: T }>,
};

export const programs = {
  title: { ko: "산학협력", en: "University programs" } satisfies T,
  lead: {
    ko: "대학 산학협력단과 함께 기술 개발, 기술이전, 창업 관련 정부 과제를 기획하고 수행합니다.",
    en: "With university tech transfer offices, we link development, transfer and startups through public programs.",
  } satisfies T,
  items: [
    { name: { ko: "교원 기술개발 과제", en: "Faculty R&D" }, body: { ko: "개발한 기술을 대학이 출원하고 관련 기업에 이전합니다.", en: "Universities file patents and transfer them to companies." } },
    { name: { ko: "기술닥터", en: "Tech Doctor" }, body: { ko: "교원의 기술 자문을 기업과의 공동 개발로 연결합니다.", en: "Faculty advice grows into joint development." } },
    { name: { ko: "캡스톤 디자인", en: "Capstone design" }, body: { ko: "학생 설계 과제를 기업의 기술 수요와 연결합니다.", en: "Student projects tied to company tasks." } },
    { name: { ko: "All-Set 사업", en: "All-Set program" }, body: { ko: "대학 기술 기반의 사업화 지원 사업을 함께 준비합니다.", en: "Joint bids for programs based on university technology." } },
    { name: { ko: "교원 창업", en: "Faculty spin-offs" }, body: { ko: "교원의 연구 성과를 활용한 창업을 지원합니다.", en: "Companies founded on professors’ research." } },
  ] satisfies Array<{ name: T; body: T }>,
};
