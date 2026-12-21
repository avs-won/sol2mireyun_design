/**
 * 자주 묻는 질문 — 홈(앞 4개)과 상담 안내 #faq에서 쓴다.
 * 기간은 특허법·실용신안법·디자인보호법·상표법의 법정 기간. 법이 바뀌면 `practice.ts`의 존속기간·기한과 함께 고칠 것.
 */
import type { Locale } from "../i18n";

export const faq: Record<Locale, { title: string; all: string; items: Array<{ q: string; a: string }> }> = {
  ko: {
    title: "자주 묻는 질문",
    all: "전체 보기",
    items: [
      {
        q: "이미 공개한 기술도 출원할 수 있나요?",
        a: "공개한 날부터 12개월 안이라면 공지예외를 주장해 국내에 출원할 수 있습니다. 나라마다 인정 범위가 달라, 해외출원 계획이 있다면 공개하기 전에 출원하는 것이 안전합니다.",
      },
      {
        q: "출원부터 등록까지 어떤 절차로 진행되나요?",
        a: "출원 후 심사청구를 하면 심사가 시작되고, 거절이유가 있으면 의견서와 보정서를 제출합니다. 등록결정을 받은 뒤 등록료를 내면 권리가 발생합니다. 특허의 심사청구는 출원일부터 3년 안에 해야 하며, 요건에 맞으면 우선심사를 신청할 수 있습니다.",
      },
      {
        q: "해외출원은 언제까지 결정해야 하나요?",
        a: "국내 출원일을 인정받으려면 특허·실용신안은 12개월, 상표·디자인은 6개월 안에 우선권을 주장해 출원해야 합니다. 특허는 PCT 국제출원을 이용하면 국가별 진입 시점을 우선일부터 30개월 안팎까지 미룰 수 있습니다.",
      },
      {
        q: "상담 전에 어떤 자료를 준비해야 하나요?",
        a: "기술 설명자료, 도면이나 시제품 사진, 공개 이력, 희망 일정을 준비해 주시면 됩니다. 정해진 양식은 없습니다. 온라인 신청서에는 기술의 상세 내용을 적지 마시고 상담할 때 전달해 주세요.",
      },
      {
        q: "특허권은 얼마나 유지되나요?",
        a: "특허와 디자인은 출원일부터 20년, 실용신안은 10년입니다. 상표는 등록일부터 10년이며 10년씩 갱신할 수 있습니다. 특허·실용신안·디자인은 해마다 등록료를 내야 유지됩니다.",
      },
      {
        q: "거절결정을 받으면 등록할 수 없나요?",
        a: "거절결정서를 받은 날부터 3개월 안에 거절결정 불복심판이나 재심사를 청구할 수 있습니다. 결정 이유와 청구항을 검토해 가능한 방법을 안내해 드립니다.",
      },
      {
        q: "비용은 어떻게 정해지나요?",
        a: "권리의 종류, 기술의 난이도, 청구항 수, 출원 국가에 따라 다릅니다. 상담에서 업무 범위를 정한 뒤 비용과 일정을 안내합니다.",
      },
    ],
  },
  en: {
    title: "Frequently asked questions",
    all: "View all",
    items: [
      {
        q: "Can we file for technology that is already public?",
        a: "In Korea you can file with a grace-period claim within 12 months of disclosure. Other countries differ, so if you plan to file abroad it is safer to file before any disclosure.",
      },
      {
        q: "What are the steps from filing to grant?",
        a: "Examination starts once it is requested. If objections are raised, we file arguments and amendments. The right takes effect when the registration fee is paid after allowance. For patents, examination must be requested within three years of filing; accelerated examination is available where requirements are met.",
      },
      {
        q: "When do we need to decide on foreign filing?",
        a: "To keep your Korean filing date, claim priority within 12 months for patents and utility models, or 6 months for trademarks and designs. A PCT application lets you delay national entry to around 30 months from the priority date.",
      },
      {
        q: "What should we prepare for a consultation?",
        a: "A description of the technology, drawings or photos of a prototype, any disclosure history and your timeline. No set format is needed. Please leave technical details out of the online form and share them at the meeting.",
      },
      {
        q: "How long does protection last?",
        a: "Patents and designs last 20 years from filing and utility models 10 years. Trademarks last 10 years from registration and can be renewed. Patents, utility models and designs require annual fees.",
      },
      {
        q: "Is a refusal final?",
        a: "You can appeal or request re-examination within three months of receiving the decision. We review the grounds and your claims and advise on the options.",
      },
      {
        q: "How are fees decided?",
        a: "They depend on the type of right, the technology, the number of claims and the countries. We quote cost and schedule after agreeing the scope.",
      },
    ],
  },
};
