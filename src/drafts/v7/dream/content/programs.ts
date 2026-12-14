/**
 * (사)꿈을 키우는 세상 — 사업 안내 콘텐츠 + 현장 실사 매핑
 * 출처: dreamtogether.kr "꿈을키우는세상에서는?"(4대 대상) · "주요사업"(대표 프로그램) · 연혁 · 사진자료
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export type TargetId = "youth" | "vulnerable" | "corporate" | "parents";

export type Target = {
  id: TargetId;
  label: L;
  tag: L;
  summary: L;
  image: string;
  imageAlt: L;
  caption: L;
  programs: { name: L; desc: L }[];
};

export const targets: Target[] = [
  {
    id: "youth",
    label: { ko: "청소년", en: "Youth" },
    tag: { ko: "연극 · 진로 · 캠프", en: "Drama · Careers · Camps" },
    summary: {
      ko: "연극과 놀이, 진로 체험으로 스스로 생각하고 자기 목소리를 내는 힘을 키웁니다.",
      en: "Through theatre, play and hands-on career days, young people build the confidence to think and speak for themselves.",
    },
    image: "/v7/dream/prog-drama.jpg",
    imageAlt: {
      ko: "햇살이 드는 연습실에서 대본을 들고 둥글게 모여 연극을 연습하는 청소년들",
      en: "Young people seated in a sunlit rehearsal studio reading scripts together",
    },
    caption: {
      ko: "연극과 멘토링으로 자기만의 언어를 찾는 연습실 풍경",
      en: "Finding one's own voice through drama and mentoring",
    },
    programs: [
      {
        name: { ko: "무늬만 학교", en: "'Just-for-Show' School" },
        desc: {
          ko: "연극을 매개로 또래와 소통하고 멘토와 함께 성장하는 워크숍",
          en: "Peer communication and mentoring workshops through theatre",
        },
      },
      {
        name: { ko: "드림빌더", en: "Dream Builder" },
        desc: {
          ko: "인성과 적성을 탐색하며 나만의 진로를 그려 보는 꿈 찾기 프로그램",
          en: "Character, aptitude and personal dream-finding program",
        },
      },
      {
        name: { ko: "문화교육 · 역사캠프", en: "Culture Classes & History Camps" },
        desc: {
          ko: "연기 기초 교육과 체험형 역사캠프, 서울학생배움터 직업체험 운영",
          en: "Acting fundamentals, hands-on history camps and career experience days",
        },
      },
    ],
  },
  {
    id: "vulnerable",
    label: { ko: "취약계층", en: "Underserved Communities" },
    tag: { ko: "찾아가는 무대 · 나눔", en: "Touring Stage · Care" },
    summary: {
      ko: "공연장을 찾기 어려운 이웃에게 무대가 직접 찾아가 문화의 문턱을 낮춥니다.",
      en: "Bringing live stages directly to neighbours with limited access, lowering the threshold to culture.",
    },
    image: "/v7/dream/prog-musical.jpg",
    imageAlt: {
      ko: "따뜻한 조명 아래 소극장 무대에서 열연하는 창작 뮤지컬 공연 장면",
      en: "Performers moving under warm golden and burgundy spotlights in an intimate theatre",
    },
    caption: {
      ko: "관객이 있는 자리로 직접 찾아가는 무빙 씨어터와 나눔 공연",
      en: "Moving Theater and sharing performances brought straight to the audience",
    },
    programs: [
      {
        name: { ko: "무빙 씨어터 (MOVING THEATER)", en: "Moving Theater" },
        desc: {
          ko: "지역 시설, 학교, 복지 현장으로 직접 찾아가는 문화 나눔 공연",
          en: "A travelling stage bringing live performances to schools and welfare centres",
        },
      },
      {
        name: { ko: "청장년 · 장애인 문화 연계", en: "Young Adults & Disability Arts" },
        desc: {
          ko: "상담과 치유에서 문화예술 교육, 현장 활동까지 이어지는 지원",
          en: "Support connecting counselling and healing to arts training and real participation",
        },
      },
    ],
  },
  {
    id: "corporate",
    label: { ko: "기업 · 기관", en: "Companies & Institutions" },
    tag: { ko: "사회공헌 컨설팅", en: "CSR Consulting" },
    summary: {
      ko: "기업과 기관의 사회공헌이 일회성에 그치지 않고 현장에 닿도록 함께 설계합니다.",
      en: "Designing corporate and institutional giving so that social impact genuinely reaches the field.",
    },
    image: "/v7/dream/hero-stage.jpg",
    imageAlt: {
      ko: "버건디 무대 커튼과 따뜻한 조명 아래 대본이 놓인 소극장 연습 무대",
      en: "An intimate theatre stage with a burgundy curtain, warm spotlights and rehearsal chairs",
    },
    caption: {
      ko: "기업의 나눔과 문화예술 현장을 잇는 맞춤형 사회공헌 기획",
      en: "Tailored CSR planning linking corporate giving to cultural arts",
    },
    programs: [
      {
        name: { ko: "사회공헌 프로그램 컨설팅", en: "CSR Program Consulting" },
        desc: {
          ko: "기업의 특성과 지역 수요를 연결한 지속 가능한 문화공헌 기획",
          en: "Sustainable cultural-impact planning aligned with company values and community needs",
        },
      },
      {
        name: { ko: "문화 나눔 행사 · 페스티벌 공동 주관", en: "Joint Cultural Events & Festivals" },
        desc: {
          ko: "지역 축제, 힐링 콘서트, 임직원 참여형 문화예술 나눔 행사 운영",
          en: "Community festivals, healing concerts and employee-engaged cultural sharing events",
        },
      },
    ],
  },
  {
    id: "parents",
    label: { ko: "학부모", en: "Parents" },
    tag: { ko: "치유 · 회복 · 모임", en: "Healing · Circles" },
    summary: {
      ko: "아이 곁을 지키는 어른이 먼저 숨을 고르고 회복할 수 있는 따뜻한 모임을 엽니다.",
      en: "Opening warm spaces where the adults caring for children can rest, connect and recover first.",
    },
    image: "/v7/dream/prog-garden.jpg",
    imageAlt: {
      ko: "햇살 아래 어른과 아이의 손이 함께 작은 새싹을 흙에 심고 있는 가드닝 워크숍",
      en: "Hands of a mentor and youth gently planting a green seedling together in sunlit soil",
    },
    caption: {
      ko: "세대와 이웃이 함께 배우고 돌보는 커뮤니티 워크숍",
      en: "Intergenerational community workshops of care and learning",
    },
    programs: [
      {
        name: { ko: "맘스 힐링 클럽", en: "Moms' Healing Club" },
        desc: {
          ko: "강남 지역 어머니들의 독서 토론, 정서 교류, 가족 힐링(HOPING DAY) 모임",
          en: "Mothers' reading circles, peer support and family healing gatherings",
        },
      },
      {
        name: { ko: "힐링 코치", en: "Healing Coach" },
        desc: {
          ko: "심리상담사 아카데미 운영을 통한 정서 돌봄 역량 강화",
          en: "Counsellor training academy building emotional-care capacity",
        },
      },
    ],
  },
];

export type Signature = {
  id: string;
  kicker: L;
  title: L;
  subtitle: L;
  body: L;
  image: string;
  imageAlt: L;
  points?: L<string[]>;
};

export const signatures: Signature[] = [
  {
    id: "ttan",
    kicker: { ko: "청소년 연극교육", en: "Youth Drama Class" },
    title: { ko: "'딴' 학교 연극교실", en: "The 'Ttan' School Drama Class" },
    subtitle: {
      ko: "연극과 놀이로 스스로 생각하고 말하는 힘",
      en: "Thinking independently and speaking with confidence through play",
    },
    body: {
      ko: "정해진 답을 외우는 교실을 벗어나, 연극과 놀이 속에서 스스로 질문하고 다른 사람 앞에서 자기 생각을 떳떳하게 표현하도록 돕는 대표 연극교실입니다.",
      en: "Stepping beyond rote classrooms, this drama class uses theatre and play to help children question freely and stand comfortably behind their own ideas in front of others.",
    },
    image: "/v7/dream/prog-drama.jpg",
    imageAlt: {
      ko: "대본을 들고 자유롭게 의견을 나누며 연습하는 청소년 연극교실 현장",
      en: "Youth participants sharing lines and rehearsing together in a bright studio",
    },
    points: {
      ko: ["연극 놀이 기반 사고력 · 표현력 훈련", "또래와의 협업을 통한 경청과 소통", "발표 무대로 이어지는 성취 경험"],
      en: [
        "Play-based critical thinking and expression",
        "Listening and teamwork with peers",
        "Real confidence built through live showcase stages",
      ],
    },
  },
  {
    id: "spocal",
    kicker: { ko: "창작 스포츠 뮤지컬", en: "Original Sports Musical" },
    title: { ko: "창작 뮤지컬 〈스포칼〉", en: "Original Musical 'Spocal'" },
    subtitle: {
      ko: "스포츠의 역동성과 뮤지컬의 리듬이 만나는 무대",
      en: "Where the thrill of sport meets the rhythm of musical theatre",
    },
    body: {
      ko: "스포츠가 전하는 땀과 감동을 뮤지컬 공연의 리듬으로 엮어낸 창작 무대입니다. 사랑과 봉사의 메시지를 관객과 나누며 바쁜 일상에 따뜻한 인간미를 건넵니다.",
      en: "An original format weaving the emotion of sport into the energy of musical theatre, sharing themes of love, service and human warmth with audiences.",
    },
    image: "/v7/dream/prog-musical.jpg",
    imageAlt: {
      ko: "무대 조명 아래 역동적으로 안무를 맞추는 창작 뮤지컬 공연 장면",
      en: "Performers moving together under warm golden spotlights during a live musical",
    },
    points: {
      ko: ["스포츠 서사와 라이브 음악의 결합", "사랑 · 봉사 · 공동체 휴머니즘 메시지", "지역 문화축제 및 초청 무대 연계"],
      en: [
        "Blending athletic storytelling with live musical theatre",
        "Messages of service, solidarity and warmth",
        "Staged across local festivals and community venues",
      ],
    },
  },
  {
    id: "young-adults",
    kicker: { ko: "청장년 문화 · 자립", en: "Young Adults Program" },
    title: { ko: "청장년의 꿈 찾기", en: "Dreams for Young Adults" },
    subtitle: {
      ko: "무대의 경험이 배움과 자립의 길로 이어지도록",
      en: "Connecting stage experience to learning and self-reliance",
    },
    body: {
      ko: "청장년이 스스로 적성과 진로를 발견하고 현실적인 발판을 마련할 수 있도록 찾아가는 공연, 음악 모임, 군부대 문화예술교육, 창업 상담을 함께 운영합니다.",
      en: "Helping young adults discover their strengths and build realistic next steps through touring performances, music circles, military arts education and start-up mentoring.",
    },
    image: "/v7/dream/prog-music.jpg",
    imageAlt: {
      ko: "따뜻한 창가에서 통기타와 카혼으로 합주하는 청장년 음악 모임 현장",
      en: "Hands playing acoustic guitar beside a wooden cajon in a sunlit community music session",
    },
    points: {
      ko: ["찾아가는 공연 · 뮤지컬 · 합창 · 밴드", "기술 · 디자인 기반 창업 상담 연계", "군부대 · 보호관찰소 문화예술교육 지원"],
      en: [
        "Touring performances, musicals, choirs and bands",
        "Technology and design start-up mentoring",
        "Arts education for military units and probation offices",
      ],
    },
  },
  {
    id: "bluesky",
    kicker: { ko: "교육 뮤지컬 극단", en: "Educational Theatre Company" },
    title: { ko: "극단 푸른하늘", en: "Blue Sky Theatre" },
    subtitle: {
      ko: "2015년 창단, 무대를 배움의 공간으로 여는 극단",
      en: "Founded in 2015, turning every stage into a classroom",
    },
    body: {
      ko: "2015년 창단한 교육 뮤지컬 전문 극단입니다. 이야기를 직접 보고 듣는 무대 경험을 통해 청소년과 지역 주민이 삶과 공동체의 가치를 자연스럽게 만나도록 작품을 제작합니다.",
      en: "Founded in 2015, Blue Sky Theatre creates and performs educational musicals that invite young audiences and neighbours to encounter empathy and community through live theatre.",
    },
    image: "/v7/dream/hero-stage.jpg",
    imageAlt: {
      ko: "조명이 켜진 소극장 무대와 버건디 벨벳 커튼",
      en: "A warm theatre rehearsal stage framed by a deep burgundy velvet curtain",
    },
    points: {
      ko: ["교육적 메시지를 담은 창작 뮤지컬 제작", "학교 · 문화회관 찾아가는 순회 공연", "청소년 참여형 무대 워크숍 연계"],
      en: [
        "Original educational musical productions",
        "Touring stages for schools and local art halls",
        "Interactive theatre workshops with young audiences",
      ],
    },
  },
];

export type CommunityItem = { title: L; meta: L; partner: L; body: L };

export const community: CommunityItem[] = [
  {
    title: { ko: "낮은음자리 COP", en: "'Low Clef' COP" },
    meta: { ko: "음악 · 뮤지컬", en: "Music & Musical" },
    partner: { ko: "한국문화예술교육진흥원 지원사업", en: "KACES Support Program" },
    body: {
      ko: "음악과 뮤지컬을 함께 공부하는 문화예술교육 모임으로, 군부대 장병과 보호관찰소 청소년을 위한 버스킹 밴드 수업을 진행했습니다.",
      en: "A music and musical-theatre learning community that brought busking band classes to military units and probation offices.",
    },
  },
  {
    title: { ko: "미술로 놀기 COP", en: "'Playing with Art' COP" },
    meta: { ko: "시각예술", en: "Visual Arts" },
    partner: { ko: "지역 나눔장터 · 워크숍", en: "Local Markets & Workshops" },
    body: {
      ko: "예술가들과 함께 실크스크린, 업사이클링, 연필인물화 워크숍을 열고 지역 나눔장터와 벼룩시장에서 주민들과 만났습니다.",
      en: "Artist-led silkscreen, upcycling and pencil portrait workshops brought into local sharing markets.",
    },
  },
  {
    title: { ko: "청소년 진로직업체험", en: "Youth Career Experience" },
    meta: { ko: "진로교육", en: "Career Education" },
    partner: { ko: "서울시교육청 '서울학생배움터' 지정", en: "Seoul Student Learning Site" },
    body: {
      ko: "㈜솔투미래연과 함께 중학생 대상 현장 직업체험을 운영하며 서울시교육청 진로체험분야 '서울학생배움터'로 지정되었습니다.",
      en: "Hands-on career exploration run with SOL2 MIREYUN, designated a 'Seoul Student Learning Site' by the Seoul education office.",
    },
  },
  {
    title: { ko: "꿈꾸는 가드닝", en: "Dreaming Gardening" },
    meta: { ko: "청소년마을예술단", en: "Youth Art Troupe" },
    partner: { ko: "서울문화재단 꿈다락토요문화학교", en: "Seoul Saturday Culture School" },
    body: {
      ko: "청소년들이 직접 흙을 만지고 식물을 키우며 생태 감수성과 예술 표현을 잇는 마을예술단 1기·2기를 운영했습니다.",
      en: "Two cohorts of a youth village art troupe weaving urban gardening with creative expression.",
    },
  },
  {
    title: { ko: "탄천 팝팝 디자인", en: "Tancheon Pop-Pop Design" },
    meta: { ko: "지역특성화 예술교육", en: "Local Arts Education" },
    partner: { ko: "서울문화재단 지역특성화", en: "Seoul Foundation for Arts & Culture" },
    body: {
      ko: "탄천의 자연을 주제로 드로잉, 실크스크린, 컬러링북 제작과 디자인 수업을 열어 이웃들이 예술로 소통하는 장을 만들었습니다.",
      en: "Drawing, silkscreen, colouring-book and design workshops inspired by the Tancheon stream.",
    },
  },
  {
    title: { ko: "리듬으로 만나기", en: "Meeting Through Rhythm" },
    meta: { ko: "생활 음악", en: "Community Music" },
    partner: { ko: "강남마을넷 마을아카데미", en: "Gangnam Village Academy" },
    body: {
      ko: "에그쉐이커, 카주, 젬베, 카혼 같은 손쉬운 타악기로 이웃과 호흡을 맞추며 일상의 스트레스를 풀어낸 생활 음악 모임입니다.",
      en: "Neighbours playing together on egg shakers, kazoos, djembes and cajóns to unwind and connect.",
    },
  },
];
