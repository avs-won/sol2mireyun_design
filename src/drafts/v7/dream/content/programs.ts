/**
 * (사)꿈을 키우는 세상 — 주요사업 콘텐츠
 * 출처: dreamtogether.kr "꿈을키우는세상에서는?"(Our Business · Target) · "주요사업"(Main Program) 이미지,
 *       연혁 · 사진자료 · 공지사항 게시글 (2026-12-14 수집)
 * 사진은 모두 기존 사이트에 공개된 실제 활동 사진이다. 사진이 없는 사업은 글로만 싣는다(다른 행사 사진을 붙이지 않는다).
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export type TargetId = "youth" | "vulnerable" | "corporate" | "parents";

export type Target = {
  id: TargetId;
  label: L;
  summary: L;
  programs: { name: L; desc: L }[];
  image: string;
  imageAlt: L;
};

const archive = (f: string) => `/v7/dream/archive/${f}.jpg`;

/** 기존 사이트 "꿈을 키우는 세상" 원형 도식의 4개 대상 */
export const targets: Target[] = [
  {
    id: "youth",
    image: archive("seoul-learning-site-2016"),
    imageAlt: { ko: "서울학생배움터 진로체험분야 지정 현판", en: "Seoul Student Learning Site plaque" },
    label: { ko: "청소년", en: "Youth" },
    summary: {
      ko: "연극 수업과 캠프, 진로 탐색 프로그램을 운영합니다.",
      en: "Drama classes, camps and career exploration programmes.",
    },
    programs: [
      {
        name: { ko: "무늬만 학교", en: "‘Just-for-Show’ School" },
        desc: { ko: "연극을 통한 소통과 멘토링", en: "Communication and mentoring through theatre" },
      },
      {
        name: { ko: "드림빌더", en: "Dream Builder" },
        desc: { ko: "인성·적성 탐색과 꿈 찾기", en: "Character and aptitude exploration" },
      },
      {
        name: { ko: "문화교육 프로그램", en: "Culture classes" },
        desc: { ko: "연기 교육, 역사 캠프", en: "Acting lessons and history camps" },
      },
    ],
  },
  {
    id: "vulnerable",
    image: archive("seniors-volunteer"),
    imageAlt: { ko: "천막 아래에서 열린 어르신 힐링콘서트", en: "A healing concert for seniors under a tent" },
    label: { ko: "취약계층", en: "Vulnerable communities" },
    summary: {
      ko: "공연장을 찾기 어려운 분들을 직접 찾아가 공연합니다.",
      en: "Performances taken to people who find it hard to reach a theatre.",
    },
    programs: [
      {
        name: { ko: "문화 나눔 사업", en: "Culture sharing" },
        desc: { ko: "찾아가는 공연 ‘무빙 씨어터’", en: "‘Moving Theater’ touring performances" },
      },
    ],
  },
  {
    id: "corporate",
    image: archive("sea-concert-2013"),
    imageAlt: { ko: "바다사랑 송년음악회 공연 무대", en: "On stage at the Love of the Sea year-end concert" },
    label: { ko: "기업", en: "Companies" },
    summary: {
      ko: "기업의 사회공헌 프로그램을 기획하고 운영을 돕습니다.",
      en: "Planning and support for corporate social contribution programmes.",
    },
    programs: [
      {
        name: { ko: "사회공헌 컨설팅", en: "Consulting" },
        desc: { ko: "프로그램 컨설팅, 행사 기획", en: "Programme consulting and event planning" },
      },
    ],
  },
  {
    id: "parents",
    image: archive("wildflower-painting-2015"),
    imageAlt: { ko: "야생화 그리기 모임의 그림과 채색 도구", en: "Paintings and paints from a wildflower drawing group" },
    label: { ko: "학부모", en: "Parents" },
    summary: {
      ko: "학부모 모임과 심리상담 교육을 운영합니다.",
      en: "Parent groups and counselling courses.",
    },
    programs: [
      {
        name: { ko: "맘스 힐링 클럽", en: "Moms’ Healing Club" },
        desc: { ko: "엄마들의 모임", en: "A circle for mothers" },
      },
      {
        name: { ko: "힐링 코치", en: "Healing Coach" },
        desc: { ko: "심리상담사 아카데미", en: "Counsellor training academy" },
      },
    ],
  },
];

export type Signature = { id: string; kind: L; title: L; body: L };

/** 공연·연극 사업 — 기존 사이트 "주요사업(Main Program)" + 연혁 · 사진자료의 단체와 공연 */
export const signatures: Signature[] = [
  {
    id: "ttan",
    kind: { ko: "연극교실", en: "Drama class" },
    title: { ko: "‘딴’ 학교 연극교실", en: "The ‘Ttan’ School drama class" },
    body: {
      ko: "연극 놀이로 생각하는 힘을 기르고, 다른 사람 앞에서 자기 의견을 말하는 연습을 합니다.",
      en: "Children practise thinking for themselves and speaking up in front of others through drama and play.",
    },
  },
  {
    id: "spocal",
    kind: { ko: "창작 뮤지컬", en: "Original musical" },
    title: { ko: "스포츠 뮤지컬 〈스포칼〉", en: "Sports musical ‘Spocal’" },
    body: {
      ko: "스포츠를 소재로 만든 창작 뮤지컬입니다. 사랑과 봉사를 이야기합니다.",
      en: "An original musical built around sport, with a story about love and service.",
    },
  },
  {
    id: "eumchi",
    kind: { ko: "치유 뮤지컬", en: "Healing musical" },
    title: { ko: "뮤지컬 〈음치〉", en: "Musical ‘Eumchi’" },
    body: {
      ko: "음악 치유를 주제로 협력 극단 바이플레잉과 함께 무대에 올린 뮤지컬입니다.",
      en: "A musical about healing through music, staged with partner company By Playing.",
    },
  },
  {
    id: "moving-theater",
    kind: { ko: "찾아가는 공연", en: "Touring" },
    title: { ko: "무빙 씨어터", en: "Moving Theater" },
    body: {
      ko: "공연장을 찾기 어려운 관객에게 직접 찾아가 공연합니다.",
      en: "Performances taken directly to audiences who cannot easily visit a theatre.",
    },
  },
  {
    id: "bluesky",
    kind: { ko: "교육 뮤지컬 극단", en: "Theatre company" },
    title: { ko: "극단 푸른하늘", en: "Blue Sky Theatre" },
    body: {
      ko: "2015년 창단한 극단으로 교육 뮤지컬을 제작하고 공연합니다.",
      en: "Founded in 2015, the company produces and performs educational musicals.",
    },
  },
  {
    id: "young-adults",
    kind: { ko: "청장년 지원", en: "Young adults" },
    title: { ko: "청장년 문화예술 프로그램", en: "Arts programme for young adults" },
    body: {
      ko: "뮤지컬, 합창, 밴드 활동과 기술·디자인 분야 창업 상담을 지원합니다.",
      en: "Musicals, choir and band activities, plus start-up advice in technology and design.",
    },
  },
];

/** 공연·연극 사업 대표 사진 (실제 공연 사진) */
export const stagePhoto = {
  image: archive("healing-musical"),
  alt: { ko: "뮤지컬 〈음치〉 공연을 마친 출연진", en: "The cast of the musical ‘Eumchi’ after a show" } as L,
  caption: { ko: "뮤지컬 〈음치〉 출연진", en: "The cast of ‘Eumchi’" } as L,
};

export type StageRecord = { date: string; title: L; role: L; place: L };

/** 공연·행사 이력 — 연혁 · 활동 소식에서 확인되는 것만 */
export const stageRecords: { title: L; head: L<string[]>; rows: StageRecord[] } = {
  title: { ko: "공연·행사 이력", en: "Past performances and events" },
  head: { ko: ["시기", "공연·행사", "역할", "장소"], en: ["Date", "Event", "Role", "Venue"] },
  rows: [
    {
      date: "2017-01",
      title: { ko: "‘라 세라타 무지칼레’ 창단 연주회", en: "Inaugural concert of ‘La Serata Musicale’" },
      role: { ko: "주최", en: "Host" },
      place: { ko: "올림푸스홀", en: "Olympus Hall" },
    },
    {
      date: "2016-07",
      title: { ko: "제12회 즐겨라 뮤지컬 페스티벌", en: "12th ‘Enjoy Musical’ Festival" },
      role: { ko: "공동 주관", en: "Co-organiser" },
      place: { ko: "용인포은아트홀 외", en: "Yongin Poeun Art Hall and others" },
    },
    {
      date: "2013-12",
      title: { ko: "바다사랑 송년음악회", en: "Love of the Sea Year-End Concert" },
      role: { ko: "참여", en: "Participant" },
      place: { ko: "국립해양박물관", en: "National Maritime Museum" },
    },
    {
      date: "2012",
      title: { ko: "〈비틀깨비〉", en: "‘Beetle Goblin’" },
      role: { ko: "공연", en: "Performance" },
      place: { ko: "숲", en: "Sup" },
    },
    {
      date: "2011",
      title: {
        ko: "〈비틀깨비〉, 〈빨간모자야 노래를 부르렴〉",
        en: "‘Beetle Goblin’ and ‘Sing, Little Red Riding Hood’",
      },
      role: { ko: "공연", en: "Performance" },
      place: { ko: "숲", en: "Sup" },
    },
  ],
};

export type CommunityItem = { id: string; period: string; title: L; field: L; body: L; partner: L };

/** 문화예술교육 사업 목록 (연혁 · 사진자료 · 소식 기반, 최근 순) */
export const community: { head: L<string[]>; photos: string[]; items: CommunityItem[] } = {
  head: { ko: ["연도", "사업명", "내용", "협력 기관"], en: ["Year", "Programme", "Details", "Partner"] },
  /** 목록 위에 싣는 활동사진 — content/gallery.ts의 id */
  photos: ["rhythm-gangnam-2015", "upcycle-silkscreen", "wildflower-exhibition-2015", "portrait-class-2014"],
  items: [
    {
      id: "career",
      period: "2016",
      title: { ko: "청소년 진로직업체험", en: "Youth career experience" },
      field: { ko: "진로체험", en: "Career" },
      body: {
        ko: "㈜솔투미래연과 함께하는 현장 직업체험입니다. 중학생을 대상으로 진행했습니다.",
        en: "On-site job experience for middle school students, run with SOL2 MIREYUN.",
      },
      partner: { ko: "서울특별시교육청", en: "Seoul Metropolitan Office of Education" },
    },
    {
      id: "gardening",
      period: "2016",
      title: { ko: "꿈꾸는 가드닝", en: "Dreaming Gardening" },
      field: { ko: "청소년마을예술단", en: "Youth art troupe" },
      body: {
        ko: "꿈다락토요문화학교 청소년마을예술단으로 1기와 2기를 운영했습니다.",
        en: "A youth village art troupe in the Saturday Culture School, run over two cohorts.",
      },
      partner: { ko: "서울문화재단", en: "Seoul Foundation for Arts and Culture" },
    },
    {
      id: "tancheon",
      period: "2016",
      title: { ko: "탄천 팝팝 디자인", en: "Tancheon Pop-Pop Design" },
      field: { ko: "지역특성화", en: "Local arts" },
      body: {
        ko: "탄천을 주제로 드로잉, 실크스크린, 컬러링북, 디자인 수업을 열었습니다.",
        en: "Drawing, silkscreen, colouring-book and design classes about the Tancheon stream.",
      },
      partner: { ko: "서울문화재단", en: "Seoul Foundation for Arts and Culture" },
    },
    {
      id: "lowclef",
      period: "2014~2016",
      title: { ko: "낮은음자리", en: "Low Clef" },
      field: { ko: "음악·뮤지컬", en: "Music and musical" },
      body: {
        ko: "군부대 문화예술교육지원사업에 선정되어 장병 대상 수업을 진행했습니다.",
        en: "Selected for the military arts-education programme and taught classes for soldiers.",
      },
      partner: { ko: "한국문화예술교육진흥원", en: "Korea Arts & Culture Education Service" },
    },
    {
      id: "rhythm",
      period: "2015",
      title: { ko: "리듬으로 만나기", en: "Meeting Through Rhythm" },
      field: { ko: "생활 음악", en: "Community music" },
      body: {
        ko: "젬베, 카혼, 카주, 에그쉐이커로 이웃과 함께 연주했습니다.",
        en: "Neighbours played together on djembes, cajóns, kazoos and egg shakers.",
      },
      partner: { ko: "강남마을넷 마을아카데미", en: "Gangnam village academy" },
    },
    {
      id: "wildflower",
      period: "2015",
      title: { ko: "탄천 야생화 그리기", en: "Drawing Tancheon wildflowers" },
      field: { ko: "시각예술", en: "Visual arts" },
      body: {
        ko: "탄천의 야생화를 그려 지역 공유 공간에 전시했습니다.",
        en: "Wildflower paintings made together and shown in a local shared space.",
      },
      partner: { ko: "이웃 모임 ‘가을국화’", en: "A local neighbours’ group" },
    },
    {
      id: "play-art",
      period: "2014~",
      title: { ko: "미술로 놀기", en: "Playing with Art" },
      field: { ko: "시각예술", en: "Visual arts" },
      body: {
        ko: "나눔장터와 벼룩시장에서 실크스크린, 업사이클링 워크숍을 열었습니다.",
        en: "Silkscreen and upcycling workshops at sharing markets and flea markets.",
      },
      partner: { ko: "연구모임 ‘업사이클라이프’", en: "Local artists’ upcycling group" },
    },
    {
      id: "portrait",
      period: "2014",
      title: { ko: "연필 인물화·미술사 강좌", en: "Pencil portrait and art history" },
      field: { ko: "상시 강좌", en: "Regular class" },
      body: {
        ko: "누구나 참여할 수 있는 강좌를 법인 사무실에서 열었습니다.",
        en: "Open classes held at our office.",
      },
      partner: { ko: "자체 운영", en: "Run by us" },
    },
  ],
};
