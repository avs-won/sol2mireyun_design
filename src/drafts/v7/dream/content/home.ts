/**
 * (사)꿈을 키우는 세상 — 홈 · 페이지 머리 문구
 * 섹션 제목은 메뉴 이름 · 사업 이름을 그대로 쓴다(구호 · 질문형 제목 금지). 수치 강조는 하지 않는다(요구사항 3-3).
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export const hero = {
  kicker: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" } as L,
  /** 기존 사이트 메인 배너 문구. {em}…{/em}은 와인 컬러 강조 */
  title: {
    ko: "꿈을 현실로 만드는\n{em}작은 실천{/em}",
    en: "Small acts that\nturn dreams into\n{em}reality{/em}",
  } as L,
  lead: {
    ko: "2011년 설립된 비영리 사단법인입니다. 청소년과 취약계층, 학부모를 위한 연극·음악 교육과 공연, 나눔 사업을 운영합니다.",
    en: "A non-profit association founded in 2011. We run theatre and music education, performances and community programmes for young people, vulnerable groups and parents.",
  } as L,
  ctaPrimary: { ko: "주요사업", en: "Programmes" } as L,
  ctaSecondary: { ko: "후원·참여", en: "Get involved" } as L,
};

/** 스크롤에 따라 어절이 밝아지는 소개 문장 */
export const statement = {
  text: {
    ko: "꿈을 키우는 세상은 취약계층 청장년과 장애인을 돕기 위해 2011년 3월에 설립되었습니다. 상담과 교육, 공연을 거쳐 일자리로 이어지도록 지원합니다.",
    en: "Growing Dreams was founded in March 2011 to support young adults from vulnerable communities and people with disabilities. Our work runs from counselling and education to performance and employment.",
  } as L,
  more: { ko: "법인소개", en: "About us" } as L,
};

export const sectionHeads = {
  targets: {
    title: { ko: "대상별 사업", en: "Programmes by group" } as L,
    lead: {
      ko: "청소년, 취약계층, 기업, 학부모를 대상으로 사업을 운영합니다.",
      en: "Programmes for young people, vulnerable communities, companies and parents.",
    } as L,
  },
  signature: {
    title: { ko: "공연·연극 사업", en: "Theatre and performance" } as L,
    lead: {
      ko: "연극교실과 교육 뮤지컬을 운영하고, 창작 뮤지컬과 음악회를 기획합니다.",
      en: "We run drama classes and educational musicals, and produce original musicals and concerts.",
    } as L,
    more: { ko: "사업 자세히 보기", en: "View programmes" } as L,
  },
  community: {
    title: { ko: "문화예술교육", en: "Arts education" } as L,
    lead: {
      ko: "학교와 군부대, 마을에서 음악·미술 수업과 진로직업체험을 진행했습니다.",
      en: "Music and art classes and career experience days, held in schools, military units and neighbourhoods.",
    } as L,
  },
  journey: {
    title: { ko: "연혁", en: "History" } as L,
    more: { ko: "전체 연혁", en: "Full history" } as L,
  },
  news: {
    title: { ko: "공지·소식", en: "Notices and news" } as L,
  },
  join: {
    title: { ko: "후원·참여", en: "Get involved" } as L,
    lead: {
      ko: "후원, 프로그램 참여, 기업·기관 협력을 안내합니다.",
      en: "How to give, take part in a programme, or partner with us.",
    } as L,
  },
};

export type JoinWay = { id: "donate" | "participate" | "partner"; title: L; body: L };

/** 후원·참여 세 갈래 — 후원·참여 페이지의 같은 id 섹션으로 연결된다 */
export const joinWays: JoinWay[] = [
  {
    id: "donate",
    title: { ko: "후원 안내", en: "Donate" },
    body: {
      ko: "후원금은 문화예술교육과 공연, 사회공헌 사업에 사용하며 활용실적을 매년 공개합니다.",
      en: "Donations fund arts education, performances and community work. We publish a spending report every year.",
    },
  },
  {
    id: "participate",
    title: { ko: "프로그램 참여", en: "Take part" },
    body: {
      ko: "연극교실, 문화예술교육, 진로직업체험에 개인이나 학교, 기관 단위로 참여할 수 있습니다.",
      en: "Join drama classes, arts education or career days as an individual, a school or an organisation.",
    },
  },
  {
    id: "partner",
    title: { ko: "기업·기관 협력", en: "Partnerships" },
    body: {
      ko: "기업의 사회공헌 프로그램을 컨설팅하고 행사를 기획합니다.",
      en: "We advise companies on social contribution programmes and plan events.",
    },
  },
];

/** 하위 페이지 머리 — 제목은 메뉴 이름과 같게 */
export const pageHeads = {
  about: {
    title: { ko: "법인소개", en: "About us" } as L,
    lead: {
      ko: "2011년 (사)쏘스미래연으로 설립되어 2014년 지금의 이름으로 바꾸었습니다.",
      en: "Founded in 2011 as SOS Mireyun and renamed in 2014.",
    } as L,
  },
  programs: {
    title: { ko: "주요사업", en: "Programmes" } as L,
    lead: {
      ko: "대상별 사업과 공연·연극 사업, 문화예술교육을 운영합니다.",
      en: "Programmes by group, theatre and performance, and arts education.",
    } as L,
  },
  news: {
    title: { ko: "알림마당", en: "News" } as L,
    lead: {
      ko: "공지와 보도자료, 활동사진을 안내합니다.",
      en: "Notices, press coverage and activity photos.",
    } as L,
  },
  support: {
    title: { ko: "후원·참여", en: "Get involved" } as L,
    lead: {
      ko: "후원 방법과 프로그램 참여, 기업·기관 협력, 기부금 공시를 안내합니다.",
      en: "Donations, programme participation, partnerships and annual donation reports.",
    } as L,
  },
};

export const newsUi = {
  filterLabel: { ko: "분류", en: "Category" } as L,
  empty: { ko: "등록된 소식이 없습니다.", en: "Nothing here yet." } as L,
};
