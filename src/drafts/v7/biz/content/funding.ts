/**
 * IP금융 — 서비스 4종 · 기술이전 연계자금 · 자금 유형 비교 · 준비 자료
 * 출처: 「IP금융컨설팅의 자금 종류 202608.pptx」(Step 01~05 순서 그대로), 「미래연 Group 회사 소개서.pptx」 36쪽,
 *       「통합 사업계획서 확장본.pptx」 IP금융·정부자금 컨설팅(정책융자 / 출연·지원자금 / IP금융)
 */
import type { T } from "../i18n";
import { serviceUi, type Service } from "./service";

export type FundKind = "repay" | "free" | "equity";

export type Fund = {
  id: string;
  name: T;
  nature: T;
  kinds: FundKind[];
  summary: T;
  from: T<string[]>;
  fit: T;
  prepare: T;
};

export const fundFilters: Array<{ id: FundKind | "all"; label: T }> = [
  { id: "all", label: { ko: "전체", en: "All" } },
  { id: "repay", label: { ko: "상환", en: "Repayable" } },
  { id: "free", label: { ko: "비상환", en: "Non-repayable" } },
  { id: "equity", label: { ko: "투자", en: "Investment" } },
];

export const funds: Fund[] = [
  {
    id: "loan",
    name: { ko: "융자·보증", en: "Loans & guarantees" },
    nature: { ko: "상환 자금", en: "Repayable" },
    kinds: ["repay"],
    summary: { ko: "기술과 신용을 근거로 받는 정책 융자와 보증입니다.", en: "Policy loans and guarantees based on technology and credit." },
    from: {
      ko: ["기술보증기금", "신용보증기금", "신용보증재단", "중소벤처기업진흥공단", "농신보", "은행"],
      en: ["KOTEC", "KODIT", "Credit guarantee foundations", "KOSMES", "Banks"],
    },
    fit: { ko: "운전·시설자금이 필요한 기업", en: "Companies needing working or facility capital soon" },
    prepare: { ko: "재무제표, 보유 특허 목록, 자금 사용 계획", en: "Financial statements, patent list, use-of-funds plan" },
  },
  {
    id: "grant",
    name: { ko: "보조금", en: "Grants" },
    nature: { ko: "비상환 자금", en: "Non-repayable" },
    kinds: ["free"],
    summary: {
      ko: "지방정부나 대학이 주관해 절차가 비교적 간단합니다. 보통 1억 원 미만입니다.",
      en: "Run by local governments or universities with simpler procedures, usually under KRW 100 million.",
    },
    from: { ko: ["지방정부", "대학", "주관기관"], en: ["Local governments", "Universities", "Host agencies"] },
    fit: { ko: "정부지원사업을 처음 신청하는 기업", en: "Companies applying for public support for the first time" },
    prepare: { ko: "공고별 신청 자격, 자부담 조건 확인", en: "Eligibility and self-funding terms of each call" },
  },
  {
    id: "rnd",
    name: { ko: "출연금", en: "R&D funding" },
    nature: { ko: "비상환 자금", en: "Non-repayable" },
    kinds: ["free"],
    summary: {
      ko: "중앙정부 부처의 연구개발 자금입니다. 전액 출연과 매칭 출연이 있고, 매칭 출연은 기술료 조건이 있을 수 있습니다.",
      en: "R&D money from central ministries, as full or matching contributions. Matching projects may carry royalty terms.",
    },
    from: {
      ko: ["산업통상부", "중소벤처기업부", "과학기술정보통신부", "농림축산식품부", "해양수산부"],
      en: ["Trade & Industry", "SMEs & Startups", "Science & ICT", "Agriculture", "Oceans"],
    },
    fit: { ko: "개발 과제와 연구 인력이 있는 기업", en: "Companies with a project and a research team" },
    prepare: { ko: "과제 계획서, 연구 인력과 조직 현황", en: "Project plan, research staff and unit" },
  },
  {
    id: "linked",
    name: { ko: "투자연계 자금", en: "Investment-linked" },
    nature: { ko: "투자·정부 매칭", en: "Investment + public" },
    kinds: ["free", "equity"],
    summary: {
      ko: "민간 투자를 먼저 유치하고, 이를 근거로 정부 자금을 신청하는 매칭 방식입니다.",
      en: "Raise investment first, then apply for matching public funds on the strength of it.",
    },
    from: { ko: ["민간 투자사", "TIPS 등 매칭 사업"], en: ["Private investors", "Matching programs such as TIPS"] },
    fit: { ko: "투자 유치를 앞둔 기술 기업", en: "Technology companies about to raise investment" },
    prepare: { ko: "투자 계약 일정, 기술소개서, 사업 계획", en: "Deal schedule, technology brief, business plan" },
  },
  {
    id: "equity",
    name: { ko: "일반 투자", en: "Private investment" },
    nature: { ko: "지분 투자", en: "Equity" },
    kinds: ["equity"],
    summary: {
      ko: "회계 건전성과 기술력을 근거로 국내외 투자를 유치합니다.",
      en: "Domestic and international investment backed by sound accounts and technology.",
    },
    from: { ko: ["국내 투자사", "해외 투자사", "크라우드펀딩"], en: ["Domestic investors", "Overseas investors", "Crowdfunding"] },
    fit: { ko: "매출이 발생하고 사업 확장을 준비하는 기업", en: "Companies with traction and plans to scale" },
    prepare: { ko: "회계 자료, 기술소개서, 성장 계획", en: "Accounts, technology brief, growth plan" },
  },
];

export const financeServices: Service[] = [
  {
    id: "loan",
    name: { ko: "정책자금 융자·보증", en: "Policy loans and guarantees" },
    lead: {
      ko: "운전자금이나 시설자금이 필요한 기업에 맞는 정책 융자와 보증을 찾아 신청을 지원합니다.",
      en: "We find policy loans and guarantees for working or facility capital and support the application.",
    },
    work: {
      ko: ["융자·보증 사업 탐색", "신청 요건과 재무·신용 현황 검토", "사업계획서와 신청서류 작성 지원"],
      en: ["Search for suitable loan and guarantee programs", "Review of eligibility, accounts and credit", "Help with the business plan and application documents"],
    },
    spec: [
      { label: serviceUi.target, value: { ko: "운전자금·시설자금이 필요한 중소기업", en: "SMEs that need working or facility capital" } },
      {
        label: serviceUi.partner,
        value: {
          ko: "기술보증기금, 신용보증기금, 신용보증재단, 중소벤처기업진흥공단, 농신보, 은행",
          en: "KOTEC, KODIT, credit guarantee foundations, KOSMES, banks",
        },
      },
      { label: serviceUi.prepare, value: { ko: "재무제표, 자금 사용 계획, 보유 특허 목록", en: "Financial statements, use-of-funds plan, patent list" } },
    ],
  },
  {
    id: "grant",
    name: { ko: "정부지원사업", en: "Government grants" },
    lead: {
      ko: "중앙정부 부처와 지방정부의 보조금, 연구개발 출연금 사업을 찾아 과제 기획부터 신청까지 지원합니다.",
      en: "We find subsidies and R&D contributions from central and local government, and support you from project planning to application.",
    },
    work: {
      ko: ["사업화 지원사업·R&D 과제 탐색", "R&D 과제 기획", "사업계획서와 신청자료 작성 지원", "기업 부담금, 기술료, 중복 지원 제한 확인"],
      en: ["Search for commercialization and R&D programs", "R&D project planning", "Help with the business plan and application", "Check of matching funds, royalties and overlap limits"],
    },
    spec: [
      { label: serviceUi.target, value: { ko: "제품·기술을 개발 중이거나 사업화를 준비하는 기업", en: "Companies developing or commercializing a product" } },
      {
        label: serviceUi.partner,
        value: {
          ko: "산업통상부, 중소벤처기업부, 과학기술정보통신부, 농림축산식품부, 해양수산부, 지방정부, 대학",
          en: "Ministries of trade and industry, SMEs, science and ICT, agriculture and oceans, local governments, universities",
        },
      },
      { label: serviceUi.prepare, value: { ko: "과제 개요, 연구 인력과 조직 현황, 기존 지원 이력", en: "Project outline, research staff, previous support" } },
    ],
  },
  {
    id: "ip-loan",
    name: { ko: "IP담보·가치평가", en: "IP-backed loans and valuation" },
    lead: {
      ko: "보유한 특허의 가치를 평가받아 담보대출이나 보증으로 연결합니다.",
      en: "We have your patents valued and connect them to loans or guarantees.",
    },
    work: {
      ko: ["보유 특허의 권리 상태와 활용도 검토", "IP 가치평가 연계", "IP 담보대출·보증 연계"],
      en: ["Review of patent status and use", "IP valuation", "Connection to IP-backed loans and guarantees"],
    },
    spec: [
      { label: serviceUi.target, value: { ko: "등록 특허를 보유하고 사업에 활용 중인 기업", en: "Companies using granted patents in their business" } },
      { label: serviceUi.partner, value: { ko: "우리은행, IBK기업은행, 하나은행, KB국민은행, 기술보증기금", en: "Woori, IBK, Hana, KB Kookmin, KOTEC" } },
      { label: serviceUi.prepare, value: { ko: "특허 등록증, 특허 적용 제품과 매출 자료, 재무제표", en: "Patent certificates, products and sales using the patent, financial statements" } },
    ],
  },
  {
    id: "invest",
    name: { ko: "투자유치", en: "Investment" },
    lead: {
      ko: "투자유치 전략을 세우고 투자자에게 제시할 자료를 준비합니다. 투자와 연계되는 정부사업도 함께 검토합니다.",
      en: "We plan the raise, prepare investor materials and review public programs linked to investment.",
    },
    work: {
      ko: ["투자유치 전략과 일정 수립", "사업계획서·기술소개서 작성 지원", "TIPS 등 투자연계 정부사업 검토", "VC·크라우드펀딩 활용 전략 수립"],
      en: ["Fundraising strategy and schedule", "Help with the business plan and technology brief", "Review of investment-linked programs such as TIPS", "VC and crowdfunding strategy"],
    },
    spec: [
      { label: serviceUi.target, value: { ko: "매출이나 시장 반응을 확인하고 사업 확장을 준비하는 기업", en: "Companies with early traction that plan to expand" } },
      { label: { ko: "투자 유형", en: "Types" }, value: { ko: "국내외 투자사, 크라우드펀딩, 투자연계형 정부사업", en: "Domestic and overseas investors, crowdfunding, investment-linked programs" } },
      { label: serviceUi.prepare, value: { ko: "회계 자료, 기술소개서, 성장 계획", en: "Accounts, technology brief, growth plan" } },
    ],
  },
];

export const fundingCopy = {
  homeTitle: { ko: "기업 단계별\n{b}지원 자금{/b}", en: "Funding for\n{b}each stage{/b}" } satisfies T,
  homeLead: {
    ko: "솔투미래연이 신청을 지원하는 자금은 성격에 따라 다섯 가지로 나뉩니다. 자금별 특징과 준비 자료를 확인하실 수 있습니다.",
    en: "The funding we help with falls into five types. See how each works and what to prepare.",
  } satisfies T,
  filterLabel: { ko: "자금 성격", en: "Type of funding" } satisfies T,
  more: { ko: "IP금융 서비스 보기", en: "IP finance services" } satisfies T,
  tableTitle: { ko: "자금 유형 {b}비교{/b}", en: "Funding types {b}compared{/b}" } satisfies T,
  from: { ko: "주관 기관", en: "Provided by" } satisfies T,
  fit: { ko: "적합 기업", en: "Good fit for" } satisfies T,
  prepare: { ko: "준비 자료", en: "Prepare" } satisfies T,
  nature: { ko: "성격", en: "Type" } satisfies T,
  summary: { ko: "특징", en: "How it works" } satisfies T,
};

export const transfer = {
  title: { ko: "기술이전 연계자금", en: "Transfer-linked funding" } satisfies T,
  lead: {
    ko: "기술이전을 받은 기업이 신청할 수 있는 자금입니다. 도입할 기술을 정하는 단계에서 자금 계획을 함께 세웁니다.",
    en: "Funding open to companies that take a technology transfer. We plan the funding while choosing the technology.",
  } satisfies T,
  steps: [
    {
      name: { ko: "초기 자금", en: "Early funding" },
      body: { ko: "기술보증기금 기술혁신센터의 기술이전 사업화 자금(융자)을 신청합니다.", en: "Start with transfer loans from KOTEC Technology Innovation Centers." },
      items: { ko: ["부채비율", "신용·이력", "기술 요건"], en: ["Debt ratio", "Credit and history", "Technology criteria"] },
    },
    {
      name: { ko: "인증 취득", en: "Certification" },
      body: { ko: "정부 과제 신청에 필요한 인증과 연구조직을 갖춥니다.", en: "Secure the status and R&D unit the next funding needs." },
      items: {
        ko: ["연구소기업", "기업부설연구소·전담부서", "벤처·이노비즈·메인비즈"],
        en: ["Research institute company", "Corporate R&D center", "Venture, Inno-Biz, Main-Biz"],
      },
    },
    {
      name: { ko: "정부 출연금", en: "Government R&D" },
      body: { ko: "이전받은 기술의 제품화 과제를 신청합니다.", en: "Apply for projects that turn the technology into products." },
      items: { ko: ["R&BD 과제", "R&D 과제"], en: ["R&BD projects", "R&D projects"] },
    },
    {
      name: { ko: "시설자금·투자", en: "Facilities & investment" },
      body: { ko: "생산과 확장 단계의 자금을 준비합니다.", en: "Prepare funding for production and expansion." },
      items: { ko: ["시설·협동화 자금", "TIPS", "국내외 투자"], en: ["Facility funds", "TIPS", "Domestic and overseas investment"] },
    },
  ] satisfies Array<{ name: T; body: T; items: T<string[]> }>,
  note: {
    ko: "기술보증기금 기술혁신센터(경기, 서울동부, 서울서부, 인천, 대덕)와 협력합니다.",
    en: "In cooperation with KOTEC Technology Innovation Centers in Gyeonggi, Seoul East, Seoul West, Incheon and Daedeok.",
  } satisfies T,
};

/**
 * 특허 보유 현황별 자금 안내 — 출처: 기존 사이트(sol2mireyun.com) "IP Financing"(`src/content/value.ts`의 rating)
 *  - 기존의 별점(★5 · ★3)은 승인 가능성처럼 읽혀 쓰지 않고, 검토할 자금과 먼저 할 일로 풀어 썼다
 *  - 없음일 때의 권리 확보 방법 3가지(양수 · 실시권 · 신규 출원)는 기존 사이트 "지식재산권 획득 방안" 그대로
 *  - 출원 중 IP담보가 '등록 후'인 이유: 특허를 받을 수 있는 권리는 질권의 목적이 될 수 없다(특허법 제37조 제2항)
 * `ref`는 같은 페이지의 서비스 id → 이름은 financeServices · transfer에서 가져온다
 */
export type FundRef = "loan" | "grant" | "ip-loan" | "transfer";

export type PatentCase = {
  id: "granted" | "pending" | "none";
  name: T;
  body: T;
  funds: Array<{ ref: FundRef; note: T }>;
  stepsLabel: T;
  steps: Array<{ text: T; to?: "brokerage" | "ip" }>;
};

export const patentGuide = {
  title: { ko: "특허 보유 현황별 {b}자금 안내{/b}", en: "Funding by {b}patent status{/b}" } satisfies T,
  lead: {
    ko: "융자·보증과 정부지원사업에서 특허는 기업의 기술력을 보여 주는 자료로 쓰입니다. 보유 현황에 따라 검토할 자금과 먼저 할 일을 정리했습니다.",
    en: "Loan, guarantee and grant reviews look at patents as evidence of your technology. Here is what to consider, and what to do first, for each status.",
  } satisfies T,
  fundsLabel: { ko: "검토할 자금", en: "Funding to consider" } satisfies T,
  cases: [
    {
      id: "granted",
      name: { ko: "등록 특허 보유", en: "Granted patent" },
      body: { ko: "등록 특허를 담보나 보증의 근거로 활용할 수 있습니다.", en: "A granted patent can support a secured loan or a guarantee." },
      funds: [
        { ref: "ip-loan", note: { ko: "특허 가치평가 후 담보대출이나 보증 검토", en: "Valuation first, then a secured loan or guarantee" } },
        { ref: "loan", note: { ko: "재무·신용 자료와 함께 특허를 기술 자료로 제출", en: "Patents submitted alongside accounts and credit records" } },
        { ref: "grant", note: { ko: "특허 기술의 제품화·R&D 과제 신청", en: "R&D and product development projects using the patent" } },
      ],
      stepsLabel: { ko: "먼저 할 일", en: "Do first" },
      steps: [
        { text: { ko: "특허권 존속 여부와 등록료 납부 확인", en: "Check that the patent is in force and fees are paid" } },
        { text: { ko: "특허를 적용한 제품과 매출 자료 정리", en: "Gather products and sales records that use the patent" } },
      ],
    },
    {
      id: "pending",
      name: { ko: "특허 출원 중", en: "Patent pending" },
      body: { ko: "등록 전이라도 사업화 계획과 함께 자금을 검토할 수 있습니다.", en: "Funding can be considered before grant, together with a business plan." },
      funds: [
        { ref: "grant", note: { ko: "출원 기술의 개발·사업화 과제 신청", en: "Projects to develop and commercialize the technology" } },
        { ref: "loan", note: { ko: "재무·신용과 사업 계획을 중심으로 검토", en: "Based mainly on accounts, credit and the business plan" } },
        { ref: "ip-loan", note: { ko: "특허가 등록된 뒤 검토", en: "Considered once the patent is granted" } },
      ],
      stepsLabel: { ko: "먼저 할 일", en: "Do first" },
      steps: [
        { text: { ko: "출원 내용과 심사 진행 상황 확인", en: "Review the application and its examination status" } },
        { text: { ko: "사업화 계획과 자금 사용 계획 작성", en: "Write the business plan and use-of-funds plan" } },
      ],
    },
    {
      id: "none",
      name: { ko: "출원·등록 특허 없음", en: "No patent or application" },
      body: { ko: "특허를 확보할 방법을 정하고 그에 맞춰 자금 계획을 세웁니다.", en: "Decide how to secure a patent, then plan the funding around it." },
      funds: [
        { ref: "transfer", note: { ko: "특허를 이전받아 사업화하는 기업 대상", en: "For companies commercializing a transferred patent" } },
        { ref: "loan", note: { ko: "재무·신용을 중심으로 검토", en: "Based mainly on accounts and credit" } },
        { ref: "grant", note: { ko: "공고별 신청 자격 확인", en: "Check the eligibility terms of each call" } },
      ],
      stepsLabel: { ko: "권리 확보 방법", en: "Ways to secure rights" },
      steps: [
        { text: { ko: "등록 특허 양수", en: "Buy a granted patent" }, to: "brokerage" },
        { text: { ko: "등록 특허의 실시권 취득", en: "License a granted patent" }, to: "brokerage" },
        { text: { ko: "신규 출원", en: "File a new application" }, to: "ip" },
      ],
    },
  ] satisfies PatentCase[] as PatentCase[],
  note: {
    ko: "특허만으로 자금 지원이 결정되지는 않습니다. 기관은 재무와 신용, 사업 계획을 함께 심사합니다.",
    en: "A patent alone does not decide funding. Institutions also review accounts, credit and the business plan.",
  } satisfies T,
  check: { ko: "기업 사전진단", en: "Company check" } satisfies T,
};

export const checklist = {
  title: { ko: "상담 {b}준비 자료{/b}", en: "What to {b}prepare{/b}" } satisfies T,
  lead: { ko: "아래 자료가 있으면 첫 상담에서 신청 가능한 자금을 바로 검토할 수 있습니다. 일부만 있어도 상담은 가능합니다.", en: "With these we can review your options at the first meeting. You can still consult us with only some of them." } satisfies T,
  items: [
    { name: { ko: "최근 재무제표", en: "Recent financial statements" }, why: { ko: "융자·보증 신청 가능 여부 검토", en: "Shows the range of guarantees and loans." } },
    { name: { ko: "보유 특허와 출원 목록", en: "Patents and applications" }, why: { ko: "IP 가치평가와 담보 검토", en: "The basis for valuation and IP collateral." } },
    { name: { ko: "자금 용도와 필요 시점", en: "Purpose and timing" }, why: { ko: "운전자금·시설자금 구분", en: "Working and facility capital go to different desks." } },
    { name: { ko: "인증·연구조직 현황", en: "Certifications and R&D unit" }, why: { ko: "신청 가능한 정부 과제 확인", en: "Decides which R&D calls you can enter." } },
    { name: { ko: "기술이전 이력", en: "Technology transfer record" }, why: { ko: "기술이전 연계자금 검토", en: "Opens funds that require a transfer." } },
    { name: { ko: "최근 지원받은 정부사업", en: "Support received this year" }, why: { ko: "중복 지원 제한 확인", en: "Lets us check limits on overlapping support." } },
  ] satisfies Array<{ name: T; why: T }>,
  cta: { ko: "상담 신청", en: "Contact us" } satisfies T,
};

export const readyCount: Record<"ko" | "en", (n: number, total: number) => string> = {
  ko: (n, total) => `${total}가지 중 ${n}가지 준비됨`,
  en: (n, total) => `${n} of ${total} ready`,
};
