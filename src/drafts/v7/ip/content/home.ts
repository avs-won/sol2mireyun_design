/**
 * 페이지 문구 (홈 · 하위 페이지 머리 · 상담) — 사실 주장은 firm.ts · practice.ts · results.ts 출처를 따른다.
 * 카피 원칙(요구사항 3-3): 대형 수치 강조 · 비교 유발 표현("국내 최고" 등) 쓰지 않음.
 */
import type { Locale } from "../i18n";

export type PillarIcon = "examiner" | "data" | "relay";

export const homeCopy: Record<
  Locale,
  {
    heroKicker: string;
    heroTitle: string;
    heroLead: string;
    heroCta: string;
    heroCta2: string;
    heroVisualLabel: string;
    heroStages: { label: string; desc: string }[];
    strategicLabel: string;
    fieldsLabel: string;
    quick: Array<{ label: string; desc: string; page: "contact" | "results" | "practice"; hash: string }>;
    statement: string;
    pillarsKicker: string;
    pillarsTitle: string;
    pillars: Array<{ title: string; body: string; icon: PillarIcon }>;
    practiceKicker: string;
    practiceTitle: string;
    practiceLead: string;
    practiceTiles: Array<{ title: string; body: string; hash: string }>;
    bizTile: { title: string; body: string };
    flowKicker: string;
    flowTitle: string;
    flowLead: string;
    diagKicker: string;
    diagTitle: string;
    diagLead: string;
    fieldsKicker: string;
    fieldsTitle: string;
    fieldsLead: string;
    fieldsLink: string;
    attorneyKicker: string;
    attorneyLink: string;
    ctaTitle: string;
    ctaBody: string;
  }
> = {
  ko: {
    heroKicker: "국제특허법률사무소 미래연",
    heroTitle: "기술이 {em}권리{/em}가 되고,\n권리가 사업이 되도록.",
    heroLead:
      "선행기술조사부터 명세서, 심사 대응, 등록 이후의 관리까지. 출원하는 순간부터 기술이전과 사업화를 함께 설계합니다.",
    heroCta: "특허 상담 신청",
    heroCta2: "업무 분야 보기",
    heroVisualLabel: "아이디어가 사업이 되기까지",
    heroStages: [
      { label: "아이디어", desc: "기술 개요 · 발명 인터뷰" },
      { label: "특허권", desc: "선행조사 · 명세서 · 등록" },
      { label: "사업화", desc: "기술이전 · IP 금융 연계" },
    ],
    strategicLabel: "12대 국가전략기술",
    fieldsLabel: "함께한 기술 분야",
    quick: [
      { label: "특허 사전진단", desc: "우리 기술, 특허가 될까요?", page: "contact", hash: "diagnosis" },
      { label: "업무 분야", desc: "선행조사 · 출원 · 분쟁 대응", page: "practice", hash: "research" },
      { label: "수행 실적", desc: "분야별 컨설팅 기록", page: "results", hash: "list" },
    ],
    statement:
      "특허는 서랍 속 서류가 아니라 사업을 지키는 권리입니다. 그래서 미래연은 출원 전에 데이터를 먼저 보고, 등록 뒤의 쓰임까지 함께 그립니다.",
    pillarsKicker: "왜 미래연인가",
    pillarsTitle: "심사를 해 본 눈으로\n출원을 설계합니다",
    pillars: [
      {
        title: "前 특허청 심사관 대표 변리사",
        body: "반도체 · 디스플레이 연구원과 특허청 심사관을 거친 대표 변리사가 기술과 심사 양쪽의 시각으로 직접 검토합니다.",
        icon: "examiner",
      },
      {
        title: "데이터로 시작하는 출원",
        body: "102개국 특허 원문을 기준으로 선행기술을 조사하고, 핵심 특허와 시장을 함께 읽은 뒤 청구항을 세웁니다.",
        icon: "data",
      },
      {
        title: "등록 이후까지 이어지는 연결",
        body: "그룹의 ㈜솔투미래연과 함께 기술이전 · IP 금융 · 연구소기업까지 이어 갑니다. 권리가 쓰이는 곳까지 동행합니다.",
        icon: "relay",
      },
    ],
    practiceKicker: "업무 분야",
    practiceTitle: "권리화의 모든 단계를\n한 팀이 맡습니다",
    practiceLead: "출원 전 조사부터 분쟁 대응까지, 필요한 단계에서 바로 시작할 수 있습니다.",
    practiceTiles: [
      { title: "선행기술조사 · 특허맵", body: "출원 전, 데이터로 먼저 확인합니다.", hash: "research" },
      { title: "출원 · 명세서", body: "사업화를 고려한 명세서와 청구항.", hash: "filing" },
      { title: "등급별 특허 관리", body: "S · A · B · C 등급별로 다르게 관리합니다.", hash: "grades" },
      { title: "심사 · 분쟁 대응", body: "최신 심사 기준과 해외 분쟁에 대비합니다.", hash: "trends" },
      { title: "대학 · 연구기관", body: "산학협력단의 행정 부담까지 덜어 드립니다.", hash: "university" },
    ],
    bizTile: { title: "기술이전 · IP 금융", body: "그룹 ㈜솔투미래연과 이어서 진행합니다." },
    flowKicker: "출원 절차",
    flowTitle: "아이디어에서 등록까지,\n다섯 단계로 진행합니다",
    flowLead: "각 단계는 담당 변리사가 직접 맡고, 진행 상황과 법정 기한을 미리 알려 드립니다.",
    diagKicker: "특허 사전진단",
    diagTitle: "우리 기술,\n특허가 될까요?",
    diagLead: "다섯 가지 질문에 답하면 상담 전에 확인할 점을 정리해 드립니다. 답변은 상담을 신청할 때만 함께 전달됩니다.",
    fieldsKicker: "기술 분야",
    fieldsTitle: "전자 · 소재 · ICT부터\n생활 기술까지",
    fieldsLead: "국가전략기술 분야의 용어와 심사 흐름을 명세서에 반영합니다. 그동안 함께한 분야를 실적에서 확인할 수 있습니다.",
    fieldsLink: "수행 실적 보기",
    attorneyKicker: "대표 변리사",
    attorneyLink: "사무소 소개 보기",
    ctaTitle: "출원 일정이 정해져 있다면,\n지금 먼저 이야기해 주세요.",
    ctaBody: "기술 개요와 일정만 알려 주시면 담당 변리사가 검토한 뒤 연락드립니다.",
  },
  en: {
    heroKicker: "Mireyun International Patent & Law Firm",
    heroTitle: "Turning technology into {em}rights{/em},\nand rights into business.",
    heroLead:
      "From prior art search to drafting, prosecution and post-grant care — we design every filing with licensing and commercialization in mind from day one.",
    heroCta: "Request a consultation",
    heroCta2: "Our practice",
    heroVisualLabel: "From an idea to a business",
    heroStages: [
      { label: "Idea", desc: "Disclosure & inventor interview" },
      { label: "Patent", desc: "Search · drafting · grant" },
      { label: "Business", desc: "Licensing & IP finance" },
    ],
    strategicLabel: "12 national strategic technologies",
    fieldsLabel: "Fields we have worked in",
    quick: [
      { label: "Patentability check", desc: "Could our technology be patented?", page: "contact", hash: "diagnosis" },
      { label: "Practice areas", desc: "Search, filing, disputes", page: "practice", hash: "research" },
      { label: "Track record", desc: "Consulting by field", page: "results", hash: "list" },
    ],
    statement:
      "A patent is not paperwork in a drawer — it is the right that protects a business. So we look at the data before filing, and plan how the right will be used after grant.",
    pillarsKicker: "Why Mireyun",
    pillarsTitle: "Filings designed with\nan examiner’s eye",
    pillars: [
      {
        title: "Led by a former patent examiner",
        body: "Our managing attorney — once a semiconductor and display researcher, then an examiner at KIPO — reviews every case from both sides.",
        icon: "examiner",
      },
      {
        title: "Filings that start with data",
        body: "Prior art is searched against full texts from 102 countries, and claims are set only after reading core patents and markets together.",
        icon: "data",
      },
      {
        title: "Connected beyond grant",
        body: "With SOL2 MIREYUN in our group, rights continue into licensing, IP finance and research-institute companies.",
        icon: "relay",
      },
    ],
    practiceKicker: "Practice",
    practiceTitle: "One team for every stage\nof protection",
    practiceLead: "From pre-filing search to disputes — start at whichever stage you need.",
    practiceTiles: [
      { title: "Prior art & patent maps", body: "Check the data before you file.", hash: "research" },
      { title: "Filing & drafting", body: "Specifications and claims built for business.", hash: "filing" },
      { title: "Portfolio grades", body: "S, A, B and C — each managed differently.", hash: "grades" },
      { title: "Prosecution & disputes", body: "Ready for current standards and global disputes.", hash: "trends" },
      { title: "Universities & institutes", body: "Lighter admin for tech transfer offices.", hash: "university" },
    ],
    bizTile: { title: "Licensing & IP finance", body: "Continued with SOL2 MIREYUN in our group." },
    flowKicker: "How filing works",
    flowTitle: "From idea to grant\nin five steps",
    flowLead: "Your attorney handles each step personally and alerts you to progress and statutory deadlines in advance.",
    diagKicker: "Patentability check",
    diagTitle: "Could our technology\nbe patented?",
    diagLead: "Answer five questions to see what to check before consulting. Your answers are only shared if you send a request.",
    fieldsKicker: "Technology fields",
    fieldsTitle: "From electronics, materials\nand ICT to everyday tech",
    fieldsLead: "We reflect national strategic technology terms and examination trends in every specification. See the fields we have worked in.",
    fieldsLink: "See our track record",
    attorneyKicker: "Managing attorney",
    attorneyLink: "About the firm",
    ctaTitle: "Have a filing deadline?\nTalk to us first.",
    ctaBody: "Share an outline and your timeline, and the responsible attorney will review and get back to you.",
  },
};

/* ------------------------------------------------------------------ 하위 페이지 머리 */

export const pageHeads: Record<
  "about" | "practice" | "results" | "contact",
  Record<Locale, { kicker: string; title: string; lead: string }>
> = {
  about: {
    ko: {
      kicker: "사무소 소개",
      title: "심사관의 시각과\n사업가의 감각으로",
      lead: "기술을 아는 변리사가 권리의 쓰임까지 생각합니다. 국제특허법률사무소 미래연은 미래연 그룹의 지식재산 권리화를 맡고 있습니다.",
    },
    en: {
      kicker: "About",
      title: "An examiner’s eye,\na business sense",
      lead: "Attorneys who understand technology think about how rights will be used. We lead intellectual property protection for SOL2 MIREYUN Group.",
    },
  },
  practice: {
    ko: {
      kicker: "업무 분야",
      title: "조사에서 등록,\n그 이후까지",
      lead: "출원 전 선행기술조사, 사업화를 고려한 명세서, 등급별 포트폴리오 관리, 최신 심사 기준 대응, 대학 · 연구기관 전담 서비스를 제공합니다.",
    },
    en: {
      kicker: "Practice",
      title: "From search to grant,\nand beyond",
      lead: "Pre-filing search, specifications built for business, graded portfolio management, current examination standards, and dedicated service for universities and institutes.",
    },
  },
  results: {
    ko: {
      kicker: "수행 실적",
      title: "여러 기술 분야에서\n쌓아 온 기록",
      lead: "국가 R&D 과제와 기업 기술의 IP 컨설팅, 기술설계 · 사업화, 특허맵 · 기술조사를 미래연 그룹 전문가들이 함께 수행했습니다.",
    },
    en: {
      kicker: "Track record",
      title: "A record built\nacross many fields",
      lead: "IP consulting for national R&D and corporate technologies, tech design and commercialization, and patent maps — delivered by SOL2 MIREYUN Group specialists.",
    },
  },
  contact: {
    ko: {
      kicker: "특허 상담",
      title: "먼저 확인하고,\n함께 준비합니다",
      lead: "간단한 사전진단으로 확인할 점을 정리하고, 상담을 신청하시면 담당 변리사가 검토 후 연락드립니다.",
    },
    en: {
      kicker: "Consultation",
      title: "Check first,\nthen prepare together",
      lead: "Use the quick check to see what to confirm, then send a request — your attorney will review it and get back to you.",
    },
  },
};

/* ------------------------------------------------------------------ 특허 사전진단 */

export type DiagAnswer = { value: string; label: string };
export type DiagQuestion = { id: "disclosed" | "novelty" | "detail" | "gov" | "global"; q: string; hint: string; answers: DiagAnswer[] };

export const diagnosis: Record<
  Locale,
  {
    questions: DiagQuestion[];
    progress: (n: number, total: number) => string;
    back: string;
    restart: string;
    resultKicker: string;
    levels: Record<"ready" | "check" | "urgent", { title: string; body: string }>;
    tips: Record<string, string>;
    cta: string;
    disclaimer: string;
  }
> = {
  ko: {
    questions: [
      {
        id: "disclosed",
        q: "이 기술을 이미 공개한 적이 있나요?",
        hint: "제품 출시 · 논문 · 학회 · 전시회 · SNS · 크라우드펀딩 모두 공개에 해당합니다.",
        answers: [
          { value: "no", label: "아직 공개하지 않았습니다" },
          { value: "recent", label: "1년 안에 공개했습니다" },
          { value: "old", label: "1년이 넘었습니다" },
        ],
      },
      {
        id: "novelty",
        q: "기존 제품 · 기술과 무엇이 다른지 설명할 수 있나요?",
        hint: "구조 · 방법 · 효과 가운데 하나라도 분명히 다르면 좋습니다.",
        answers: [
          { value: "clear", label: "분명하게 설명할 수 있습니다" },
          { value: "partly", label: "일부만 설명할 수 있습니다" },
          { value: "unknown", label: "비슷한 기술이 있는지 모르겠습니다" },
        ],
      },
      {
        id: "detail",
        q: "구현 방법이 얼마나 구체적인가요?",
        hint: "도면 · 실험 데이터 · 시제품 · 소스 코드 등이 있으면 구체적인 편입니다.",
        answers: [
          { value: "concrete", label: "도면 · 데이터 · 시제품이 있습니다" },
          { value: "idea", label: "아이디어 단계입니다" },
        ],
      },
      {
        id: "gov",
        q: "정부 R&D 과제의 성과물인가요?",
        hint: "과제 협약에 따라 출원 기한과 지원기관 표기(사사)가 정해져 있습니다.",
        answers: [
          { value: "yes", label: "예" },
          { value: "no", label: "아니요" },
        ],
      },
      {
        id: "global",
        q: "해외에서도 사업할 계획이 있나요?",
        hint: "특허는 나라마다 따로 등록해야 효력이 있습니다.",
        answers: [
          { value: "yes", label: "예, 계획이 있습니다" },
          { value: "maybe", label: "아직 모르겠습니다" },
          { value: "no", label: "국내만 생각합니다" },
        ],
      },
    ],
    progress: (n, total) => `${n} / ${total}`,
    back: "이전 질문",
    restart: "처음부터 다시",
    resultKicker: "상담 전에 확인할 점",
    levels: {
      ready: { title: "출원 준비가 비교적 잘 되어 있습니다", body: "선행기술조사로 차별점을 확인한 뒤 바로 명세서 작업에 들어갈 수 있습니다." },
      check: { title: "몇 가지를 먼저 정리하면 좋습니다", body: "아래 항목을 확인하면 권리 범위를 더 넓고 단단하게 잡을 수 있습니다." },
      urgent: { title: "일정 확인이 먼저 필요합니다", body: "공개 시점에 따라 출원 가능 여부가 달라질 수 있어, 빠른 상담을 권합니다." },
    },
    tips: {
      "disclosed:no": "출원하기 전까지는 기술 내용을 공개하지 마세요. 투자 · 협력 미팅에서도 비밀유지 약속을 먼저 받아 두는 것이 좋습니다.",
      "disclosed:recent": "공개한 날로부터 1년 안에는 공지예외(신규성 의제)를 주장해 출원할 수 있습니다. 남은 기간을 먼저 확인해야 합니다.",
      "disclosed:old": "공개 후 1년이 지나면 그 내용 자체로는 등록이 어렵습니다. 공개 이후 새로 개량한 부분을 중심으로 검토합니다.",
      "novelty:partly": "차별점이 일부라면 선행기술조사로 비슷한 특허를 확인한 뒤 청구항의 핵심을 정합니다.",
      "novelty:unknown": "선행기술조사부터 권합니다. 102개국 특허 원문을 기준으로 비슷한 기술과 비어 있는 영역을 찾습니다.",
      "detail:idea": "아이디어만으로는 권리 범위를 정하기 어렵습니다. 발명자 인터뷰로 구현 방법과 실시예를 함께 구체화합니다.",
      "gov:yes": "정부 과제 성과물은 협약상 출원 기한과 사사 표기를 꼭 확인해야 합니다.",
      "global:yes": "국내 출원일로부터 12개월 안에 우선권을 주장해 해외(PCT · 개별국)로 출원할 수 있습니다. 진출 국가를 미리 정해 두세요.",
      "global:maybe": "해외 진출 가능성이 있다면 국내 출원일로부터 12개월 안에 결정하면 됩니다. 기술 등급(S · A)에 따라 판단을 돕습니다.",
    },
    cta: "이 결과로 상담 신청하기",
    disclaimer: "이 진단은 상담을 돕기 위한 참고 안내이며, 특허 등록 가능성을 판단하거나 보장하지 않습니다.",
  },
  en: {
    questions: [
      {
        id: "disclosed",
        q: "Has the technology already been disclosed?",
        hint: "Product launches, papers, conferences, exhibitions, social media and crowdfunding all count.",
        answers: [
          { value: "no", label: "Not yet disclosed" },
          { value: "recent", label: "Disclosed within the past year" },
          { value: "old", label: "Disclosed more than a year ago" },
        ],
      },
      {
        id: "novelty",
        q: "Can you explain how it differs from existing products?",
        hint: "A clear difference in structure, method or effect is ideal.",
        answers: [
          { value: "clear", label: "Yes, clearly" },
          { value: "partly", label: "Only partly" },
          { value: "unknown", label: "Not sure if similar tech exists" },
        ],
      },
      {
        id: "detail",
        q: "How concrete is the implementation?",
        hint: "Drawings, test data, prototypes or source code make it concrete.",
        answers: [
          { value: "concrete", label: "We have drawings, data or a prototype" },
          { value: "idea", label: "Still at the idea stage" },
        ],
      },
      {
        id: "gov",
        q: "Is it the result of a government R&D project?",
        hint: "Project agreements set filing deadlines and funding acknowledgements.",
        answers: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
        ],
      },
      {
        id: "global",
        q: "Do you plan to do business abroad?",
        hint: "Patents only take effect in the countries where they are granted.",
        answers: [
          { value: "yes", label: "Yes" },
          { value: "maybe", label: "Not sure yet" },
          { value: "no", label: "Korea only" },
        ],
      },
    ],
    progress: (n, total) => `${n} / ${total}`,
    back: "Previous",
    restart: "Start over",
    resultKicker: "What to check before consulting",
    levels: {
      ready: { title: "You are fairly ready to file", body: "Confirm your difference through a prior art search, then move straight to drafting." },
      check: { title: "A few things to sort out first", body: "Checking the points below will help secure broader, stronger protection." },
      urgent: { title: "Timing comes first", body: "Whether you can still file may depend on the disclosure date — we recommend consulting soon." },
    },
    tips: {
      "disclosed:no": "Keep the technology confidential until filing. Ask for confidentiality before investor or partner meetings.",
      "disclosed:recent": "Within one year of disclosure you may still file under the grace period. Check how much time is left first.",
      "disclosed:old": "After a year, the disclosed content itself is hard to protect. We focus on improvements made since then.",
      "novelty:partly": "If the difference is partial, a prior art search will show similar patents before we set the core of your claims.",
      "novelty:unknown": "Start with a prior art search — full texts from 102 countries reveal similar technologies and open space.",
      "detail:idea": "An idea alone makes scope hard to define. An inventor interview helps us shape the implementation and embodiments.",
      "gov:yes": "For government project results, confirm the filing deadline and funding acknowledgement in your agreement.",
      "global:yes": "You can file abroad (PCT or direct) claiming priority within 12 months of your Korean filing. Decide on target countries early.",
      "global:maybe": "If going abroad is possible, decide within 12 months of filing in Korea. Technology grades (S, A) help with that call.",
    },
    cta: "Request a consultation with this result",
    disclaimer: "This check is guidance to help your consultation. It does not assess or guarantee patentability.",
  },
};

/* ------------------------------------------------------------------ 상담 폼 */

export const formCopy: Record<
  Locale,
  {
    title: string;
    lead: string;
    topicsLabel: string;
    topics: string[];
    name: string;
    org: string;
    email: string;
    phone: string;
    message: string;
    messagePh: string;
    privacy: string;
    submit: string;
    sending: string;
    draftDone: string;
    done: string;
    error: string;
    diagAttached: string;
  }
> = {
  ko: {
    title: "상담 신청",
    lead: "기술의 자세한 내용은 적지 마시고, 분야와 상황만 간단히 알려 주세요.",
    topicsLabel: "상담 분야 (여러 개 선택 가능)",
    topics: ["특허 출원", "선행기술조사 · 특허맵", "상표 · 디자인", "해외 출원", "분쟁 · 심판", "대학 · 연구기관", "기술이전 · 사업화"],
    name: "성함",
    org: "회사 · 기관명",
    email: "이메일",
    phone: "연락처",
    message: "상담 내용",
    messagePh: "예) 소재 분야 제품의 출원을 준비 중입니다. 다음 달 전시회 전에 출원하고 싶습니다.",
    privacy: "입력하신 성함 · 연락처 · 이메일은 상담 회신에만 사용합니다.",
    submit: "상담 신청하기",
    sending: "보내는 중…",
    draftDone: "시안 사이트에서는 실제로 보내지 않습니다. 정식 오픈 후 담당 변리사에게 바로 전달됩니다.",
    done: "접수되었습니다. 담당 변리사가 검토한 뒤 연락드리겠습니다.",
    error: "보내지 못했습니다. 잠시 후 다시 시도하시거나 전화 · 이메일로 연락해 주세요.",
    diagAttached: "사전진단 결과가 함께 전달됩니다.",
  },
  en: {
    title: "Request form",
    lead: "Please don’t include technical details — just tell us the field and your situation.",
    topicsLabel: "Topics (select any)",
    topics: ["Patent filing", "Prior art & patent maps", "Trademarks & designs", "Foreign filing", "Disputes & trials", "Universities & institutes", "Licensing & commercialization"],
    name: "Name",
    org: "Company / institution",
    email: "Email",
    phone: "Phone",
    message: "Message",
    messagePh: "e.g. We are preparing to file for a materials product and would like to file before next month’s exhibition.",
    privacy: "Your name, phone and email are used only to reply to you.",
    submit: "Send request",
    sending: "Sending…",
    draftDone: "This preview site does not send messages. After launch, requests go straight to your attorney.",
    done: "Received. Your attorney will review it and get back to you.",
    error: "Could not send. Please try again later or contact us by phone or email.",
    diagAttached: "Your check result will be attached.",
  },
};
