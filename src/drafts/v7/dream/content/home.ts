/**
 * (사)꿈을 키우는 세상 — 홈 · 페이지 머리 문구
 * 문장은 기존 사이트(인사말 · 메인 배너 · 사업 안내)에서 가져와 다듬었다. 수치 강조는 하지 않는다(요구사항 3-3).
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export const hero = {
  kicker: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" } as L,
  /** 줄바꿈 기준으로 한 줄씩 등장. {em}…{/em}은 와인 컬러 강조 */
  title: {
    ko: "꿈을 현실로 만드는\n{em}작은 실천{/em}.",
    en: "Small acts that turn\ndreams into {em}reality{/em}.",
  } as L,
  lead: {
    ko: "청소년과 청장년, 취약계층과 학부모의 곁에서 — 연극과 음악, 배움과 나눔으로 한 사람의 꿈이 끝까지 이어지도록 함께 걷습니다.",
    en: "Beside young people, young adults, vulnerable neighbours and parents — through theatre and music, learning and sharing, we walk alongside each dream until it comes true.",
  } as L,
  ctaPrimary: { ko: "사업 안내 보기", en: "Our programmes" } as L,
  ctaSecondary: { ko: "함께하기", en: "Get involved" } as L,
  badge: { ko: "DREAM · TOGETHER · SINCE 2011 · ", en: "DREAM · TOGETHER · SINCE 2011 · " } as L,
  photoAlt: {
    ko: "버건디 막 옆에 의자 두 개가 놓인 소극장 무대",
    en: "A small theatre stage with two chairs beside a burgundy curtain",
  } as L,
  scrollHint: { ko: "스크롤", en: "Scroll" } as L,
};

/** 히어로 아래 흐르는 프로그램 이름 띠 */
export const marquee: L<string[]> = {
  ko: [
    "‘딴’ 학교 연극교실",
    "무빙 씨어터",
    "드림빌더",
    "창작 뮤지컬 〈스포칼〉",
    "낮은음자리",
    "미술로 놀기",
    "꿈꾸는 가드닝",
    "청소년 진로직업체험",
    "맘스 힐링 클럽",
    "극단 푸른하늘",
  ],
  en: [
    "‘Ttan’ School",
    "Moving Theater",
    "Dream Builder",
    "Musical ‘Spocal’",
    "Low Clef",
    "Playing with Art",
    "Dreaming Gardening",
    "Youth Career Days",
    "Moms’ Healing Club",
    "Blue Sky Theatre",
  ],
};

/** 스크롤에 따라 어절이 밝아지는 소개 문장 */
export const statement = {
  kicker: { ko: "우리는", en: "Who we are" } as L,
  text: {
    ko: "2011년 3월, 취약계층 청장년과 장애인의 곁에서 시작했습니다. 상담과 치유에서 교육과 훈련, 그리고 일자리까지 — 그들이 원하는 꿈을 현실로 만드는 문화의 길을 함께 만듭니다.",
    en: "We began in March 2011, beside young adults and people with disabilities from vulnerable communities. From counselling and healing to education, training and real jobs, we build a cultural path that turns the dreams they hold into reality.",
  } as L,
  more: { ko: "인사말 읽기", en: "Read our greeting" } as L,
};

export const sectionHeads = {
  targets: {
    kicker: { ko: "누구와 함께하나요", en: "Who we serve" } as L,
    title: { ko: "네 개의 자리,\n하나의 꿈.", en: "Four circles,\none dream." } as L,
    lead: {
      ko: "청소년 · 취약계층 · 기업 · 학부모. 원의 한 조각을 눌러 각자에게 맞춘 프로그램을 확인하세요.",
      en: "Youth, vulnerable communities, companies and parents. Select a part of the circle to see the programmes for each.",
    } as L,
    hint: { ko: "원을 눌러 보세요", en: "Tap the circle" } as L,
  },
  signature: {
    kicker: { ko: "대표 프로그램", en: "Signature programmes" } as L,
    title: { ko: "무대 위에서\n꿈은 목소리가 됩니다.", en: "On stage,\ndreams find a voice." } as L,
    lead: {
      ko: "연극과 뮤지컬, 공연과 배움이 꿈을 말하는 법을 가르칩니다.",
      en: "Theatre and musicals, performance and learning — ways to give a dream its voice.",
    } as L,
    more: { ko: "사업 안내 전체 보기", en: "All programmes" } as L,
  },
  journey: {
    kicker: { ko: "걸어온 길", en: "Our journey" } as L,
    title: { ko: "작은 실천이\n쌓여 온 시간.", en: "Years built from\nsmall acts." } as L,
    more: { ko: "연혁 전체 보기", en: "Full history" } as L,
    dragHint: { ko: "옆으로 넘겨 보세요", en: "Swipe sideways" } as L,
  },
  news: {
    kicker: { ko: "활동 · 소식", en: "News" } as L,
    title: { ko: "지금, 꿈을 키우는 소식.", en: "What’s growing now." } as L,
  },
  join: {
    kicker: { ko: "함께하기", en: "Get involved" } as L,
    title: { ko: "누군가의 꿈에\n당신의 자리를.", en: "Make room for yourself\nin someone’s dream." } as L,
    lead: {
      ko: "후원과 참여, 협력 — 어떤 방식이든 한 사람의 꿈을 현실 쪽으로 한 걸음 옮깁니다.",
      en: "Giving, taking part or partnering — each moves someone’s dream one step closer to real.",
    } as L,
  },
};

export type JoinWay = { id: string; title: L; body: L; action: L };

export const joinWays: JoinWay[] = [
  {
    id: "give",
    title: { ko: "후원하기", en: "Give" },
    body: {
      ko: "2014년 지정기부금단체로 지정되었고, 해마다 기부금 모금액과 활용실적을 공개합니다.",
      en: "Designated a donation-eligible organisation in 2014, we publish our donation income and spending every year.",
    },
    action: { ko: "기부금 공개 보기", en: "See donation reports" },
  },
  {
    id: "join",
    title: { ko: "프로그램 참여", en: "Take part" },
    body: {
      ko: "연극교실 · 문화예술교육 · 진로체험 · 힐링 모임에 개인, 학교, 기관 단위로 참여할 수 있습니다.",
      en: "Join drama classes, arts education, career days or healing circles — as an individual, a school or an organisation.",
    },
    action: { ko: "프로그램 보기", en: "Browse programmes" },
  },
  {
    id: "partner",
    title: { ko: "기업 · 기관 협력", en: "Partner with us" },
    body: {
      ko: "사회공헌 프로그램 컨설팅과 행사 기획으로 기업의 나눔이 현장에 닿도록 함께 설계합니다.",
      en: "CSR programme consulting and event planning, so a company’s giving reaches the people it is meant for.",
    },
    action: { ko: "문의하기", en: "Contact us" },
  },
];

export const channels = {
  title: { ko: "상담 · 문의 채널", en: "Contact channels" } as L,
  items: [
    { id: "instagram", label: "Instagram", status: { ko: "개설 예정", en: "Coming soon" } as L },
    {
      id: "kakao",
      label: { ko: "카카오톡 채널", en: "KakaoTalk" } as L,
      status: { ko: "개설 예정", en: "Coming soon" } as L,
    },
  ],
};

/** 하위 페이지 머리 */
export const pageHeads = {
  about: {
    kicker: { ko: "법인 소개", en: "About us" } as L,
    title: { ko: "한 사람의 꿈 곁을\n지키는 법인.", en: "An association that\nstays beside each dream." } as L,
    lead: {
      ko: "2011년 (사)쏘스미래연으로 시작해 2014년 지금의 이름이 되기까지 — 꿈을 키우는 세상이 걸어온 길과 일하는 방식을 소개합니다.",
      en: "Founded as SOS Mireyun in 2011 and renamed in 2014 — this is the path we have walked and how we work.",
    } as L,
  },
  programs: {
    kicker: { ko: "사업 안내", en: "Programmes" } as L,
    title: {
      ko: "연극, 음악, 배움, 나눔.\n꿈을 키우는 네 가지 방법.",
      en: "Theatre, music, learning, sharing.\nFour ways dreams grow.",
    } as L,
    lead: {
      ko: "대상에 맞춘 프로그램부터 무대를 만드는 대표 사업, 지역과 함께한 문화예술교육까지.",
      en: "From programmes shaped for each group to our signature stage work and arts education with local communities.",
    } as L,
  },
  news: {
    kicker: { ko: "활동 · 소식", en: "News & activities" } as L,
    title: { ko: "기록이 모여\n신뢰가 됩니다.", en: "Records add up\nto trust." } as L,
    lead: {
      ko: "공지와 보도, 현장의 활동 기록, 그리고 해마다 공개하는 기부금 명세서를 한곳에 모았습니다.",
      en: "Notices, press coverage, field activities and our yearly donation reports — all in one place.",
    } as L,
  },
};

export const programsUi = {
  signatureNote: {
    ko: "대표 프로그램 사진은 정식 오픈 전 최신 현장 사진으로 교체됩니다.",
    en: "Programme photos will be replaced with recent ones before launch.",
  } as L,
  communityTitle: { ko: "문화예술교육 · 지역 활동", en: "Arts education & community" } as L,
  communityLead: {
    ko: "강남과 탄천, 학교와 군부대 — 꿈이 자라는 현장으로 직접 찾아갑니다.",
    en: "Gangnam and the Tancheon, schools and military units — we go where dreams are growing.",
  } as L,
  targetsCta: { ko: "이 대상의 프로그램 문의", en: "Ask about these programmes" } as L,
};

export const newsUi = {
  filterLabel: { ko: "분류", en: "Category" } as L,
  empty: { ko: "해당 분류의 소식이 없습니다.", en: "Nothing here yet." } as L,
  transparencyTitle: { ko: "연간 기부금 모금액 및 활용실적", en: "Annual donation & expenditure reports" } as L,
  transparencyLead: {
    ko: "2014년부터 한 해도 빠짐없이 공개해 왔습니다. 명세서 원문은 정식 오픈 시 연도별 PDF로 연결됩니다.",
    en: "Published every year since 2014. Original statements will be linked as yearly PDFs at launch.",
  } as L,
  published: { ko: "공개", en: "Published" } as L,
  updateNote: {
    ko: "소식은 데이터 파일 한 곳에서 추가 · 수정되며, 정식 오픈 시 관리자 화면(CMS)과 연결할 수 있습니다.",
    en: "News is managed from a single data source and can be connected to a CMS at launch.",
  } as L,
};
