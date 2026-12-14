/**
 * (사)꿈을 키우는 세상 — 현장 사진 자료 + 홈 첫 화면의 세 가지 사업
 *
 * 사진 출처: dreamtogether.kr 커뮤니티 > 사진자료 게시판 원본(2013~2016, 가로 820px 이하).
 * 법인이 직접 공개한 사진만 골랐고, 미성년 학생 얼굴이 크게 보이는 사진 · 공연 포스터(출연자 프로필) ·
 * 정치 행사 사진은 제외했다. 정식 오픈 전 클라이언트에게 게시 동의 · 최신 고해상도 사진 교체를 확인할 것.
 *
 * 새 사진 올리는 법: `gallery` 배열 맨 위에 항목을 추가하면 홈(앞 6장) · 소식 페이지(전체)에 자동 반영.
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export type PillarId = "education" | "stage" | "sharing";

export type GalleryItem = {
  id: string;
  /** public 기준 경로 */
  image: string;
  pillar: PillarId;
  /** 알 수 있는 만큼만 ("2015-10", "2015") — 모르면 빈 문자열 */
  date: string;
  title: L;
  caption: L;
};

export const gallery: GalleryItem[] = [
  {
    id: "learning-site-2016",
    image: "/v7/dream/archive/seoul-learning-site-2016.jpg",
    pillar: "education",
    date: "2016",
    title: { ko: "서울학생배움터 지정", en: "Designated Seoul Student Learning Site" },
    caption: {
      ko: "현장직업체험 프로그램이 서울시교육청 진로체험 분야 배움터로 지정되었습니다.",
      en: "Our hands-on career programme was designated a learning site by the Seoul Office of Education.",
    },
  },
  {
    id: "rhythm-class-2015",
    image: "/v7/dream/archive/rhythm-class-2015.jpg",
    pillar: "education",
    date: "2015-10",
    title: { ko: "리듬으로 만나기", en: "Meeting through Rhythm" },
    caption: {
      ko: "젬베와 카혼으로 한 달 동안 함께 리듬을 맞춘 음악 모임.",
      en: "A month of playing djembe and cajón together.",
    },
  },
  {
    id: "rhythm-gangnam-2015",
    image: "/v7/dream/archive/rhythm-gangnam-2015.jpg",
    pillar: "education",
    date: "2015-10",
    title: { ko: "강남마을넷 마을아카데미", en: "Gangnam Village Academy" },
    caption: {
      ko: "마을 이웃들과 에그쉐이커 · 마라카스로 ‘리듬으로 만나기’를 진행했습니다.",
      en: "‘Meeting through Rhythm’ with neighbours, using egg shakers and maracas.",
    },
  },
  {
    id: "wildflower-painting-2015",
    image: "/v7/dream/archive/wildflower-painting-2015.jpg",
    pillar: "education",
    date: "2015",
    title: { ko: "탄천 야생화 그리기", en: "Drawing Tancheon Wildflowers" },
    caption: {
      ko: "지역 이웃 모임 ‘가을국화’와 함께 탄천의 야생화를 그렸습니다.",
      en: "Painting the wildflowers of Tancheon stream with a local neighbours’ group.",
    },
  },
  {
    id: "wildflower-exhibition-2015",
    image: "/v7/dream/archive/wildflower-exhibition-2015.jpg",
    pillar: "education",
    date: "2015",
    title: { ko: "야생화 그림 전시", en: "Wildflower Exhibition" },
    caption: {
      ko: "모임에서 그린 야생화 엽서를 송파의 공유 공간에 전시했습니다.",
      en: "The finished wildflower cards on show at a shared space in Songpa.",
    },
  },
  {
    id: "upcycle-silkscreen",
    image: "/v7/dream/archive/upcycle-silkscreen.jpg",
    pillar: "education",
    date: "",
    title: { ko: "미술로 놀기 · 실크스크린 워크숍", en: "Playing with Art · Silkscreen" },
    caption: {
      ko: "예술가들과 업사이클링 연구모임 ‘업사이클라이프’를 꾸려 거리 워크숍을 열었습니다.",
      en: "An upcycling workshop run with local artists in the street.",
    },
  },
  {
    id: "portrait-class-2014",
    image: "/v7/dream/archive/portrait-class-2014.jpg",
    pillar: "education",
    date: "2014-11",
    title: { ko: "연필 인물화 강좌", en: "Pencil Portrait Class" },
    caption: {
      ko: "사무실에서 상시로 열었던 연필 인물화 강좌의 작품들.",
      en: "Work from our ongoing pencil portrait class.",
    },
  },
  {
    id: "healing-musical",
    image: "/v7/dream/archive/healing-musical.jpg",
    pillar: "stage",
    date: "",
    title: { ko: "음악으로 치유하는 뮤지컬 〈음치〉", en: "Healing Musical ‘Eumchi’" },
    caption: {
      ko: "협력 극단 바이플레잉과 함께 무대에 올린 치유 뮤지컬.",
      en: "A healing musical staged with partner company By Playing.",
    },
  },
  {
    id: "sea-concert-2013",
    image: "/v7/dream/archive/sea-concert-2013.jpg",
    pillar: "stage",
    date: "2013-12",
    title: { ko: "바다사랑 송년음악회", en: "Love of the Sea Year-End Concert" },
    caption: {
      ko: "국립해양박물관에서 열린 송년음악회에 함께했습니다.",
      en: "A year-end concert at the National Maritime Museum.",
    },
  },
  {
    id: "seniors-volunteer",
    image: "/v7/dream/archive/seniors-volunteer.jpg",
    pillar: "sharing",
    date: "",
    title: { ko: "어르신 삼계탕 봉사 · 힐링콘서트", en: "Meals & Healing Concert for Seniors" },
    caption: {
      ko: "법인이 후원한 부평의 어르신 삼계탕 나눔과 작은 음악회.",
      en: "A shared meal and small concert for seniors in Bupyeong, supported by us.",
    },
  },
];

export const galleryHeads = {
  kicker: { ko: "사진 자료", en: "Photo archive" } as L,
  title: { ko: "현장의 기록.", en: "From the field." } as L,
  lead: {
    ko: "교실과 무대, 마을과 봉사 현장에서 함께한 순간들입니다. 사진을 누르면 크게 볼 수 있습니다.",
    en: "Moments from classrooms, stages, neighbourhoods and volunteer days. Select a photo to enlarge it.",
  } as L,
  more: { ko: "사진 자료 전체 보기", en: "See all photos" } as L,
  close: { ko: "닫기", en: "Close" } as L,
  prev: { ko: "이전 사진", en: "Previous photo" } as L,
  next: { ko: "다음 사진", en: "Next photo" } as L,
};

/** 기존 사이트 첫 화면의 세 동그라미(문화예술교육 · 공연기획 · 사회공헌)를 이어받은 세 가지 사업 */
export const pillars: {
  id: PillarId;
  label: L;
  line: L;
  image: string;
  imageAlt: L;
  href: { page: "programs" | "news" | "home"; hash: string };
}[] = [
  {
    id: "education",
    label: { ko: "문화예술교육", en: "Arts education" },
    line: {
      ko: "연극 · 음악 · 미술로 청소년과 이웃의 꿈을 키웁니다.",
      en: "Theatre, music and art that grow young people’s dreams.",
    },
    image: "/v7/dream/archive/rhythm-class-2015.jpg",
    imageAlt: { ko: "둥글게 앉아 젬베와 카혼을 연주하는 사람들", en: "People in a circle playing djembe and cajón" },
    href: { page: "programs", hash: "community" },
  },
  {
    id: "stage",
    label: { ko: "공연기획", en: "Productions" },
    line: {
      ko: "창작 뮤지컬과 음악회로 무대에 설 기회를 만듭니다.",
      en: "Original musicals and concerts that put people on stage.",
    },
    image: "/v7/dream/archive/healing-musical.jpg",
    imageAlt: { ko: "뮤지컬 공연을 마치고 무대 위에 모인 출연진", en: "Musical cast gathered on stage after a show" },
    href: { page: "programs", hash: "signature" },
  },
  {
    id: "sharing",
    label: { ko: "사회공헌", en: "Giving back" },
    line: {
      ko: "어르신 · 취약계층 이웃과 나눔과 봉사를 이어갑니다.",
      en: "Sharing and volunteering with seniors and neighbours in need.",
    },
    image: "/v7/dream/archive/seniors-volunteer.jpg",
    imageAlt: { ko: "천막 아래 모인 어르신들과 봉사자들", en: "Seniors and volunteers gathered under a tent" },
    href: { page: "news", hash: "photos" },
  },
];
