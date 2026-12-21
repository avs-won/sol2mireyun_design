/**
 * 기업 사전진단 — 「통합 사업계획서 확장본.pptx」 31장 "BIZUP 무료 자가진단"의 4대 영역(조직·인증 / 기술·IP / 회계·재무 / 인원·역량)과
 * 초린님 시안의 6문항을 합쳤다. 점수 · 등급은 매기지 않는다(사업계획서: "자금 승인 판정 아님").
 */
import type { BizPage, T } from "../i18n";

export type Area = "org" | "ip" | "fin" | "people";

export const areas: Array<{ id: Area; name: T; tips: [T, T, T] }> = [
  {
    id: "org",
    name: { ko: "조직·인증", en: "Certifications" },
    tips: [
      { ko: "연구개발전담부서, 벤처기업 확인 등 초기에 취득할 수 있는 인증부터 검토합니다.", en: "Start with what you can obtain first, such as an R&D unit or venture status." },
      { ko: "준비 중인 인증의 부족한 요건을 확인해 신청 시점을 앞당깁니다.", en: "Check the missing requirements and bring the application forward." },
      { ko: "보유 인증을 활용할 수 있는 자금과 지원사업을 검토합니다.", en: "We can shortlist funds your certifications already open." },
    ],
  },
  {
    id: "ip",
    name: { ko: "기술·IP", en: "Technology & IP" },
    tips: [
      { ko: "공개하기 전에 출원 여부부터 정해야 합니다. 특허법률사무소와 함께 확인합니다.", en: "Decide on filing before you disclose. We check this with our patent firm." },
      { ko: "출원 중인 기술도 사업화 계획과 묶어 자금을 검토할 수 있습니다.", en: "Pending applications can support funding when tied to a business plan." },
      { ko: "등록 특허의 가치평가와 IP 담보·보증을 검토할 수 있습니다.", en: "Granted patents can be valued and reviewed for IP-backed finance." },
    ],
  },
  {
    id: "fin",
    name: { ko: "회계·재무", en: "Accounts" },
    tips: [
      { ko: "재무제표와 자금 사용 계획 정리가 먼저 필요합니다.", en: "First put how much, when and what for on a single page." },
      { ko: "재무제표를 바탕으로 융자·보증 신청 요건을 검토할 수 있습니다.", en: "With statements ready, we can look at loan and guarantee range first." },
      { ko: "자금 신청 자료를 바로 작성할 수 있습니다.", en: "You are ready to draft an application." },
    ],
  },
  {
    id: "people",
    name: { ko: "인력·역량", en: "People" },
    tips: [
      { ko: "대학·연구소와 함께하는 과제로 연구 인력을 보완할 수 있습니다.", en: "Joint projects with universities can supply research staff." },
      { ko: "사내 개발 인력으로 전담부서 요건을 맞출 수 있는지 확인합니다.", en: "See whether your developers meet the R&D unit rules." },
      { ko: "연구조직이 있어 출연자금 과제에 신청하기 좋은 조건입니다.", en: "Your R&D unit is a good basis for R&D funding." },
    ],
  },
];

export type Goal = "money" | "sell" | "cert" | "unsure";

export type Question =
  | { id: "goal"; q: T; answers: Array<{ value: Goal; label: T }> }
  | { id: "stage"; q: T; answers: Array<{ value: string; label: T }> }
  | { id: Area; q: T; answers: Array<{ value: "1" | "2" | "3"; label: T }> };

export const questions: Question[] = [
  {
    id: "goal",
    q: { ko: "상담을 원하시는 분야는 무엇인가요?", en: "What would you like to solve first?" },
    answers: [
      { value: "money", label: { ko: "자금 조달(융자·지원금·투자)", en: "Funding" } },
      { value: "sell", label: { ko: "기술이전·수요기업 발굴", en: "Licensing and buyers" } },
      { value: "cert", label: { ko: "기업인증·연구소 설립", en: "Certifications and R&D unit" } },
      { value: "unsure", label: { ko: "상담 후 결정", en: "Not sure yet" } },
    ],
  },
  {
    id: "stage",
    q: { ko: "현재 사업 단계를 선택해 주세요.", en: "What stage is your company at?" },
    answers: [
      { value: "early", label: { ko: "창업 3년 이내", en: "Within 3 years of founding" } },
      { value: "sales", label: { ko: "제품·서비스 판매 중", en: "Selling a product" } },
      { value: "scale", label: { ko: "사업 확장 단계", en: "Expanding" } },
    ],
  },
  {
    id: "ip",
    q: { ko: "보유 기술의 권리화 현황을 선택해 주세요.", en: "How far along is your technology?" },
    answers: [
      { value: "1", label: { ko: "아이디어·시제품", en: "Idea or prototype" } },
      { value: "2", label: { ko: "특허 출원 중", en: "Patent pending" } },
      { value: "3", label: { ko: "등록 특허 보유", en: "Granted patent" } },
    ],
  },
  {
    id: "org",
    q: { ko: "기업인증이나 연구조직이 있나요?", en: "Any certifications or R&D unit?" },
    answers: [
      { value: "1", label: { ko: "없음", en: "Not yet" } },
      { value: "2", label: { ko: "준비 중", en: "In preparation" } },
      { value: "3", label: { ko: "1개 이상 보유", en: "At least one" } },
    ],
  },
  {
    id: "fin",
    q: { ko: "재무 자료는 준비되어 있나요?", en: "Are your financial documents ready?" },
    answers: [
      { value: "1", label: { ko: "정리 필요", en: "Need organising" } },
      { value: "2", label: { ko: "재무제표 보유", en: "Statements ready" } },
      { value: "3", label: { ko: "재무제표·자금 계획 보유", en: "Statements and a funding plan" } },
    ],
  },
  {
    id: "people",
    q: { ko: "연구개발 담당 조직을 선택해 주세요.", en: "Who does your R&D?" },
    answers: [
      { value: "1", label: { ko: "외부 협력", en: "Outside partners" } },
      { value: "2", label: { ko: "사내 개발 인력", en: "In-house developers" } },
      { value: "3", label: { ko: "기업부설연구소·전담부서", en: "A dedicated R&D unit" } },
    ],
  },
];

/** topic = 상담 신청서 `formCopy.topicList`에서 미리 골라 둘 분야의 순서 */
export const goalRoute: Record<Goal, { name: T; page: BizPage; hash: string; topic?: number }> = {
  money: { name: { ko: "IP금융", en: "IP finance" }, page: "finance", hash: "loan", topic: 0 },
  sell: { name: { ko: "기술거래·사업화", en: "Technology transfer" }, page: "technology", hash: "brokerage", topic: 1 },
  cert: { name: { ko: "기업인증·연구소", en: "Certification & R&D centers" }, page: "growth", hash: "certification", topic: 2 },
  unsure: { name: { ko: "현황 진단 상담", en: "Diagnosis consultation" }, page: "contact", hash: "form" },
};

export const diagCopy = {
  title: { ko: "기업 {b}사전진단{/b}", en: "Company {b}check{/b}" } satisfies T,
  lead: { ko: "여섯 문항으로 기업의 준비 상태를 확인하고, 결과를 상담 신청서에 첨부할 수 있습니다. 답변은 서버에 저장되지 않습니다.", en: "Six questions to check where your company stands. You can attach the result to your request. Answers are not stored on our server." } satisfies T,
  chart: { ko: "영역별 준비 상태", en: "Readiness by area" } satisfies T,
  levels: [
    { ko: "시작 단계", en: "Starting" },
    { ko: "준비 중", en: "In progress" },
    { ko: "갖춤", en: "In place" },
  ] satisfies T[],
  pending: { ko: "답변 전", en: "Not answered" } satisfies T,
  back: { ko: "이전 질문", en: "Previous" } satisfies T,
  restart: { ko: "다시 하기", en: "Start over" } satisfies T,
  resultLead: { ko: "추천 상담 분야", en: "Start with" } satisfies T,
  weakest: { ko: "보완이 필요한 영역", en: "Fill this first" } satisfies T,
  strongest: { ko: "준비된 영역", en: "Ready to use" } satisfies T,
  attach: { ko: "결과 첨부하고 상담 신청", en: "Attach result and request" } satisfies T,
  seeArea: { ko: "서비스 보기", en: "See this area" } satisfies T,
  disclaimer: { ko: "상담 주제를 정리하는 용도이며, 자금 승인이나 인증 여부를 판정하지 않습니다.", en: "For organising a consultation only. It does not decide funding or certification." } satisfies T,
};

export const formCopy = {
  title: { ko: "온라인 {b}상담{/b}", en: "Contact {b}form{/b}" } satisfies T,
  topics: { ko: "상담 분야", en: "Topic" } satisfies T,
  topicList: { ko: ["자금 조달", "기술거래·사업화", "기업인증·연구소", "연구소기업", "제휴·기타"], en: ["Funding", "Technology transfer", "Certification & R&D center", "Research spin-off", "Partnership / other"] } satisfies T<string[]>,
  name: { ko: "이름", en: "Name" } satisfies T,
  org: { ko: "회사명", en: "Company" } satisfies T,
  email: { ko: "이메일", en: "Email" } satisfies T,
  phone: { ko: "연락처", en: "Phone" } satisfies T,
  message: { ko: "상담 내용", en: "Message" } satisfies T,
  messagePh: { ko: "예: 등록 특허 2건이 있고, 내년 상반기 시설자금이 필요합니다.", en: "e.g. We hold two patents and need facility funding in the first half of next year." } satisfies T,
  attached: { ko: "사전진단 결과 첨부됨", en: "Your check result will be attached" } satisfies T,
  detach: { ko: "빼기", en: "Remove" } satisfies T,
  privacy: { ko: "적어 주신 정보는 상담 연락에만 사용합니다.", en: "Your details are used only to contact you about this request." } satisfies T,
  submit: { ko: "상담 신청하기", en: "Send request" } satisfies T,
  sending: { ko: "보내는 중", en: "Sending" } satisfies T,
  done: { ko: "접수되었습니다. 내용을 확인한 뒤 연락드리겠습니다.", en: "Received. We will review it and get back to you." } satisfies T,
  draftDone: { ko: "시안 사이트에서는 실제로 보내지 않습니다. 정식 오픈 후 담당자에게 바로 전달됩니다.", en: "This preview site does not send messages. After launch, requests go straight to our team." } satisfies T,
  error: { ko: "보내지 못했습니다. 잠시 뒤 다시 시도하거나 전화 또는 이메일로 연락해 주세요.", en: "Could not send. Please try again shortly, or reach us by phone or email." } satisfies T,
};

export const processTitle: T = { ko: "컨설팅 {b}절차{/b}", en: "Consulting {b}process{/b}" };

export const processSteps: Array<{ name: T; body: T }> = [
  { name: { ko: "상담 신청", en: "Request" }, body: { ko: "상담 분야와 회사 현황을 접수합니다.", en: "Just the topic and your situation." } },
  { name: { ko: "현황 확인", en: "Review" }, body: { ko: "자료를 검토해 신청 가능한 자금과 인증을 확인합니다.", en: "We shortlist possible funding and certifications." } },
  { name: { ko: "제안·계약", en: "Proposal" }, body: { ko: "진행 범위와 일정, 비용을 안내하고 계약합니다.", en: "You receive the order, schedule and cost." } },
  { name: { ko: "수행·사후관리", en: "Delivery" }, body: { ko: "신청서류 준비와 기관 대응, 결과 관리까지 진행합니다.", en: "From preparing documents to connecting institutions." } },
];

export const questionCount: Record<"ko" | "en", (n: number, total: number) => string> = {
  ko: (n, total) => `${total}문항 중 ${n}번째`,
  en: (n, total) => `Question ${n} of ${total}`,
};
