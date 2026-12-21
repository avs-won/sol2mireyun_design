/**
 * 기술사업화 — 수요 기업 발굴 · 기술소개서 · 사업화 경로 · 산학 과제
 * 출처: 「미래연 Group 회사 소개서.pptx」 34~35쪽(기술마케팅)과 산학 과제 쪽. 기술 · 기업 짝짓기는 이해를 돕는 예시다.
 */
import type { T } from "../i18n";

export const matchCopy = {
  homeTitle: { ko: "기술이 필요한 회사를\n{b}먼저 찾아갑니다{/b}", en: "We go first to companies\n{b}that need the technology{/b}" } satisfies T,
  homeLead: {
    ko: "문의를 기다리지 않습니다. 특허 데이터를 분석해 그 기술을 가장 필요로 할 회사를 찾고, 비용과 시장의 언어로 제안합니다.",
    en: "We do not wait for enquiries. We analyse patent data to find who needs the technology most, and pitch in terms of cost and market.",
  } satisfies T,
  more: { ko: "기술사업화 자세히", en: "More on commercialization" } satisfies T,
  tech: { ko: "가진 기술", en: "Technology" } satisfies T,
  buyer: { ko: "필요한 회사", en: "Who needs it" } satisfies T,
  why: { ko: "제안하는 이유", en: "Why we pitch it" } satisfies T,
  example: { ko: "이해를 돕기 위한 예시입니다.", en: "Illustrative example." } satisfies T,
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
    why: { ko: "열을 낮춰야 성능이 나오는 제품을 만드는 회사입니다.", en: "Their products perform only when heat is kept down." },
  },
  {
    name: { ko: "친환경 코팅", en: "Eco coating" },
    to: [2, 3],
    why: { ko: "바뀐 규제에 맞는 소재를 찾고 있는 회사입니다.", en: "They are looking for materials that meet new rules." },
  },
  {
    name: { ko: "영상 인식 센서", en: "Vision sensor" },
    to: [4, 5],
    why: { ko: "사람이 눈으로 하던 확인을 자동화하려는 회사입니다.", en: "They want to automate checks done by eye." },
  },
  {
    name: { ko: "저전력 제어", en: "Low-power control" },
    to: [3, 5],
    why: { ko: "배터리를 오래 써야 하는 제품을 만드는 회사입니다.", en: "Their products must run long on a battery." },
  },
];

export const marketing: Array<{ head: T; body: T }> = [
  {
    head: { ko: "기술을 묶어 제안", en: "Bundle the technology" },
    body: {
      ko: "비슷하거나 보완되는 기술을 묶어, 회사가 바로 사업화할 수 있는 형태로 만듭니다.",
      en: "Similar and complementary technologies are packaged so a company can use them at once.",
    },
  },
  {
    head: { ko: "인용 · 공급망 분석", en: "Citation and supply chain" },
    body: {
      ko: "특허를 인용한 회사, 완제품 업체의 협력사와 경쟁사까지 살펴 후보를 넓힙니다.",
      en: "Companies citing the patent, plus suppliers and rivals of product makers, widen the list.",
    },
  },
  {
    head: { ko: "회사별 맞춤 제안", en: "A pitch for each company" },
    body: {
      ko: "어려운 원리보다 비용을 얼마나 줄이는지, 어떤 시장을 여는지를 먼저 말합니다.",
      en: "We lead with cost saved and markets opened, before the principle behind it.",
    },
  },
  {
    head: { ko: "발명자 인터뷰", en: "Inventor interviews" },
    body: { ko: "논문의 언어로 쓰인 기술을 현장에서 쓰는 말로 옮깁니다.", en: "We translate research language into words industry uses." },
  },
  {
    head: { ko: "공공 기술장터 등록", en: "Public listings" },
    body: {
      ko: "국가기술은행(NTB)과 연구산업 지원포털에 기술을 등록합니다.",
      en: "Technologies are listed on the National Technology Bank and research portals.",
    },
  },
];

export type SmkPart = "line" | "problem" | "diagram" | "use" | "rights";

export const smk = {
  title: { ko: "논문의 언어를\n{b}한 장의 제안서{/b}로", en: "From research papers\n{b}to a one-page pitch{/b}" } satisfies T,
  lead: {
    ko: "기술소개서(SMK)는 도입을 검토하는 담당자가 가장 먼저 보는 자료입니다. 항목을 눌러 무엇이 들어가는지 확인해 보세요.",
    en: "A technology brief (SMK) is the first document a buyer reads. Select an item to see what goes in it.",
  } satisfies T,
  sheet: { ko: "기술소개서", en: "Technology brief" } satisfies T,
  parts: [
    { id: "line", name: { ko: "한 줄 요약", en: "One-line summary" }, body: { ko: "무엇을 얼마나 낫게 하는 기술인지 한 문장으로 씁니다.", en: "One sentence on what it improves and by how much." } },
    { id: "problem", name: { ko: "해결하는 문제", en: "Problem solved" }, body: { ko: "지금 현장에서 겪는 비용 · 품질 · 규제 문제에서 시작합니다.", en: "Starts from the cost, quality or regulatory issue on site." } },
    { id: "diagram", name: { ko: "구조 그림", en: "Diagram" }, body: { ko: "글 대신 인포그래픽으로 원리를 보여 줍니다.", en: "An infographic explains the principle instead of text." } },
    { id: "use", name: { ko: "적용 분야", en: "Use cases" }, body: { ko: "어떤 제품의 어느 부분에 들어가는지 적습니다.", en: "Which part of which product it goes into." } },
    { id: "rights", name: { ko: "권리와 검증 수준", en: "Rights and proof" }, body: { ko: "특허 현황, 시험 결과, 이전 조건을 정리합니다.", en: "Patent status, test results and transfer terms." } },
  ] as Array<{ id: SmkPart; name: T; body: T }>,
};

export const routes = {
  title: { ko: "시장으로 가는\n{b}네 가지 길{/b}", en: "Four routes\n{b}to market{/b}" } satisfies T,
  who: { ko: "만드는 곳", en: "Who builds it" } satisfies T,
  gain: { ko: "얻는 것", en: "What you gain" } satisfies T,
  fit: { ko: "맞는 경우", en: "Choose when" } satisfies T,
  items: [
    { name: { ko: "직접 제품화", en: "Build it yourself" }, who: { ko: "우리 회사", en: "Your company" }, gain: { ko: "제품 매출", en: "Product revenue" }, fit: { ko: "생산과 판매 경험이 있을 때", en: "You can already make and sell" } },
    { name: { ko: "공동 연구", en: "Joint research" }, who: { ko: "수요 기업과 함께", en: "With a buyer" }, gain: { ko: "개발비 분담과 첫 고객", en: "Shared cost, first customer" }, fit: { ko: "현장 검증이 더 필요할 때", en: "Field proof is still needed" } },
    { name: { ko: "라이선스", en: "License" }, who: { ko: "사용 허락을 받은 회사", en: "The licensee" }, gain: { ko: "기술료", en: "Royalties" }, fit: { ko: "여러 시장에 함께 쓰일 때", en: "It fits several markets" } },
    { name: { ko: "기술이전", en: "Transfer" }, who: { ko: "기술을 사 간 회사", en: "The buyer" }, gain: { ko: "이전 대금", en: "Transfer fee" }, fit: { ko: "직접 사업할 계획이 없을 때", en: "You will not run the business" } },
  ] satisfies Array<{ name: T; who: T; gain: T; fit: T }>,
};

export const programs = {
  title: { ko: "대학과 함께하는\n{b}산학 과제{/b}", en: "Programs we run\n{b}with universities{/b}" } satisfies T,
  lead: {
    ko: "산학협력단과 협력해 기술 개발에서 이전, 창업까지 정부 과제로 이어 갑니다.",
    en: "With university tech transfer offices, we link development, transfer and startups through public programs.",
  } satisfies T,
  items: [
    { name: { ko: "교원 기술개발 과제", en: "Faculty R&D" }, body: { ko: "개발한 기술을 대학이 출원하고 관련 기업에 이전합니다.", en: "Universities file patents and transfer them to companies." } },
    { name: { ko: "기술닥터", en: "Tech Doctor" }, body: { ko: "교원의 기술 자문이 공동 개발로 이어집니다.", en: "Faculty advice grows into joint development." } },
    { name: { ko: "캡스톤 디자인", en: "Capstone design" }, body: { ko: "학생들의 기술 개발을 기업 과제와 연결합니다.", en: "Student projects tied to company tasks." } },
    { name: { ko: "All-Set 사업", en: "All-Set program" }, body: { ko: "대학 기술 기반의 사업화 지원 사업을 함께 준비합니다.", en: "Joint bids for programs based on university technology." } },
    { name: { ko: "교원 창업", en: "Faculty spin-offs" }, body: { ko: "교수의 연구 성과로 회사를 세우는 일을 돕습니다.", en: "Companies founded on professors’ research." } },
  ] satisfies Array<{ name: T; body: T }>,
};
