/**
 * (사)꿈을 키우는 세상 — 후원·참여 페이지
 *  - 후원 계좌번호는 원본 출처를 확인하지 못해 싣지 않고 전화 · 이메일 문의로 안내한다(정식 오픈 전 확인).
 *  - 함께한 기관은 기존 사이트 연혁 · 소식에 나온 곳만 싣는다.
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export const donate = {
  title: { ko: "후원 안내", en: "Donate" } as L,
  lead: {
    ko: "보내 주신 후원금은 문화예술교육과 공연, 사회공헌 사업에 사용합니다.",
    en: "Donations go to arts education, performances and community work.",
  } as L,
  rows: [
    {
      label: { ko: "사용처", en: "Used for" } as L,
      text: {
        ko: "청소년·취약계층 문화예술교육, 찾아가는 공연, 지역 나눔 활동",
        en: "Arts education for young people and vulnerable groups, touring performances, community sharing",
      } as L,
    },
    {
      label: { ko: "후원 방법", en: "How to give" } as L,
      text: {
        ko: "전화나 이메일로 문의하시면 후원 계좌와 절차를 안내해 드립니다.",
        en: "Call or email us and we will send you the account details and steps.",
      } as L,
    },
    {
      label: { ko: "기부금영수증", en: "Receipts" } as L,
      text: {
        ko: "발급에 필요한 사항은 후원 문의 때 함께 안내해 드립니다.",
        en: "Please ask about donation receipts when you contact us.",
      } as L,
    },
    {
      label: { ko: "활용실적", en: "Reporting" } as L,
      text: {
        ko: "연간 기부금 모금액과 활용실적 명세서를 매년 공개합니다.",
        en: "We publish an annual statement of donations received and spent.",
      } as L,
    },
  ],
};

export const participate = {
  title: { ko: "프로그램 참여", en: "Take part" } as L,
  lead: {
    ko: "모집 일정은 공지·소식에서 확인하실 수 있습니다. 학교와 기관은 일정을 협의해 진행합니다.",
    en: "Calls for participants are posted under Notices and news. Schools and organisations can arrange a schedule with us.",
  } as L,
  head: { ko: ["참여 대상", "프로그램", "신청 방법"], en: ["Who", "Programmes", "How to apply"] } as L<string[]>,
  rows: [
    {
      who: { ko: "개인", en: "Individuals" } as L,
      what: { ko: "연극교실, 음악·미술 모임", en: "Drama class, music and art groups" } as L,
      how: { ko: "모집 공지 확인 후 전화·이메일 신청", en: "Check the notice, then apply by phone or email" } as L,
    },
    {
      who: { ko: "학교", en: "Schools" } as L,
      what: { ko: "청소년 진로직업체험, 드림빌더", en: "Career experience days, Dream Builder" } as L,
      how: { ko: "희망 일정과 인원을 정해 문의", en: "Contact us with preferred dates and group size" } as L,
    },
    {
      who: { ko: "복지시설·기관", en: "Welfare and public organisations" } as L,
      what: { ko: "찾아가는 공연, 문화예술교육", en: "Touring performances, arts education" } as L,
      how: { ko: "장소와 대상, 일정을 정해 문의", en: "Contact us with the venue, audience and dates" } as L,
    },
    {
      who: { ko: "학부모", en: "Parents" } as L,
      what: { ko: "맘스 힐링 클럽, 힐링 코치", en: "Moms’ Healing Club, Healing Coach" } as L,
      how: { ko: "전화·이메일 신청", en: "Apply by phone or email" } as L,
    },
  ],
};

export const partner = {
  title: { ko: "기업·기관 협력", en: "Partnerships" } as L,
  lead: {
    ko: "기업의 사회공헌 프로그램 컨설팅과 문화행사 기획을 맡고 있습니다.",
    en: "We advise on corporate social contribution programmes and plan cultural events.",
  } as L,
  services: [
    {
      title: { ko: "사회공헌 프로그램 컨설팅", en: "Social contribution consulting" } as L,
      body: {
        ko: "기업에 맞는 문화예술 나눔 프로그램을 제안하고 운영을 돕습니다.",
        en: "We propose arts-based programmes that suit the company and help run them.",
      } as L,
    },
    {
      title: { ko: "문화행사 기획", en: "Cultural event planning" } as L,
      body: {
        ko: "음악회와 뮤지컬, 지역 행사를 기획하고 진행합니다.",
        en: "We plan and run concerts, musicals and local events.",
      } as L,
    },
  ],
  listTitle: { ko: "함께한 기관", en: "Organisations we have worked with" } as L,
  list: [
    { ko: "한국문화예술교육진흥원", en: "Korea Arts & Culture Education Service" },
    { ko: "서울문화재단", en: "Seoul Foundation for Arts and Culture" },
    { ko: "서울특별시교육청", en: "Seoul Metropolitan Office of Education" },
    { ko: "용인문화재단", en: "Yongin Cultural Foundation" },
    { ko: "한국대학뮤지컬교수협의회", en: "Korean university musical professors’ council" },
    { ko: "나주시청", en: "Naju City" },
    { ko: "한국장애경제인협회", en: "Korea Disabled Entrepreneurs Association" },
    { ko: "(사)한식문화교류협회", en: "Korean Food Culture Exchange Association" },
  ] as L[],
};

export const transparency = {
  title: { ko: "기부금 공시", en: "Donation reports" } as L,
  lead: {
    ko: "2014년분부터 매년 명세서를 공개하고 있습니다.",
    en: "Annual statements have been published for every year since 2014.",
  } as L,
  head: { ko: ["연도", "제목", "상태"], en: ["Year", "Title", "Status"] } as L<string[]>,
  rowLabel: { ko: "연간 기부금 모금액 및 활용실적 명세서", en: "Annual donation and expenditure statement" } as L,
  published: { ko: "공개", en: "Published" } as L,
};

export const contactCopy = {
  title: { ko: "후원·참여 문의", en: "Contact" } as L,
  body: {
    ko: "전화나 이메일로 문의하시면 담당자가 안내해 드립니다.",
    en: "Call or email us and a member of staff will help you.",
  } as L,
  email: { ko: "이메일", en: "Email" } as L,
};
