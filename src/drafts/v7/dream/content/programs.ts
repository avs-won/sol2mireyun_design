/**
 * (사)꿈을 키우는 세상 — 사업 안내 콘텐츠
 * 출처: dreamtogether.kr "꿈을키우는세상에서는?"(Our Business · Target) · "주요사업"(Main Program) 이미지,
 *       사진자료 · 공지사항 게시글 (2026-12-14 수집)
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export type TargetId = "youth" | "vulnerable" | "corporate" | "parents";

export type Target = {
  id: TargetId;
  label: L;
  /** 한 줄 요약 */
  summary: L;
  programs: { name: L; desc: L }[];
  /** 자리 표시용 사진(AI 생성 이미지) — 정식 오픈 전 실제 활동 사진으로 교체 */
  image: string;
  imageAlt: L;
};

/** 기존 사이트 "꿈을 키우는 세상" 원형 도식의 4개 대상 */
export const targets: Target[] = [
  {
    id: "youth",
    image: "/v7/dream/prog-drama.jpg",
    imageAlt: {
      ko: "연습실에서 둥글게 모여 연극 연습을 하는 청소년들",
      en: "Teenagers rehearsing a scene together in a studio",
    },
    label: { ko: "청소년", en: "Youth" },
    summary: {
      ko: "연극과 놀이, 캠프로 스스로 생각하고 말하는 힘을 키웁니다.",
      en: "Theatre, play and camps that build the confidence to think and speak for oneself.",
    },
    programs: [
      {
        name: { ko: "무늬만 학교", en: "‘Just-for-Show’ School" },
        desc: { ko: "연극을 통한 소통과 멘토링", en: "Communication and mentoring through theatre" },
      },
      {
        name: { ko: "드림빌더", en: "Dream Builder" },
        desc: { ko: "인성 · 적성 탐색과 꿈 찾기 프로그램", en: "Character, aptitude and dream-finding programme" },
      },
      {
        name: { ko: "문화교육 프로그램", en: "Culture classes" },
        desc: { ko: "연기 교육, 역사 캠프 운영", en: "Acting lessons and history camps" },
      },
    ],
  },
  {
    id: "vulnerable",
    image: "/v7/dream/prog-music.jpg",
    imageAlt: { ko: "기타와 카혼으로 함께 연주하는 사람들", en: "People playing guitar and cajón together" },
    label: { ko: "취약계층", en: "Vulnerable communities" },
    summary: {
      ko: "찾아가는 공연으로 문화의 문턱을 낮춥니다.",
      en: "Performances that come to people, lowering the threshold to culture.",
    },
    programs: [
      {
        name: { ko: "문화 나눔 사업", en: "Culture sharing" },
        desc: {
          ko: "무빙 씨어터(MOVING THEATER) — 직접 찾아가는 무대",
          en: "MOVING THEATER — a stage that travels to its audience",
        },
      },
    ],
  },
  {
    id: "corporate",
    image: "/v7/dream/hero-stage.jpg",
    imageAlt: {
      ko: "버건디 막 옆에 의자 두 개가 놓인 소극장 무대",
      en: "A small theatre stage with two chairs beside a burgundy curtain",
    },
    label: { ko: "기업", en: "Companies" },
    summary: {
      ko: "기업의 사회공헌이 현장에 닿도록 함께 설계합니다.",
      en: "Designing corporate giving that actually reaches the field.",
    },
    programs: [
      {
        name: { ko: "컨설팅", en: "Consulting" },
        desc: { ko: "사회공헌 프로그램 컨설팅 · 행사 기획", en: "CSR programme consulting and event planning" },
      },
    ],
  },
  {
    id: "parents",
    image: "/v7/dream/prog-garden.jpg",
    imageAlt: { ko: "두 사람이 함께 새싹을 심는 손", en: "Two pairs of hands planting a seedling together" },
    label: { ko: "학부모", en: "Parents" },
    summary: {
      ko: "아이 곁의 어른이 먼저 쉬고 회복할 수 있도록.",
      en: "So the adults beside children can rest and recover first.",
    },
    programs: [
      {
        name: { ko: "맘스 힐링 클럽", en: "Moms’ Healing Club" },
        desc: { ko: "엄마들의 모임", en: "A circle for mothers" },
      },
      {
        name: { ko: "힐링 코치", en: "Healing Coach" },
        desc: { ko: "심리상담사 아카데미 운영", en: "Counsellor training academy" },
      },
    ],
  },
];

export type Signature = {
  id: string;
  kicker: L;
  title: L;
  body: L;
  points?: L<string[]>;
  /** 자리 표시용 사진(AI 생성 이미지) — 정식 오픈 전 실제 활동 사진으로 교체 */
  image: string;
  imageAlt: L;
};

/** 기존 사이트 "주요사업(Main Program)" 3종 + 연혁의 핵심 단체 */
export const signatures: Signature[] = [
  {
    id: "ttan",
    image: "/v7/dream/prog-drama.jpg",
    imageAlt: {
      ko: "연습실에서 둥글게 모여 연극 연습을 하는 청소년들",
      en: "Teenagers rehearsing a scene together in a studio",
    },
    kicker: { ko: "연극교실", en: "Drama class" },
    title: { ko: "‘딴’ 학교 연극교실", en: "The ‘Ttan’ School Drama Class" },
    body: {
      ko: "연극과 놀이로 사고력을 키우고, 다른 사람 앞에서 자기 의견을 떳떳하게 말하고 주장할 수 있는 아이로 자라도록 돕는 연극교실입니다.",
      en: "A drama class where play and theatre help children think for themselves — and grow confident enough to share and stand by their views in front of others.",
    },
  },
  {
    id: "spocal",
    image: "/v7/dream/prog-musical.jpg",
    imageAlt: { ko: "조명이 비추는 창작 뮤지컬 무대", en: "An original musical on a lit stage" },
    kicker: { ko: "창작 뮤지컬", en: "Original musical" },
    title: { ko: "창작 뮤지컬 〈스포칼〉", en: "Original musical ‘Spocal’" },
    body: {
      ko: "스포츠의 감동과 뮤지컬의 리듬을 엮은 새로운 형식의 스포츠 뮤지컬. 사랑과 봉사의 메시지를 관객에게 전하며, 각박해진 사회에 휴머니즘을 건넵니다.",
      en: "A new kind of sports musical weaving the thrill of sport into the rhythm of musical theatre — carrying a message of love and service, and offering warmth to a hurried society.",
    },
  },
  {
    id: "young-adults",
    image: "/v7/dream/prog-music.jpg",
    imageAlt: { ko: "기타와 카혼으로 함께 연주하는 사람들", en: "People playing guitar and cajón together" },
    kicker: { ko: "청장년", en: "Young adults" },
    title: { ko: "청장년의 꿈 찾기", en: "Dreams for young adults" },
    body: {
      ko: "청장년이 스스로 꿈을 찾고 키워 갈 수 있도록 무대와 배움, 창업 상담까지 이어지는 프로그램을 기획합니다.",
      en: "Programmes that help young adults find and grow their own dreams — from the stage and the classroom to start-up advice.",
    },
    points: {
      ko: ["찾아가는 공연 · 뮤지컬 · 합창 · 밴드", "기술 · 디자인 기반 창업 상담", "군부대 문화예술교육 지원"],
      en: [
        "Touring performances, musicals, choirs and bands",
        "Start-up advice in technology and design",
        "Arts education for military units",
      ],
    },
  },
  {
    id: "bluesky",
    image: "/v7/dream/hero-stage.jpg",
    imageAlt: {
      ko: "버건디 막 옆에 의자 두 개가 놓인 소극장 무대",
      en: "A small theatre stage with two chairs beside a burgundy curtain",
    },
    kicker: { ko: "교육 뮤지컬 극단", en: "Theatre company" },
    title: { ko: "극단 푸른하늘", en: "Blue Sky Theatre" },
    body: {
      ko: "2015년 창단한 교육 뮤지컬 극단. 무대를 배움의 장으로 만들어 교육 뮤지컬을 제작하고 공연합니다.",
      en: "An educational musical company founded in 2015, turning the stage into a place of learning.",
    },
  },
];

export type CommunityItem = { title: L; meta: L; body: L };

/** 문화예술교육 · 지역 활동 (연혁 · 사진자료 기반) */
export const community: CommunityItem[] = [
  {
    title: { ko: "낮은음자리 COP", en: "‘Low Clef’ COP" },
    meta: { ko: "음악 · 뮤지컬", en: "Music & musical" },
    body: {
      ko: "음악 · 뮤지컬 문화예술교육 모임. 군부대 문화예술교육지원사업에 선정되어 장병들과 함께했습니다.",
      en: "A music and musical-theatre learning community, selected to bring arts education to military units.",
    },
  },
  {
    title: { ko: "미술로 놀기 COP", en: "‘Playing with Art’ COP" },
    meta: { ko: "시각예술", en: "Visual arts" },
    body: {
      ko: "예술가들과 함께 실크스크린 · 업사이클링 워크숍을 열고 지역 나눔장터와 벼룩시장을 찾아갑니다.",
      en: "Silkscreen and upcycling workshops with artists, held at local sharing markets and flea markets.",
    },
  },
  {
    title: { ko: "청소년 진로직업체험", en: "Youth career experience" },
    meta: { ko: "서울학생배움터 지정", en: "Seoul Student Learning Site" },
    body: {
      ko: "㈜솔투미래연과 함께하는 현장 직업체험. 서울시교육청 진로체험분야 ‘서울학생배움터’로 지정되었습니다.",
      en: "Hands-on job experience run with SOL2 MIREYUN, designated a ‘Seoul Student Learning Site’ by the Seoul education office.",
    },
  },
  {
    title: { ko: "꿈꾸는 가드닝", en: "Dreaming Gardening" },
    meta: { ko: "청소년마을예술단", en: "Youth village art troupe" },
    body: {
      ko: "서울문화재단 꿈다락토요문화학교 청소년마을예술단. 1기 · 2기를 운영했습니다.",
      en: "A youth village art troupe in the Seoul Saturday Culture School, run over two cohorts.",
    },
  },
  {
    title: { ko: "탄천 팝팝 디자인", en: "Tancheon Pop-Pop Design" },
    meta: { ko: "지역특성화 예술교육", en: "Local arts education" },
    body: {
      ko: "탄천을 주제로 드로잉 · 실크스크린 · 컬러링북 · 디자인 수업을 열어 주민들이 예술로 만나고 소통했습니다.",
      en: "Drawing, silkscreen, colouring-book and design classes themed on the Tancheon stream, bringing neighbours together through art.",
    },
  },
  {
    title: { ko: "리듬으로 만나기", en: "Meeting Through Rhythm" },
    meta: { ko: "강남마을넷 마을아카데미", en: "Gangnam village academy" },
    body: {
      ko: "에그쉐이커 · 카주 · 젬베 · 카혼으로 이웃과 함께 연주하는 생활 음악 모임.",
      en: "Neighbours playing together on egg shakers, kazoos, djembes and cajóns.",
    },
  },
];
