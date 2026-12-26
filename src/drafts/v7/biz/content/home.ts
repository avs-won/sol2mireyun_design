/**
 * 홈 문구 · 사업 분야 · 컨설팅 절차 · 자주 묻는 질문 · 하위 페이지 머리
 * 하위 페이지 제목은 메뉴 이름 그대로 쓴다 (구호를 제목으로 쓰지 않는다).
 */
import type { BizPage, T } from "../i18n";

export const hero = {
  lead: {
    ko: "㈜솔투미래연은 특허와 기술을 보유한 기업의 자금 조달, 기술거래, 기업인증을 지원하는 기술사업화 컨설팅 회사입니다.",
    en: "SOL2 MIREYUN is a commercialization consultancy that helps technology companies with funding, technology transfer and certification.",
  } satisfies T,
  cta: { ko: "상담 신청", en: "Contact us" } satisfies T,
  cta2: { ko: "사업 분야 보기", en: "Our services" } satisfies T,
  stations: [
    { name: { ko: "기술", en: "Technology" }, note: { ko: "특허·연구 성과", en: "Patents, research" } },
    { name: { ko: "가치", en: "Value" }, note: { ko: "평가·인증", en: "IP valuation" } },
    { name: { ko: "성장", en: "Growth" }, note: { ko: "자금·시장", en: "Capital, market" } },
  ] satisfies Array<{ name: T; note: T }>,
};

/** 홈 '사업 분야' — 링크는 nav의 하위 메뉴를 그대로 쓴다 */
export const areaCopy = {
  title: { ko: "사업 {b}분야{/b}", en: "Our {b}services{/b}" } satisfies T,
  more: { ko: "자세히 보기", en: "Learn more" } satisfies T,
  items: [
    {
      page: "finance",
      body: {
        ko: "정책자금 융자·보증, 정부지원사업, IP담보대출, 투자유치까지 기업에 맞는 자금을 찾아 신청을 지원합니다.",
        en: "We find funding that fits, from policy loans and grants to IP-backed loans and investment, and support the application.",
      },
    },
    {
      page: "technology",
      body: {
        ko: "기술을 보유한 대학·연구소·기업과 기술이 필요한 기업을 연결하고, 협상과 계약, 사업화 전략 수립을 지원합니다.",
        en: "We connect technology owners with companies that need it, and support negotiation, contracts and commercialization.",
      },
    },
    {
      page: "growth",
      body: {
        ko: "벤처·이노비즈·메인비즈 등 기업인증 취득과 기업부설연구소, 연구소기업 설립을 지원합니다.",
        en: "We support certifications such as Venture, Inno-Biz and Main-Biz, corporate R&D centers and research spin-offs.",
      },
    },
  ] satisfies Array<{ page: BizPage; body: T }>,
};

export const recordCopy = {
  title: { ko: "주요 {b}수행실적{/b}", en: "Selected {b}projects{/b}" } satisfies T,
  more: { ko: "수행실적 전체보기", en: "All projects" } satisfies T,
};

export const road = {
  title: { ko: "컨설팅 {b}절차{/b}", en: "Consulting {b}process{/b}" } satisfies T,
  lead: {
    ko: "현황 진단부터 시장 진입까지 다섯 단계로 진행하며, 기업 상황에 따라 필요한 단계만 진행할 수 있습니다.",
    en: "Five steps from diagnosis to market entry. You can take only the steps you need.",
  } satisfies T,
  steps: [
    { name: { ko: "현황 진단", en: "Diagnosis" }, body: { ko: "기술·재무·인증 현황 확인", en: "Technology, accounts, certifications" } },
    { name: { ko: "전략 수립", en: "Strategy" }, body: { ko: "목표 시장과 추진 일정 수립", en: "Target market and schedule" } },
    { name: { ko: "기반 확보", en: "Foundation" }, body: { ko: "특허·인증·연구조직 구축", en: "Patents, certifications, R&D unit" } },
    { name: { ko: "자금 연계", en: "Funding" }, body: { ko: "융자·정부지원·투자 신청", en: "Loans, grants, investment" } },
    { name: { ko: "시장 진입", en: "Market entry" }, body: { ko: "수요기업 발굴과 기술거래", en: "Buyers, licensing" } },
  ] satisfies Array<{ name: T; body: T }>,
};

export const trust = {
  title: { ko: "지정·{b}협력기관{/b}", en: "Designations and {b}partners{/b}" } satisfies T,
  credentials: { ko: "지정·선정", en: "Designations" } satisfies T,
  network: { ko: "협력기관", en: "Partner institutions" } satisfies T,
};

/** 자주 묻는 질문 — 배열에 추가하면 고객지원 페이지에 모두, 홈에 앞 4개가 나온다 */
export const faq = {
  title: { ko: "자주 묻는 {b}질문{/b}", en: "Frequently asked {b}questions{/b}" } satisfies T,
  all: { ko: "전체보기", en: "View all" } satisfies T,
  more: { ko: "관련 서비스 보기", en: "Related service" } satisfies T,
  items: [
    {
      q: { ko: "특허가 있으면 바로 자금을 신청할 수 있나요?", en: "Can we apply for funding as soon as we hold a patent?" },
      a: {
        ko: "특허만으로 결정되지는 않습니다. 융자와 보증은 재무와 신용 상태를, 정부 R&D 자금은 과제 계획과 연구 인력을 함께 심사합니다. 상담에서 특허와 재무, 조직 현황을 확인한 뒤 신청할 수 있는 자금을 안내합니다.",
        en: "A patent alone does not decide it. Loans and guarantees also review accounts and credit, and public R&D funding reviews the project plan and research staff. We look at all of these first, then tell you what you can apply for.",
      },
      page: "finance",
      hash: "patent-status",
    },
    {
      q: { ko: "보조금과 출연금은 어떻게 다른가요?", en: "How do subsidies differ from R&D contributions?" },
      a: {
        ko: "보조금은 주로 지방정부나 대학이 주관하며 절차가 비교적 간단하고 보통 1억 원 미만입니다. 출연금은 중앙정부 부처의 연구개발 자금으로, 사업에 따라 기업 부담금이나 기술료 조건이 있습니다.",
        en: "Subsidies are usually run by local governments or universities, with simpler procedures and amounts under KRW 100 million. R&D contributions come from central ministries and may require matching funds or royalties.",
      },
      page: "finance",
      hash: "grant",
    },
    {
      q: { ko: "연구소기업은 어떤 요건을 갖춰야 하나요?", en: "What does it take to found a research spin-off company?" },
      a: {
        ko: "대학이나 정부출연연구기관의 기술을 이전받고, 해당 기관이 지분 10% 이상을 보유하며, 본사를 연구개발특구에 두어야 합니다. 기존 기업이라면 어떤 방식으로 설립할 수 있는지부터 검토합니다.",
        en: "You need technology transferred from a university or public institute, at least 10% of shares held by that institute, and a head office in an R&D zone. For existing companies we first review which structure is possible.",
      },
      page: "growth",
      hash: "research-company",
    },
    {
      q: { ko: "특허 출원도 함께 맡길 수 있나요?", en: "Can you also handle patent filing?" },
      a: {
        ko: "특허 출원과 심판은 같은 그룹의 국제특허법률사무소 미래연에서 변리사가 진행합니다. 솔투미래연과 자료를 공유하므로 두 곳에 따로 설명하지 않으셔도 됩니다.",
        en: "Filing and trials are handled by the patent attorneys of Mireyun Patent & Law in the same group. We share your materials, so you do not have to explain everything twice.",
      },
      page: "about",
      hash: "group",
    },
    {
      q: { ko: "이노비즈와 메인비즈는 창업 초기에도 받을 수 있나요?", en: "Can a newly founded company obtain Inno-Biz or Main-Biz?" },
      a: {
        ko: "두 인증은 업력 3년 이상인 중소기업이 대상입니다. 3년이 되지 않았다면 벤처기업 확인과 기업부설연구소·전담부서 설립을 먼저 검토하는 것이 일반적입니다.",
        en: "Both are for SMEs with at least three years in business. Before that, companies usually look at venture confirmation and an R&D unit first.",
      },
      page: "growth",
      hash: "certification",
    },
    {
      q: { ko: "보유한 기술을 판매하고 싶은데 무엇을 준비해야 하나요?", en: "We want to sell our technology. What should we prepare?" },
      a: {
        ko: "특허 등록증이나 출원서, 개발 단계를 알 수 있는 자료, 시험 결과가 있으면 충분합니다. 이를 바탕으로 기술소개서(SMK)를 만들고 수요기업을 찾습니다.",
        en: "Patent documents, a note on the development stage and any test results are enough. We use them to write a technology brief and look for buyers.",
      },
      page: "technology",
      hash: "brokerage",
    },
    {
      q: { ko: "상담 전에 기술 자료를 보내야 하나요?", en: "Should we send technical documents before the consultation?" },
      a: {
        ko: "아직 공개하지 않은 기술의 상세 내용은 온라인 신청서에 적지 않으시는 것이 좋습니다. 상담 일정을 정한 뒤 필요한 자료를 따로 안내해 드립니다.",
        en: "Please do not put undisclosed technical details in the online form. We will tell you what is needed once a consultation is arranged.",
      },
      page: "contact",
      hash: "form",
    },
  ] satisfies Array<{ q: T; a: T; page: BizPage; hash: string }>,
};

export const contactBand = {
  title: { ko: "컨설팅이 필요하신가요?", en: "Need our help?" } satisfies T,
  body: { ko: "상담 분야와 회사 현황을 남겨 주시면 담당자가 확인 후 연락드립니다.", en: "Leave your topic and a short note about your company, and we will get back to you." } satisfies T,
  form: { ko: "온라인 상담 신청", en: "Contact form" } satisfies T,
  check: { ko: "기업 사전진단", en: "Company check" } satisfies T,
};

export const pageHeads: Record<Exclude<BizPage, "home">, { title: T; lead: T }> = {
  about: {
    title: { ko: "회사소개", en: "Company" },
    lead: { ko: "㈜솔투미래연은 미래연 그룹의 기술사업화·IP금융 전문회사입니다.", en: "SOL2 MIREYUN Co., Ltd. is the commercialization and IP finance company of the group." },
  },
  finance: {
    title: { ko: "IP금융", en: "IP finance" },
    lead: { ko: "특허와 기술을 근거로 융자·보증, 정부지원사업, 투자유치를 지원합니다.", en: "Loans, guarantees, government grants and investment on the strength of your patents and technology." },
  },
  technology: {
    title: { ko: "기술거래·사업화", en: "Technology transfer" },
    lead: { ko: "기술이전 중개와 기술마케팅, 사업화 전략 수립, 산학협력 과제를 수행합니다.", en: "Brokerage, technology marketing, commercialization strategy and university programs." },
  },
  growth: {
    title: { ko: "기업인증·연구소", en: "Certification & R&D centers" },
    lead: { ko: "기업인증 취득과 기업부설연구소, 연구소기업 설립을 지원합니다.", en: "Support for certifications, corporate R&D centers and research spin-off companies." },
  },
  results: {
    title: { ko: "수행실적", en: "Track record" },
    lead: { ko: "미래연 그룹이 수행한 IP 컨설팅과 사업화 컨설팅, 특허맵·기술조사 실적입니다.", en: "IP consulting, commercialization and patent research projects carried out by the group." },
  },
  contact: {
    title: { ko: "고객지원", en: "Support" },
    lead: { ko: "온라인 상담 신청과 컨설팅 절차, 자주 묻는 질문을 안내합니다.", en: "Contact form, consulting process and frequently asked questions." },
  },
};
