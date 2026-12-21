/**
 * 홈 문구 · 하위 페이지 머리 · 지금 필요한 것(과제 선택) · 5단계 · 자주 묻는 질문
 * 과제 선택 · 5단계 · 준비 자료는 초린님 시안(v7-biz)의 구성을 가져와 우리 자료 기준으로 다시 썼다.
 */
import type { BizPage, T } from "../i18n";

export const hero = {
  lead: {
    ko: "특허와 기술을 근거로 회사에 맞는 자금을 찾고,\n인증과 기술이전, 수요 기업까지 이어 드립니다.",
    en: "We use your patents and technology to find the right funding,\nthen carry on to certification, licensing and buyers.",
  } satisfies T,
  cta: { ko: "기업 사전진단", en: "Check your company" } satisfies T,
  cta2: { ko: "맞는 자금 찾기", en: "Find your funding" } satisfies T,
  stations: [
    { name: { ko: "기술", en: "Technology" }, note: { ko: "특허 · 연구 성과", en: "Patents, research" } },
    { name: { ko: "가치", en: "Value" }, note: { ko: "평가 · 인증", en: "Valuation, certification" } },
    { name: { ko: "성장", en: "Growth" }, note: { ko: "자금 · 시장", en: "Capital, market" } },
  ] satisfies Array<{ name: T; note: T }>,
};

export type Need = {
  id: string;
  label: T;
  area: T;
  page: BizPage;
  hash: string;
  steps: T<[string, string, string]>;
  prepare: T<string[]>;
};

export const needCopy = {
  title: { ko: "대표님, 지금\n{b}무엇이 필요하신가요?{/b}", en: "What does your company\n{b}need right now?{/b}" } satisfies T,
  order: { ko: "이렇게 진행합니다", en: "How we proceed" } satisfies T,
  prepare: { ko: "준비하면 좋은 자료", en: "Helpful to prepare" } satisfies T,
  more: { ko: "자세히 보기", en: "See details" } satisfies T,
};

export const needs: Need[] = [
  {
    id: "money",
    label: { ko: "사업화 자금이 필요합니다", en: "We need funding" },
    area: { ko: "IP 금융", en: "IP finance" },
    page: "finance",
    hash: "funding",
    steps: {
      ko: ["회계 · 신용 · 기술 현황을 확인합니다", "다섯 가지 자금 중 맞는 순서를 정합니다", "신청 자료를 준비하고 기관과 연결합니다"],
      en: ["Review accounts, credit and technology", "Decide which of five funding types comes first", "Prepare the application and connect you"],
    },
    prepare: { ko: ["재무제표", "자금 사용 계획", "보유 특허 목록"], en: ["Financial statements", "Use-of-funds plan", "Patent list"] },
  },
  {
    id: "patent",
    label: { ko: "특허가 있는데 쓰지 못합니다", en: "Our patents sit unused" },
    area: { ko: "기술사업화", en: "Commercialization" },
    page: "technology",
    hash: "routes",
    steps: {
      ko: ["특허마다 쓰임과 시장을 나눠 봅니다", "제품화 · 라이선스 · 이전 중 길을 고릅니다", "기술소개서를 만들어 제안을 시작합니다"],
      en: ["Sort each patent by use and market", "Choose between product, license or transfer", "Write the technology brief and start pitching"],
    },
    prepare: { ko: ["특허 등록증 · 출원서", "개발 단계", "시험 결과"], en: ["Patent documents", "Stage of development", "Test results"] },
  },
  {
    id: "cert",
    label: { ko: "기업 인증을 준비합니다", en: "We are preparing certifications" },
    area: { ko: "기업성장", en: "Corporate growth" },
    page: "growth",
    hash: "certification",
    steps: {
      ko: ["업력 · 인력 · 연구조직을 확인합니다", "지금 받을 수 있는 인증부터 고릅니다", "부족한 요건을 채우고 신청합니다"],
      en: ["Check age, staff and R&D unit", "Pick what you can obtain now", "Fill the gaps and apply"],
    },
    prepare: { ko: ["사업자등록증", "조직도 · 연구 인력", "보유 인증 목록"], en: ["Business registration", "Organisation and R&D staff", "Current certifications"] },
  },
  {
    id: "tax",
    label: { ko: "연구소기업을 세우고 싶습니다", en: "We want to found a research company" },
    area: { ko: "기업성장", en: "Corporate growth" },
    page: "growth",
    hash: "research-company",
    steps: {
      ko: ["이전받을 대학 · 연구소 기술을 찾습니다", "지분과 특구 본사 요건을 맞춥니다", "설립 후 전용 자금과 세금 감면을 신청합니다"],
      en: ["Find university or institute technology", "Meet the share and location rules", "Apply for dedicated funds and tax relief"],
    },
    prepare: { ko: ["관심 기술 분야", "주주 구성", "본사 이전 가능 여부"], en: ["Field of interest", "Shareholders", "Whether you can relocate"] },
  },
  {
    id: "buyer",
    label: { ko: "우리 기술을 살 회사를 찾습니다", en: "We are looking for buyers" },
    area: { ko: "기술사업화", en: "Commercialization" },
    page: "technology",
    hash: "marketing",
    steps: {
      ko: ["특허 데이터로 수요 기업을 추립니다", "회사마다 다른 제안서를 만듭니다", "먼저 연락하고 협의를 이어 갑니다"],
      en: ["Shortlist buyers from patent data", "Write a pitch for each company", "Make contact and carry the talks"],
    },
    prepare: { ko: ["기술 요약", "적용 가능한 제품", "이전 조건"], en: ["Technology summary", "Possible products", "Transfer terms"] },
  },
];

export const road = {
  title: { ko: "기술이 {b}시장에 닿기까지{/b}", en: "From technology {b}to market{/b}" } satisfies T,
  lead: { ko: "모든 단계를 밟을 필요는 없습니다. 회사가 서 있는 곳에서 시작합니다.", en: "You need not walk every step. We begin where your company stands." } satisfies T,
  steps: [
    { name: { ko: "현황 진단", en: "Diagnosis" }, body: { ko: "기술 · 재무 · 인증을 함께 봅니다.", en: "Technology, accounts and certifications." } },
    { name: { ko: "전략 수립", en: "Strategy" }, body: { ko: "목표 시장과 순서를 정합니다.", en: "Target market and order of work." } },
    { name: { ko: "기반 확보", en: "Foundation" }, body: { ko: "특허 · 인증 · 연구조직을 갖춥니다.", en: "Patents, certifications, R&D unit." } },
    { name: { ko: "자금 연계", en: "Funding" }, body: { ko: "맞는 자금을 골라 신청합니다.", en: "Choose the right funds and apply." } },
    { name: { ko: "시장 진입", en: "Market entry" }, body: { ko: "수요 기업을 만나 제안합니다.", en: "Meet buyers and pitch." } },
  ] satisfies Array<{ name: T; body: T }>,
};

export const trust = {
  title: { ko: "공공기관이 지정한\n{b}기술거래기관{/b}입니다", en: "A technology transaction agency\n{b}designated by public bodies{/b}" } satisfies T,
};

/** 자주 묻는 질문 — 배열에 추가하면 홈에 바로 나온다 (업데이트 가능한 콘텐츠 자리) */
export const notes = {
  title: { ko: "상담 전에\n{b}많이 묻는 질문{/b}", en: "Questions we hear\n{b}before a consultation{/b}" } satisfies T,
  items: [
    {
      q: { ko: "특허만 있으면 자금을 받을 수 있나요?", en: "Is a patent enough to get funding?" },
      a: {
        ko: "특허는 출발점입니다. 보증과 융자는 회계와 신용을, 출연자금은 과제 계획과 연구 인력을 함께 봅니다. 그래서 특허와 재무 · 조직 현황을 나란히 놓고 맞는 자금을 고릅니다.",
        en: "A patent is the starting point. Loans and guarantees also look at accounts and credit, and R&D funding looks at the project and team. We weigh all of these together to choose the right fund.",
      },
      page: "finance",
      hash: "funding",
    },
    {
      q: { ko: "보조금과 출연자금은 무엇이 다른가요?", en: "How do grants differ from R&D funding?" },
      a: {
        ko: "둘 다 갚는 자금이 아니지만 주관하는 곳과 규모가 다릅니다. 보조금은 지방정부나 대학이 주관해 절차가 간단하고 보통 1억 원 미만입니다. 출연자금은 중앙정부 부처의 연구개발 자금으로, 매칭 방식은 기술료 조건이 붙기도 합니다.",
        en: "Neither is repaid, but the host and scale differ. Grants run through local governments or universities, are simpler, and are usually under KRW 100 million. R&D funding comes from central ministries, and matching projects may carry royalty terms.",
      },
      page: "finance",
      hash: "funding",
    },
    {
      q: { ko: "연구소기업은 어떤 회사가 세울 수 있나요?", en: "Who can found a research institute company?" },
      a: {
        ko: "대학이나 정부출연연구기관의 기술을 이전받고, 그 기관이 지분 10% 이상을 가지며, 본사를 연구개발특구에 두는 회사입니다. 이미 운영 중인 회사라면 어떤 방식이 맞는지부터 함께 살펴봅니다.",
        en: "A company that takes a technology transfer from a university or public institute, gives that institute at least 10% of its shares, and has its head office in an R&D zone. For existing companies, we first look at which structure fits.",
      },
      page: "growth",
      hash: "research-company",
    },
    {
      q: { ko: "특허 출원도 솔투미래연에서 하나요?", en: "Do you also file patents?" },
      a: {
        ko: "출원과 심판은 같은 그룹의 국제특허법률사무소 미래연에서 변리사가 맡습니다. 자금과 사업화 계획을 공유하므로 처음부터 다시 설명하지 않으셔도 됩니다.",
        en: "Filing and trials are handled by the attorneys at Mireyun Patent & Law, in the same group. We share the plan, so you do not have to explain everything twice.",
      },
      page: "about",
      hash: "group",
    },
  ] satisfies Array<{ q: T; a: T; page: BizPage; hash: string }>,
  more: { ko: "관련 내용 보기", en: "Read more" } satisfies T,
};

export const pageHeads: Record<Exclude<BizPage, "home">, { title: T; lead: T }> = {
  about: {
    title: { ko: "특허를 자금과 사업으로\n{b}잇는 회사입니다{/b}", en: "We turn patents into\n{b}capital and business{/b}" },
    lead: { ko: "㈜솔투미래연은 미래연 그룹에서 기술사업화와 IP 금융, 기업성장을 맡고 있습니다.", en: "SOL2 MIREYUN Co., Ltd. handles commercialization, IP finance and corporate growth within the group." },
  },
  finance: {
    title: { ko: "자금에도\n{b}맞는 순서{/b}가 있습니다", en: "Funding works best\n{b}in the right order{/b}" },
    lead: { ko: "갚는 자금과 갚지 않는 자금, 투자로 받는 자금을 나눠 보고 회사가 지금 신청할 수 있는 것부터 시작합니다.", en: "We separate repayable, non-repayable and equity funding, and begin with what your company can apply for now." },
  },
  technology: {
    title: { ko: "기술을 설명하는 일에서\n{b}파는 일까지{/b}", en: "From explaining technology\n{b}to selling it{/b}" },
    lead: { ko: "쓰임과 시장을 정하고, 소개서를 만들고, 필요한 회사를 찾아가 협의까지 이어 갑니다.", en: "We define the use and market, write the brief, approach the right companies and carry the talks." },
  },
  growth: {
    title: { ko: "인증과 연구조직이\n{b}다음 문을 엽니다{/b}", en: "Certifications and R&D units\n{b}open the next door{/b}" },
    lead: { ko: "벤처 · 이노비즈 같은 기업 인증부터 연구소기업 설립까지, 회사가 받을 수 있는 것을 순서대로 갖춥니다.", en: "From venture and Inno-Biz status to founding a research institute company, we secure what fits in order." },
  },
  contact: {
    title: { ko: "여섯 가지만 답하면\n{b}시작점이 보입니다{/b}", en: "Answer six questions\n{b}to see where to start{/b}" },
    lead: { ko: "사전진단으로 회사 상황을 정리하고, 결과를 상담 신청서에 바로 붙일 수 있습니다.", en: "The check sums up your situation, and you can attach the result to your request." },
  },
};
