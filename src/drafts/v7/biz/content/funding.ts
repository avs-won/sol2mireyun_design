/**
 * IP 금융 — 자금 5종 · 기술이전 자금 로드맵 · 준비 자료
 * 출처: 「IP금융컨설팅의 자금 종류 202608.pptx」(Step 01~05 순서 그대로), 「미래연 Group 회사 소개서.pptx」 36쪽
 */
import type { T } from "../i18n";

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
  { id: "repay", label: { ko: "갚는 자금", en: "Repayable" } },
  { id: "free", label: { ko: "갚지 않는 자금", en: "Non-repayable" } },
  { id: "equity", label: { ko: "투자로 받는 자금", en: "Investment" } },
];

export const funds: Fund[] = [
  {
    id: "loan",
    name: { ko: "대출 · 보증", en: "Loans & guarantees" },
    nature: { ko: "갚는 자금", en: "Repayable" },
    kinds: ["repay"],
    summary: { ko: "기술과 신용을 근거로 받는 정책 융자와 보증입니다.", en: "Policy loans and guarantees based on technology and credit." },
    from: {
      ko: ["기술보증기금", "신용보증기금", "신용보증재단", "중소벤처기업진흥공단", "농신보", "은행"],
      en: ["KOTEC", "KODIT", "Credit guarantee foundations", "KOSMES", "Banks"],
    },
    fit: { ko: "운전 · 시설자금이 가까운 시일에 필요한 회사", en: "Companies needing working or facility capital soon" },
    prepare: { ko: "재무제표, 보유 특허 목록, 자금 사용 계획", en: "Financial statements, patent list, use-of-funds plan" },
  },
  {
    id: "grant",
    name: { ko: "보조금", en: "Grants" },
    nature: { ko: "갚지 않는 자금", en: "Non-repayable" },
    kinds: ["free"],
    summary: {
      ko: "지방정부나 대학이 주관해 절차가 비교적 간단합니다. 보통 1억 원 미만입니다.",
      en: "Run by local governments or universities with simpler procedures, usually under KRW 100 million.",
    },
    from: { ko: ["지방정부", "대학", "주관기관"], en: ["Local governments", "Universities", "Host agencies"] },
    fit: { ko: "정부 지원을 처음 받아 보는 회사", en: "Companies applying for public support for the first time" },
    prepare: { ko: "공고별 신청 자격, 자부담 조건 확인", en: "Eligibility and self-funding terms of each call" },
  },
  {
    id: "rnd",
    name: { ko: "출연자금", en: "R&D funding" },
    nature: { ko: "갚지 않는 자금", en: "Non-repayable" },
    kinds: ["free"],
    summary: {
      ko: "중앙정부 부처의 연구개발 자금입니다. 전액 출연과 매칭 출연이 있고, 매칭은 기술료 조건을 함께 봅니다.",
      en: "R&D money from central ministries, as full or matching contributions. Matching projects may carry royalty terms.",
    },
    from: {
      ko: ["산업통상부", "중소벤처기업부", "과학기술정보통신부", "농림축산식품부", "해양수산부"],
      en: ["Trade & Industry", "SMEs & Startups", "Science & ICT", "Agriculture", "Oceans"],
    },
    fit: { ko: "개발 과제와 연구 인력이 있는 회사", en: "Companies with a project and a research team" },
    prepare: { ko: "과제 계획서, 연구 인력과 조직 현황", en: "Project plan, research staff and unit" },
  },
  {
    id: "linked",
    name: { ko: "투자연계", en: "Investment-linked" },
    nature: { ko: "투자 + 정부 자금", en: "Investment + public" },
    kinds: ["free", "equity"],
    summary: {
      ko: "투자를 먼저 받고, 그 투자를 근거로 정부 자금을 신청하는 매칭 방식입니다.",
      en: "Raise investment first, then apply for matching public funds on the strength of it.",
    },
    from: { ko: ["민간 투자사", "TIPS 등 매칭 사업"], en: ["Private investors", "Matching programs such as TIPS"] },
    fit: { ko: "투자 유치를 앞둔 기술 기업", en: "Technology companies about to raise investment" },
    prepare: { ko: "투자 계약 일정, 기술소개서, 사업 계획", en: "Deal schedule, technology brief, business plan" },
  },
  {
    id: "equity",
    name: { ko: "일반 투자", en: "Private investment" },
    nature: { ko: "지분으로 받는 자금", en: "Equity" },
    kinds: ["equity"],
    summary: {
      ko: "회계 건전성과 기술력을 근거로 국내외 투자를 유치합니다.",
      en: "Domestic and international investment backed by sound accounts and technology.",
    },
    from: { ko: ["국내 투자사", "해외 투자사", "크라우드펀딩"], en: ["Domestic investors", "Overseas investors", "Crowdfunding"] },
    fit: { ko: "매출과 시장이 보이고 크게 키우려는 회사", en: "Companies with traction and plans to scale" },
    prepare: { ko: "회계 자료, 기술소개서, 성장 계획", en: "Accounts, technology brief, growth plan" },
  },
];

export const fundingCopy = {
  homeTitle: { ko: "우리 회사에\n맞는 자금은\n{b}어느 계단{/b}일까요?", en: "Which step\nof funding\n{b}fits you?{/b}" } satisfies T,
  homeLead: {
    ko: "특허와 기술을 근거로 받을 수 있는 자금은 다섯 가지입니다. 계단을 눌러 성격과 조건을 비교해 보세요.",
    en: "Technology and patents can open five types of funding. Select a step to compare terms.",
  } satisfies T,
  filterLabel: { ko: "자금 성격으로 골라 보기", en: "Filter by type" } satisfies T,
  more: { ko: "다섯 가지 자금 비교표", en: "Compare all five" } satisfies T,
  tableTitle: { ko: "다섯 가지 자금,\n{b}한눈에 비교{/b}", en: "Five types of funding,\n{b}side by side{/b}" } satisfies T,
  from: { ko: "주는 곳", en: "Provided by" } satisfies T,
  fit: { ko: "맞는 회사", en: "Good fit for" } satisfies T,
  prepare: { ko: "준비할 것", en: "Prepare" } satisfies T,
  nature: { ko: "성격", en: "Type" } satisfies T,
  summary: { ko: "특징", en: "How it works" } satisfies T,
};

export const transfer = {
  title: { ko: "기술이전이 여는\n{b}네 단계 자금{/b}", en: "Four funding stages\n{b}opened by technology transfer{/b}" } satisfies T,
  lead: {
    ko: "기술이전을 조건으로 하는 정부 자금이 따로 있습니다. 이전받을 기술과 사업화 자금을 처음부터 함께 설계합니다.",
    en: "Some public funds require a technology transfer. We design the transfer and the funding together from the start.",
  } satisfies T,
  steps: [
    {
      name: { ko: "시드 머니", en: "Seed money" },
      body: { ko: "기술보증기금 기술혁신센터의 기술이전 사업화 자금(융자)으로 시작합니다.", en: "Start with transfer loans from KOTEC Technology Innovation Centers." },
      items: { ko: ["부채비율", "신용 · 이력", "기술 요건"], en: ["Debt ratio", "Credit and history", "Technology criteria"] },
    },
    {
      name: { ko: "인증", en: "Certification" },
      body: { ko: "다음 자금에 필요한 자격과 연구조직을 갖춥니다.", en: "Secure the status and R&D unit the next funding needs." },
      items: {
        ko: ["연구소기업", "기업부설연구소 · 전담부서", "벤처 · 이노비즈 · 메인비즈"],
        en: ["Research institute company", "Corporate R&D center", "Venture, Inno-Biz, Main-Biz"],
      },
    },
    {
      name: { ko: "정부 출연자금", en: "Government R&D" },
      body: { ko: "이전받은 기술을 제품으로 만드는 과제에 신청합니다.", en: "Apply for projects that turn the technology into products." },
      items: { ko: ["R&BD 과제", "R&D 과제"], en: ["R&BD projects", "R&D projects"] },
    },
    {
      name: { ko: "시설자금 · 투자", en: "Facilities & investment" },
      body: { ko: "생산과 확장 단계의 자금을 준비합니다.", en: "Prepare funding for production and expansion." },
      items: { ko: ["시설 · 협동화 자금", "TIPS", "국내외 투자"], en: ["Facility funds", "TIPS", "Domestic and overseas investment"] },
    },
  ] satisfies Array<{ name: T; body: T; items: T<string[]> }>,
  note: {
    ko: "기술보증기금 기술혁신센터(경기, 서울동부, 서울서부, 인천, 대덕)와 협력합니다.",
    en: "In cooperation with KOTEC Technology Innovation Centers in Gyeonggi, Seoul East, Seoul West, Incheon and Daedeok.",
  } satisfies T,
};

export const checklist = {
  title: { ko: "이만큼 있으면\n{b}바로 이야기할 수 있습니다{/b}", en: "With these in hand,\n{b}we can start right away{/b}" } satisfies T,
  lead: { ko: "가지고 있는 자료를 눌러 보세요. 모두 없어도 상담은 가능합니다.", en: "Tick what you already have. You can still consult us without all of them." } satisfies T,
  items: [
    { name: { ko: "최근 재무제표", en: "Recent financial statements" }, why: { ko: "보증 · 융자 가능 범위를 먼저 봅니다.", en: "Shows the range of guarantees and loans." } },
    { name: { ko: "보유 특허와 출원 목록", en: "Patents and applications" }, why: { ko: "가치평가와 IP 담보의 근거가 됩니다.", en: "The basis for valuation and IP collateral." } },
    { name: { ko: "자금의 용도와 시점", en: "Purpose and timing" }, why: { ko: "운전자금과 시설자금은 창구가 다릅니다.", en: "Working and facility capital go to different desks." } },
    { name: { ko: "인증 · 연구조직 현황", en: "Certifications and R&D unit" }, why: { ko: "신청할 수 있는 출연자금이 정해집니다.", en: "Decides which R&D calls you can enter." } },
    { name: { ko: "기술이전 이력", en: "Technology transfer record" }, why: { ko: "이전을 조건으로 하는 자금을 쓸 수 있습니다.", en: "Opens funds that require a transfer." } },
    { name: { ko: "올해 지원받은 사업", en: "Support received this year" }, why: { ko: "중복 지원 제한을 미리 확인합니다.", en: "Lets us check limits on overlapping support." } },
  ] satisfies Array<{ name: T; why: T }>,
  cta: { ko: "이 상태로 상담 신청", en: "Request a consultation" } satisfies T,
};

export const readyCount: Record<"ko" | "en", (n: number, total: number) => string> = {
  ko: (n, total) => `${total}가지 중 ${n}가지 준비됨`,
  en: (n, total) => `${n} of ${total} ready`,
};
