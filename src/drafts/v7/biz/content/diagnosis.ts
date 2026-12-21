/**
 * 기업 사전진단 — 「통합 사업계획서 확장본.pptx」 31장 "BIZUP 무료 자가진단"의 4대 영역(조직·인증 / 기술·IP / 회계·재무 / 인원·역량)과
 * 초린님 시안의 6문항을 합쳤다. 점수 · 등급은 매기지 않는다(사업계획서: "자금 승인 판정 아님").
 */
import type { BizPage, T } from "../i18n";

export type Area = "org" | "ip" | "fin" | "people";

export const areas: Array<{ id: Area; name: T; tips: [T, T, T] }> = [
  {
    id: "org",
    name: { ko: "조직 · 인증", en: "Certifications" },
    tips: [
      { ko: "연구개발전담부서나 벤처기업 확인처럼 먼저 받을 수 있는 인증부터 고릅니다.", en: "Start with what you can obtain first, such as an R&D unit or venture status." },
      { ko: "준비 중인 인증의 부족한 요건을 확인해 신청 시점을 앞당깁니다.", en: "Check the missing requirements and bring the application forward." },
      { ko: "보유 인증으로 신청할 수 있는 자금을 바로 추려 볼 수 있습니다.", en: "We can shortlist funds your certifications already open." },
    ],
  },
  {
    id: "ip",
    name: { ko: "기술 · IP", en: "Technology & IP" },
    tips: [
      { ko: "공개하기 전에 출원 여부부터 정해야 합니다. 특허법률사무소와 함께 확인합니다.", en: "Decide on filing before you disclose. We check this with our patent firm." },
      { ko: "출원 중인 기술도 사업화 계획과 묶어 자금을 검토할 수 있습니다.", en: "Pending applications can support funding when tied to a business plan." },
      { ko: "등록 특허의 가치평가와 IP 담보 · 보증을 검토할 수 있습니다.", en: "Granted patents can be valued and reviewed for IP-backed finance." },
    ],
  },
  {
    id: "fin",
    name: { ko: "회계 · 재무", en: "Accounts" },
    tips: [
      { ko: "자금이 얼마나, 언제, 어디에 필요한지부터 한 장으로 정리합니다.", en: "First put how much, when and what for on a single page." },
      { ko: "재무제표가 있으니 보증 · 융자 가능 범위를 먼저 볼 수 있습니다.", en: "With statements ready, we can look at loan and guarantee range first." },
      { ko: "바로 신청 자료를 만들 수 있는 상태입니다.", en: "You are ready to draft an application." },
    ],
  },
  {
    id: "people",
    name: { ko: "인력 · 역량", en: "People" },
    tips: [
      { ko: "대학 · 연구소와 함께하는 과제로 연구 인력을 보완할 수 있습니다.", en: "Joint projects with universities can supply research staff." },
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
    q: { ko: "가장 먼저 풀고 싶은 일은 무엇인가요?", en: "What would you like to solve first?" },
    answers: [
      { value: "money", label: { ko: "사업화 · 운영 자금", en: "Funding" } },
      { value: "sell", label: { ko: "기술이전 · 판로", en: "Licensing and buyers" } },
      { value: "cert", label: { ko: "기업 인증 · 연구조직", en: "Certifications and R&D unit" } },
      { value: "unsure", label: { ko: "아직 잘 모르겠습니다", en: "Not sure yet" } },
    ],
  },
  {
    id: "stage",
    q: { ko: "회사는 어느 단계에 있나요?", en: "What stage is your company at?" },
    answers: [
      { value: "early", label: { ko: "창업 3년 이내", en: "Within 3 years of founding" } },
      { value: "sales", label: { ko: "제품을 팔기 시작했습니다", en: "Selling a product" } },
      { value: "scale", label: { ko: "사업을 넓히고 있습니다", en: "Expanding" } },
    ],
  },
  {
    id: "ip",
    q: { ko: "기술은 어디까지 와 있나요?", en: "How far along is your technology?" },
    answers: [
      { value: "1", label: { ko: "아이디어 · 시제품", en: "Idea or prototype" } },
      { value: "2", label: { ko: "특허 출원 중", en: "Patent pending" } },
      { value: "3", label: { ko: "등록 특허 보유", en: "Granted patent" } },
    ],
  },
  {
    id: "org",
    q: { ko: "받은 인증이나 연구조직이 있나요?", en: "Any certifications or R&D unit?" },
    answers: [
      { value: "1", label: { ko: "아직 없습니다", en: "Not yet" } },
      { value: "2", label: { ko: "준비하고 있습니다", en: "In preparation" } },
      { value: "3", label: { ko: "한 가지 이상 있습니다", en: "At least one" } },
    ],
  },
  {
    id: "fin",
    q: { ko: "재무 자료는 준비되어 있나요?", en: "Are your financial documents ready?" },
    answers: [
      { value: "1", label: { ko: "정리가 필요합니다", en: "Need organising" } },
      { value: "2", label: { ko: "재무제표가 있습니다", en: "Statements ready" } },
      { value: "3", label: { ko: "재무제표와 자금 계획이 있습니다", en: "Statements and a funding plan" } },
    ],
  },
  {
    id: "people",
    q: { ko: "연구개발은 누가 맡고 있나요?", en: "Who does your R&D?" },
    answers: [
      { value: "1", label: { ko: "외부와 협력합니다", en: "Outside partners" } },
      { value: "2", label: { ko: "사내 개발 인력", en: "In-house developers" } },
      { value: "3", label: { ko: "연구소 · 전담부서", en: "A dedicated R&D unit" } },
    ],
  },
];

/** topic = 상담 신청서 `formCopy.topicList`에서 미리 골라 둘 분야의 순서 */
export const goalRoute: Record<Goal, { name: T; page: BizPage; hash: string; topic?: number }> = {
  money: { name: { ko: "IP 금융", en: "IP finance" }, page: "finance", hash: "funding", topic: 0 },
  sell: { name: { ko: "기술사업화", en: "Commercialization" }, page: "technology", hash: "marketing", topic: 1 },
  cert: { name: { ko: "기업성장", en: "Corporate growth" }, page: "growth", hash: "certification", topic: 2 },
  unsure: { name: { ko: "현황 진단 상담", en: "Diagnosis consultation" }, page: "contact", hash: "form" },
};

export const diagCopy = {
  title: { ko: "여섯 번 고르면\n{b}준비 상태가 보입니다{/b}", en: "Six choices show\n{b}how ready you are{/b}" } satisfies T,
  lead: { ko: "답을 고를 때마다 왼쪽 계단이 올라갑니다. 답변은 이 화면에서만 쓰고 저장하지 않습니다.", en: "The steps rise as you answer. Your answers stay on this screen." } satisfies T,
  chart: { ko: "영역별 준비 상태", en: "Readiness by area" } satisfies T,
  levels: [
    { ko: "시작 단계", en: "Starting" },
    { ko: "준비 중", en: "In progress" },
    { ko: "갖춤", en: "In place" },
  ] satisfies T[],
  pending: { ko: "답변 전", en: "Not answered" } satisfies T,
  back: { ko: "이전 질문", en: "Previous" } satisfies T,
  restart: { ko: "다시 하기", en: "Start over" } satisfies T,
  resultLead: { ko: "먼저 볼 분야", en: "Start with" } satisfies T,
  weakest: { ko: "먼저 채울 부분", en: "Fill this first" } satisfies T,
  strongest: { ko: "바로 쓸 수 있는 부분", en: "Ready to use" } satisfies T,
  attach: { ko: "결과를 붙여 상담 신청", en: "Attach result and request" } satisfies T,
  seeArea: { ko: "분야 자세히 보기", en: "See this area" } satisfies T,
  disclaimer: { ko: "상담 주제를 정리하는 용도이며, 자금 승인이나 인증 여부를 판정하지 않습니다.", en: "For organising a consultation only. It does not decide funding or certification." } satisfies T,
};

export const formCopy = {
  title: { ko: "상황을 알려 주시면\n{b}맞는 담당자가 연락드립니다{/b}", en: "Tell us your situation,\n{b}and the right person will reply{/b}" } satisfies T,
  topics: { ko: "상담 분야", en: "Topic" } satisfies T,
  topicList: { ko: ["IP 금융 · 자금", "기술이전 · 수요 기업", "기업 인증", "연구소기업", "협력 제안"], en: ["IP finance", "Licensing & buyers", "Certifications", "Research company", "Partnership"] } satisfies T<string[]>,
  name: { ko: "이름", en: "Name" } satisfies T,
  org: { ko: "회사명", en: "Company" } satisfies T,
  email: { ko: "이메일", en: "Email" } satisfies T,
  phone: { ko: "연락처", en: "Phone" } satisfies T,
  message: { ko: "상담 내용", en: "Message" } satisfies T,
  messagePh: { ko: "예: 등록 특허 2건이 있고, 내년 상반기 시설자금이 필요합니다.", en: "e.g. We hold two patents and need facility funding in the first half of next year." } satisfies T,
  attached: { ko: "사전진단 결과가 함께 전달됩니다", en: "Your check result will be attached" } satisfies T,
  detach: { ko: "빼기", en: "Remove" } satisfies T,
  privacy: { ko: "적어 주신 정보는 상담 연락에만 사용합니다.", en: "Your details are used only to contact you about this request." } satisfies T,
  submit: { ko: "상담 신청하기", en: "Send request" } satisfies T,
  sending: { ko: "보내는 중", en: "Sending" } satisfies T,
  done: { ko: "접수되었습니다. 내용을 확인한 뒤 연락드리겠습니다.", en: "Received. We will review it and get back to you." } satisfies T,
  draftDone: { ko: "시안 사이트에서는 실제로 보내지 않습니다. 정식 오픈 후 담당자에게 바로 전달됩니다.", en: "This preview site does not send messages. After launch, requests go straight to our team." } satisfies T,
  error: { ko: "보내지 못했습니다. 잠시 뒤 다시 시도하거나 전화 또는 이메일로 연락해 주세요.", en: "Could not send. Please try again shortly, or reach us by phone or email." } satisfies T,
};

export const processSteps: Array<{ name: T; body: T }> = [
  { name: { ko: "상담 신청", en: "Request" }, body: { ko: "분야와 상황만 간단히 남겨 주세요.", en: "Just the topic and your situation." } },
  { name: { ko: "현황 확인", en: "Review" }, body: { ko: "자료를 보고 가능한 자금과 인증을 추립니다.", en: "We shortlist possible funding and certifications." } },
  { name: { ko: "방향 제안", en: "Proposal" }, body: { ko: "순서와 일정, 비용을 함께 안내합니다.", en: "You receive the order, schedule and cost." } },
  { name: { ko: "실행", en: "Delivery" }, body: { ko: "신청 자료 준비부터 기관 연계까지 진행합니다.", en: "From preparing documents to connecting institutions." } },
];

export const questionCount: Record<"ko" | "en", (n: number, total: number) => string> = {
  ko: (n, total) => `${total}문항 중 ${n}번째`,
  en: (n, total) => `Question ${n} of ${total}`,
};
