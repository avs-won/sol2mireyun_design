/**
 * 페이지 문구 (홈 · 하위 페이지 머리 · 상담) — 사실은 firm.ts · practice.ts · results.ts 출처를 따른다.
 * 문구 원칙: 섹션 제목은 업무·메뉴 이름 그대로. 구호·질문형 제목, "~이 아니라 ~입니다" 식 문장, 비교·과장 표현은 쓰지 않는다.
 */
import type { Locale } from "../i18n";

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
    statement: string;
    statementLink: string;
    practiceTitle: string;
    practiceLead: string;
    practiceTiles: Array<{ title: string; body: string; hash: string }>;
    bizTile: { title: string; body: string };
    flowTitle: string;
    flowLead: string;
    resultsTitle: string;
    resultsLink: string;
    attorneyTitle: string;
    attorneyLink: string;
    contactTitle: string;
    contactBody: string;
  }
> = {
  ko: {
    heroKicker: "국제특허법률사무소 미래연",
    heroTitle: "기술이 {em}권리{/em}가 되고,\n권리가 사업이 되도록.",
    heroLead: "특허·상표·디자인의 출원과 심사 대응, 심판, 선행기술조사를 수행합니다.",
    heroCta: "상담 신청",
    heroCta2: "업무 분야",
    heroVisualLabel: "권리화 과정",
    heroStages: [
      { label: "발명", desc: "발명 상담, 선행기술조사" },
      { label: "권리", desc: "출원, 심사 대응, 등록" },
      { label: "사업", desc: "기술이전, IP금융 연계" },
    ],
    statement:
      "국제특허법률사무소 미래연은 특허청 심사관 출신 변리사가 이끄는 특허사무소입니다. 기업과 대학, 연구기관의 기술을 국내외 권리로 확보하고 등록 후 관리까지 맡습니다.",
    statementLink: "사무소 소개",
    practiceTitle: "업무 분야",
    practiceLead: "국내외 출원부터 심판·분쟁, 특허 관리까지 수행합니다.",
    practiceTiles: [
      { title: "특허·실용신안", body: "발명 상담, 명세서 작성, 심사 대응, 연차료 관리", hash: "patents" },
      { title: "상표·디자인", body: "선행 조사, 출원, 거절이유 대응, 갱신", hash: "trademarks" },
      { title: "해외출원", body: "개별국 출원, PCT, 마드리드, 헤이그", hash: "overseas" },
      { title: "심판·분쟁", body: "불복심판, 무효심판, 침해 검토, 경고장 대응", hash: "disputes" },
      { title: "선행기술조사·특허맵", body: "선행기술조사, 핵심 특허 분석, 공개 특허 모니터링", hash: "research" },
      { title: "특허 포트폴리오 관리", body: "보유 특허 등급 분류, 유지·포기 검토", hash: "portfolio" },
      { title: "대학·연구기관", body: "산학협력단 전담 관리, 방문 상담, IP-R&D", hash: "university" },
    ],
    bizTile: { title: "기술이전·IP금융", body: "관계사 ㈜솔투미래연에서 수행합니다." },
    flowTitle: "특허 출원 절차",
    flowLead: "담당 변리사가 진행 상황과 법정 기한을 단계마다 안내합니다.",
    resultsTitle: "주요 수행 실적",
    resultsLink: "전체 보기",
    attorneyTitle: "대표 변리사",
    attorneyLink: "약력 보기",
    contactTitle: "상담 안내",
    contactBody: "기술 분야와 희망 일정을 남겨 주시면 담당 변리사가 확인 후 연락드립니다.",
  },
  en: {
    heroKicker: "Mireyun International Patent & Law Firm",
    heroTitle: "Turning technology into {em}rights{/em},\nand rights into business.",
    heroLead: "Patent, trademark and design filing, prosecution, trials and prior art search.",
    heroCta: "Contact us",
    heroCta2: "Practice areas",
    heroVisualLabel: "How protection works",
    heroStages: [
      { label: "Invention", desc: "Interview, prior art search" },
      { label: "Right", desc: "Filing, prosecution, grant" },
      { label: "Business", desc: "Licensing, IP finance" },
    ],
    statement:
      "Mireyun International Patent & Law Firm is led by a former patent examiner. We secure rights at home and abroad for companies, universities and research institutes, and manage them after grant.",
    statementLink: "About the firm",
    practiceTitle: "Practice areas",
    practiceLead: "From domestic and foreign filing to trials, disputes and portfolio management.",
    practiceTiles: [
      { title: "Patents and utility models", body: "Interviews, drafting, prosecution, annuities", hash: "patents" },
      { title: "Trademarks and designs", body: "Searches, filing, responses, renewals", hash: "trademarks" },
      { title: "International filing", body: "Direct filing, PCT, Madrid, Hague", hash: "overseas" },
      { title: "Trials and disputes", body: "Appeals, invalidation, infringement, warning letters", hash: "disputes" },
      { title: "Prior art and patent maps", body: "Searches, core patent analysis, publication watch", hash: "research" },
      { title: "Portfolio management", body: "Grading, maintenance and abandonment review", hash: "portfolio" },
      { title: "Universities and institutes", body: "Dedicated management, on-site visits, IP-R&D", hash: "university" },
    ],
    bizTile: { title: "Licensing and IP finance", body: "Handled by our affiliate, SOL2 MIREYUN." },
    flowTitle: "Patent filing process",
    flowLead: "Your attorney keeps you informed of progress and statutory deadlines at every step.",
    resultsTitle: "Selected projects",
    resultsLink: "View all",
    attorneyTitle: "Managing attorney",
    attorneyLink: "Full profile",
    contactTitle: "Contact",
    contactBody: "Leave your field and preferred schedule, and the responsible attorney will get back to you.",
  },
};

/* ------------------------------------------------------------------ 하위 페이지 머리 */

export const pageHeads: Record<"about" | "practice" | "results" | "contact", Record<Locale, { title: string; lead: string }>> = {
  about: {
    ko: { title: "사무소 소개", lead: "국제특허법률사무소 미래연은 미래연 그룹에서 지식재산권의 출원과 관리를 맡고 있습니다." },
    en: { title: "About", lead: "We handle the filing and management of intellectual property within SOL2 MIREYUN Group." },
  },
  practice: {
    ko: { title: "업무 분야", lead: "특허·상표·디자인의 국내외 출원, 심판·분쟁, 선행기술조사와 특허 관리를 수행합니다." },
    en: { title: "Practice areas", lead: "Filing at home and abroad, trials and disputes, prior art search and portfolio management." },
  },
  results: {
    ko: { title: "수행 실적", lead: "국가 연구개발 과제와 기업 기술을 대상으로 수행한 IP 컨설팅, 기술설계, 특허맵 실적입니다." },
    en: { title: "Track record", lead: "IP consulting, technology design and patent maps for national R&D projects and companies." },
  },
  contact: {
    ko: { title: "상담 안내", lead: "온라인으로 상담을 신청하시면 담당 변리사가 확인 후 연락드립니다." },
    en: { title: "Contact", lead: "Send a request online and the responsible attorney will get back to you." },
  },
};

export const diagCopy: Record<Locale, { title: string; lead: string }> = {
  ko: { title: "특허 사전진단", lead: "다섯 문항으로 출원 전에 확인할 사항을 안내합니다. 결과는 상담 신청서에 첨부할 수 있으며, 답변은 서버에 저장되지 않습니다." },
  en: { title: "Patentability check", lead: "Five questions on what to confirm before filing. You can attach the result to your request; answers are not stored on our server." },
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
        q: "기술을 공개한 적이 있습니까?",
        hint: "제품 판매, 논문·학회 발표, 전시회, SNS 게시, 크라우드펀딩이 공개에 해당합니다.",
        answers: [
          { value: "no", label: "공개하지 않음" },
          { value: "recent", label: "공개한 지 12개월 이내" },
          { value: "old", label: "공개한 지 12개월 경과" },
        ],
      },
      {
        id: "novelty",
        q: "기존 기술과의 차이점이 정리되어 있습니까?",
        hint: "구조, 방법, 효과를 기준으로 판단해 주세요.",
        answers: [
          { value: "clear", label: "정리되어 있음" },
          { value: "partly", label: "일부만 정리됨" },
          { value: "unknown", label: "유사 기술을 조사하지 않음" },
        ],
      },
      {
        id: "detail",
        q: "기술의 구현 정도는 어느 단계입니까?",
        hint: "도면, 실험 데이터, 시제품, 소스 코드가 있는지 확인해 주세요.",
        answers: [
          { value: "concrete", label: "도면·데이터·시제품 있음" },
          { value: "idea", label: "아이디어 단계" },
        ],
      },
      {
        id: "gov",
        q: "정부 연구개발 과제의 성과입니까?",
        hint: "과제 협약에 출원 기한과 지원기관 표기가 정해져 있을 수 있습니다.",
        answers: [
          { value: "yes", label: "예" },
          { value: "no", label: "아니요" },
        ],
      },
      {
        id: "global",
        q: "해외 출원 계획이 있습니까?",
        hint: "특허권은 등록한 나라에서만 효력이 있습니다.",
        answers: [
          { value: "yes", label: "있음" },
          { value: "maybe", label: "검토 중" },
          { value: "no", label: "국내만 출원" },
        ],
      },
    ],
    progress: (n, total) => `${n} / ${total}`,
    back: "이전 질문",
    restart: "다시 진단",
    resultKicker: "진단 결과",
    levels: {
      ready: { title: "출원 준비 단계입니다", body: "선행기술조사를 거쳐 명세서 작성을 시작할 수 있습니다." },
      check: { title: "보완할 사항이 있습니다", body: "아래 항목을 먼저 확인한 뒤 출원 방향을 정합니다." },
      urgent: { title: "출원 기한을 확인해야 합니다", body: "공개 시점에 따라 출원 가능 여부가 달라지므로 빠른 상담을 권합니다." },
    },
    tips: {
      "disclosed:no": "출원 전에는 기술 내용을 공개하지 마세요. 투자·협력 상담 전에는 비밀유지계약을 체결하는 것이 안전합니다.",
      "disclosed:recent": "공개한 날부터 12개월 안에 공지예외를 주장해 출원해야 합니다. 공개일과 공개 방법을 확인해 주세요.",
      "disclosed:old": "공개 후 12개월이 지난 내용은 등록받기 어렵습니다. 이후 개량한 부분을 중심으로 출원을 검토합니다.",
      "novelty:partly": "선행기술조사로 유사 특허를 확인한 뒤 청구항의 범위를 정합니다.",
      "novelty:unknown": "선행기술조사가 먼저 필요합니다. 102개국 특허 원문을 기준으로 유사 기술을 조사합니다.",
      "detail:idea": "명세서에는 구현 방법과 실시예가 필요합니다. 발명 상담에서 구체화합니다.",
      "gov:yes": "협약서의 출원 기한과 지원기관 표기 의무를 확인해 주세요.",
      "global:yes": "국내 출원일부터 12개월 안에 우선권을 주장해 PCT 또는 개별국에 출원할 수 있습니다.",
      "global:maybe": "해외 출원 여부는 국내 출원일부터 12개월 안에 결정하면 됩니다.",
    },
    cta: "결과 첨부하고 상담 신청",
    disclaimer: "상담을 위한 참고 자료이며, 특허 등록 가능성을 판단하거나 보장하지 않습니다.",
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
        q: "Have you set out how it differs from existing technology?",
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
      ready: { title: "Ready to prepare a filing", body: "After a prior art search, drafting can begin." },
      check: { title: "Some points to resolve", body: "Confirm the items below before setting the filing direction." },
      urgent: { title: "Check your filing deadline", body: "Whether you can still file depends on the disclosure date, so we recommend an early consultation." },
    },
    tips: {
      "disclosed:no": "Keep the technology confidential until filing. Ask for confidentiality before investor or partner meetings.",
      "disclosed:recent": "Within one year of disclosure you may still file under the grace period. Check how much time is left first.",
      "disclosed:old": "After a year, the disclosed content itself is hard to protect. We focus on improvements made since then.",
      "novelty:partly": "If the difference is partial, a prior art search will show similar patents before we set the core of your claims.",
      "novelty:unknown": "A prior art search comes first. We search full patent texts from 102 countries.",
      "detail:idea": "An idea alone makes scope hard to define. An inventor interview helps us shape the implementation and embodiments.",
      "gov:yes": "For government project results, confirm the filing deadline and funding acknowledgement in your agreement.",
      "global:yes": "You can file abroad (PCT or direct) claiming priority within 12 months of your Korean filing. Decide on target countries early.",
      "global:maybe": "If going abroad is possible, decide within 12 months of filing in Korea. Technology grades (S, A) help with that call.",
    },
    cta: "Attach result and contact us",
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
    lead: "공개하지 않은 기술의 상세 내용은 적지 마시고, 상담 과정에서 전달해 주세요.",
    topicsLabel: "상담 분야 (중복 선택)",
    topics: ["특허·실용신안", "상표·디자인", "해외출원", "심판·분쟁", "선행기술조사·특허맵", "대학·연구기관", "기타"],
    name: "성함",
    org: "회사·기관명",
    email: "이메일",
    phone: "연락처",
    message: "상담 내용",
    messagePh: "예) 소재 분야 신제품의 특허 출원을 준비하고 있습니다. 다음 달 전시회 전에 출원하려고 합니다.",
    privacy: "입력하신 개인정보는 상담 회신에만 사용합니다.",
    submit: "상담 신청하기",
    sending: "보내는 중…",
    draftDone: "시안 사이트에서는 신청이 전송되지 않습니다.",
    done: "접수되었습니다. 담당 변리사가 검토한 뒤 연락드리겠습니다.",
    error: "보내지 못했습니다. 잠시 후 다시 시도하시거나 전화·이메일로 연락해 주세요.",
    diagAttached: "사전진단 결과가 함께 전달됩니다.",
  },
  en: {
    title: "Contact form",
    lead: "Please leave undisclosed technical details out of this form and share them at the consultation.",
    topicsLabel: "Topics (select any)",
    topics: ["Patents and utility models", "Trademarks and designs", "International filing", "Trials and disputes", "Prior art and patent maps", "Universities and institutes", "Other"],
    name: "Name",
    org: "Company / institution",
    email: "Email",
    phone: "Phone",
    message: "Message",
    messagePh: "e.g. We are preparing to file for a materials product and would like to file before next month’s exhibition.",
    privacy: "Your name, phone and email are used only to reply to you.",
    submit: "Send request",
    sending: "Sending…",
    draftDone: "This preview site does not send messages.",
    done: "Received. Your attorney will review it and get back to you.",
    error: "Could not send. Please try again later or contact us by phone or email.",
    diagAttached: "Your check result will be attached.",
  },
};
