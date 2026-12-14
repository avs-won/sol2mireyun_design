/**
 * (사)꿈을 키우는 세상 — 홈 · 하위 페이지 카피
 * - AI 특유의 과장/긴 대시(—) 남발/반복 공식 카피를 걷어내고, 실제 문화예술 공익 사단법인의 담백하고 따뜻한 어조로 작성
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export type HeroChapter = {
  id: string;
  label: L;
  tag: L;
  image: string;
  imageAlt: L;
  caption: L;
  hrefAnchor: string;
};

export const hero = {
  kicker: {
    ko: "사단법인 꿈을 키우는 세상 · 2011년 설립",
    en: "Growing Dreams Association · Est. 2011",
  } as L,
  title: {
    ko: "꿈을 현실로 만들어 주기 위한\n작은 실천",
    en: "Small acts that turn\ndreams into reality",
  } as L,
  lead: {
    ko: "연극과 뮤지컬, 음악과 배움의 자리에서 청소년과 청장년, 취약계층과 학부모가 자기만의 목소리를 찾도록 함께 걷습니다.",
    en: "Through theatre, musicals, music and community arts, we walk beside youth, young adults, underserved neighbours and parents as they find their own voice.",
  } as L,
  ctaPrimary: { ko: "사업 안내 보기", en: "Explore programs" } as L,
  ctaSecondary: { ko: "후원 · 함께하기", en: "Support & join" } as L,
  stageIndexLabel: { ko: "우리가 여는 네 개의 현장", en: "Four fields we open" } as L,
};

/** 히어로 우하단 인터랙티브 현장 챕터 — 클릭 시 히어로 배경과 캡션이 부드럽게 전환된다 */
export const heroChapters: HeroChapter[] = [
  {
    id: "stage",
    label: { ko: "열린 무대", en: "Open Stage" },
    tag: { ko: "무빙 씨어터 · 극단 푸른하늘", en: "Moving Theater · Blue Sky" },
    image: "/v7/dream/hero-stage.jpg",
    imageAlt: {
      ko: "딥 버건디 커튼과 따뜻한 조명이 비추는 소극장 연습 무대",
      en: "An intimate rehearsal stage lit by warm spotlights beside a deep burgundy velvet curtain",
    },
    caption: {
      ko: "누구나 자기 이야기를 꺼낼 수 있는 작은 무대에서 꿈은 시작됩니다.",
      en: "Every dream begins on a small stage where one's story is welcomed.",
    },
    hrefAnchor: "signature",
  },
  {
    id: "drama",
    label: { ko: "연극교실", en: "Drama Class" },
    tag: { ko: "'딴' 학교 · 무늬만 학교", en: "'Ttan' School" },
    image: "/v7/dream/prog-drama.jpg",
    imageAlt: {
      ko: "햇살이 드는 연습실에서 대본을 들고 연습하는 청소년들",
      en: "Young people seated in a sunlit studio rehearsing with printed scripts",
    },
    caption: {
      ko: "연극과 놀이로 스스로 질문하고, 남 앞에서 떳떳하게 말하는 힘을 키웁니다.",
      en: "Through theatre and play, youth learn to ask questions and speak with confidence.",
    },
    hrefAnchor: "targets",
  },
  {
    id: "musical",
    label: { ko: "창작 뮤지컬", en: "Original Musical" },
    tag: { ko: "스포칼 · 찾아가는 공연", en: "Spocal · Touring Shows" },
    image: "/v7/dream/prog-musical.jpg",
    imageAlt: {
      ko: "무대 조명 아래 공연하는 창작 뮤지컬 앙상블",
      en: "Live musical ensemble performing under warm amber and burgundy stage lights",
    },
    caption: {
      ko: "스포츠의 감동과 라이브 음악의 리듬으로 관객에게 따뜻한 울림을 전합니다.",
      en: "Weaving the energy of sport and live music to share warmth with every audience.",
    },
    hrefAnchor: "signature",
  },
  {
    id: "garden",
    label: { ko: "배움과 나눔", en: "Learning & Care" },
    tag: { ko: "꿈꾸는 가드닝 · 지역 예술교육", en: "Gardening · Community Arts" },
    image: "/v7/dream/prog-garden.jpg",
    imageAlt: {
      ko: "어른과 아이의 손이 함께 작은 새싹을 흙에 심는 모습",
      en: "Hands of a mentor and youth planting a green seedling in a sunlit community garden",
    },
    caption: {
      ko: "한 그루의 새싹을 함께 심듯, 이웃과 세대가 어우러지는 배움의 자리를 만듭니다.",
      en: "Like planting a young sprout together, we tend spaces where neighbours grow side by side.",
    },
    hrefAnchor: "join",
  },
];

export const manifesto = {
  kicker: { ko: "법인 소개", en: "Who we are" } as L,
  title: {
    ko: "상담과 치유에서 시작해\n배움과 무대, 그리고 일자리까지",
    en: "From counselling and healing\nto learning, stage and livelihood",
  } as L,
  body: {
    ko: "2011년 3월 사단법인 쏘스미래연으로 첫발을 내디딘 뒤, 2014년 지금의 이름 '꿈을 키우는 세상'으로 지정기부금단체 인가를 받았습니다. 연극과 음악, 시각예술과 진로체험을 통해 한 사람의 꿈이 중간에 멈추지 않고 현실로 이어지도록 곁을 지킵니다.",
    en: "Founded in March 2011 as SOS Mireyun and renamed Growing Dreams Association in 2014 as a donation-eligible non-profit, we stay beside each person through theatre, music, visual arts and career education so that their dream does not stop halfway.",
  } as L,
  more: { ko: "인사말과 법인 소개 보기", en: "Read our story & greeting" } as L,
  facts: {
    ko: [
      { label: "설립", value: "2011년 3월 비영리 사단법인 발족" },
      { label: "공익 지정", value: "2014년 지정기부금단체 · 매년 활용실적 공개" },
      { label: "교육 인증", value: "서울시교육청 진로체험 '서울학생배움터' 지정" },
    ],
    en: [
      { label: "Founded", value: "March 2011, non-profit incorporated association" },
      { label: "Transparency", value: "Donation-eligible since 2014 · annual public reports" },
      { label: "Education", value: "Designated 'Seoul Student Learning Site' for career days" },
    ],
  } as L<{ label: string; value: string }[]>,
  photoCaption: {
    ko: "함께 심고 함께 키우는 작은 실천, dream Together",
    en: "Small acts planted and nurtured together — dream Together",
  } as L,
};

export const sectionHeads = {
  targets: {
    kicker: { ko: "대상별 사업", en: "Who we serve" } as L,
    title: {
      ko: "각자의 자리에서 시작하는 네 가지 동행",
      en: "Four paths shaped for each person we meet",
    } as L,
    lead: {
      ko: "청소년, 취약계층, 기업과 기관, 그리고 학부모까지. 대상에 맞춘 문화예술과 돌봄 프로그램을 운영합니다.",
      en: "For youth, underserved neighbours, companies and parents: cultural arts and care programs tailored to each group.",
    } as L,
    more: { ko: "대상별 사업 전체 보기", en: "See all target programs" } as L,
  },
  signature: {
    kicker: { ko: "대표 프로그램", en: "Signature Stage & Arts" } as L,
    title: {
      ko: "무대 위에서 꿈은\n자기만의 목소리가 됩니다",
      en: "On stage, a dream\nfinds its own voice",
    } as L,
    lead: {
      ko: "연극교실과 창작 뮤지컬, 찾아가는 공연과 청장년 문화 프로그램으로 현장의 이야기를 무대에 올립니다.",
      en: "Drama classes, original musicals, touring stages and young-adult music programs bringing real voices to light.",
    } as L,
    more: { ko: "대표 사업 자세히 보기", en: "View all signature programs" } as L,
  },
  journey: {
    kicker: { ko: "걸어온 길", en: "Our Journey" } as L,
    title: {
      ko: "2011년부터 차곡차곡 쌓아 온 현장의 기록",
      en: "Field records built step by step since 2011",
    } as L,
    more: { ko: "전체 연혁 · 조직 보기", en: "Full history & organization" } as L,
    communityMore: { ko: "지역 문화예술교육 보기", en: "Community arts programs" } as L,
  },
  news: {
    kicker: { ko: "소식과 투명한 나눔", en: "News & Transparency" } as L,
    title: {
      ko: "기록과 공개로 쌓아 가는 신뢰",
      en: "Trust built through open records",
    } as L,
    tabNotice: { ko: "기부금 공시 · 공지", en: "Donation Reports & Notices" } as L,
    tabActivity: { ko: "주요 활동 · 보도", en: "Activities & Press" } as L,
  },
  join: {
    kicker: { ko: "함께하기", en: "Get Involved" } as L,
    title: {
      ko: "후원과 참여, 협력으로\n작은 실천에 함께해 주세요",
      en: "Join our small acts through\ngiving, participation or partnership",
    } as L,
    lead: {
      ko: "개인의 정기·일시 후원부터 학교와 기관의 프로그램 신청, 기업 사회공헌 협력까지 열려 있습니다.",
      en: "Open to individual donors, schools, local institutions and corporate social-responsibility partners.",
    } as L,
  },
};

export type JoinWay = { id: "give" | "join" | "partner"; tag: L; title: L; body: L; action: L };

export const joinWays: JoinWay[] = [
  {
    id: "give",
    tag: { ko: "지정기부금단체", en: "Donation-eligible" },
    title: { ko: "후원하기", en: "Give" },
    body: {
      ko: "2014년 지정기부금단체 지정 이후 한 해도 빠짐없이 연간 모금액과 활용실적을 투명하게 공개하고 있습니다.",
      en: "Designated donation-eligible in 2014, we publish annual donation income and expenditure statements every single year.",
    },
    action: { ko: "기부금 공개 내역 보기", en: "View annual reports" },
  },
  {
    id: "join",
    tag: { ko: "개인 · 학교 · 기관", en: "Individuals · Schools" },
    title: { ko: "프로그램 참여", en: "Take Part" },
    body: {
      ko: "연극교실, 청소년 진로직업체험, 문화예술교육 워크숍, 학부모 힐링 모임에 개인 또는 단체로 참여하실 수 있습니다.",
      en: "Take part in drama classes, youth career days, community arts workshops or parent healing circles as an individual or group.",
    },
    action: { ko: "사업 안내 살펴보기", en: "Browse programs" },
  },
  {
    id: "partner",
    tag: { ko: "기업 · 지자체", en: "Companies · Civic" },
    title: { ko: "사회공헌 협력", en: "Partner With Us" },
    body: {
      ko: "기업의 사회공헌 프로그램 컨설팅부터 찾아가는 공연 및 지역 문화행사 공동 기획까지 현장에 닿는 협력을 설계합니다.",
      en: "From CSR program consulting to touring stages and local cultural events, we co-design partnerships that reach the field.",
    },
    action: { ko: "협력 문의하기", en: "Contact our team" },
  },
];

export const channels = {
  title: { ko: "공식 소통 채널", en: "Official Channels" } as L,
  items: [
    {
      id: "instagram",
      label: "Instagram",
      status: { ko: "연계 예정", en: "Coming soon" } as L,
    },
    {
      id: "kakao",
      label: { ko: "카카오톡 채널", en: "KakaoTalk Channel" } as L,
      status: { ko: "연계 예정", en: "Coming soon" } as L,
    },
  ],
};

export const transparencyCard = {
  kicker: { ko: "기부금 투명 공시", en: "Financial Transparency" } as L,
  title: {
    ko: "2014년부터 2025년까지\n12년 연속 기부금 활용실적 공개",
    en: "Annual donation & expenditure\nreports published every year (2014–2025)",
  } as L,
  accountLabel: { ko: "기부금 후원 계좌", en: "Donation Account" } as L,
  note: {
    ko: "지정기부금단체로서 법정 기부금 영수증 발행이 가능합니다.",
    en: "Official tax-deductible donation receipts are issued as a designated non-profit.",
  } as L,
  cta: { ko: "연도별 기부금 공개 보기", en: "See all yearly reports" } as L,
};

export const pageHeads = {
  about: {
    kicker: { ko: "법인 소개", en: "About Us" } as L,
    title: {
      ko: "한 사람의 꿈 곁을\n오래 지키는 문화예술 사단법인",
      en: "A cultural arts non-profit\nstanding beside each dream",
    } as L,
    lead: {
      ko: "2011년 사단법인 쏘스미래연으로 출발해 2014년 지금의 이름에 이르기까지, 꿈을 키우는 세상의 철학과 걸어온 길을 소개합니다.",
      en: "Founded in 2011 as SOS Mireyun and renamed in 2014, discover the mission, history and people behind Growing Dreams Association.",
    } as L,
  },
  programs: {
    kicker: { ko: "사업 안내", en: "Programs" } as L,
    title: {
      ko: "연극, 뮤지컬, 음악과 나눔으로\n꿈을 키우는 현장",
      en: "Where dreams grow through\ntheatre, musicals, music and care",
    } as L,
    lead: {
      ko: "네 개의 대상별 맞춤 프로그램부터 대표 무대 사업, 그리고 지역사회와 함께해 온 문화예술교육 활동을 한눈에 살펴보세요.",
      en: "Explore our programs by audience, our signature stage works, and the community arts projects carried out across Seoul and beyond.",
    } as L,
  },
  news: {
    kicker: { ko: "활동 · 소식", en: "News & Activities" } as L,
    title: {
      ko: "꾸준한 활동 기록과\n투명한 기부금 공개",
      en: "Consistent field records and\nopen donation reporting",
    } as L,
    lead: {
      ko: "공지사항과 언론 보도, 현장 활동 소식, 그리고 2014년부터 이어 온 연간 기부금 모금·활용실적 공시를 모아 두었습니다.",
      en: "Notices, press coverage, field activities and our uninterrupted yearly donation reports since 2014.",
    } as L,
  },
};

export const programsUi = {
  signatureNote: {
    ko: "일부 대표 프로그램 현장 컷은 분위기 전달을 위한 연출 이미지이며, 정식 오픈 전 최신 활동 사진으로 교체됩니다.",
    en: "Selected illustrative photographs will be replaced with recent field photography before official launch.",
  } as L,
  communityKicker: { ko: "현장 문화예술교육", en: "Community Arts" } as L,
  communityTitle: {
    ko: "학교와 마을, 군부대로 직접 찾아간 기록",
    en: "Going directly into schools, neighbourhoods and military units",
  } as L,
  communityLead: {
    ko: "강남과 탄천, 중학교 진로체험 현장, 군부대와 보호관찰소까지 배움이 필요한 곳에 예술가들과 함께했습니다.",
    en: "From Gangnam and the Tancheon stream to middle-school career days and military units, we bring artists to where learning happens.",
  } as L,
  ctaBannerTitle: {
    ko: "우리 학교, 기관, 기업에서도 함께할 수 있을까요?",
    en: "Would your school, institution or company like to collaborate?",
  } as L,
  ctaBannerLead: {
    ko: "대상과 일정에 맞춘 연극교실, 진로체험, 문화 나눔 공연 기획을 상담해 드립니다.",
    en: "We tailor drama workshops, career days and touring performances to your participants and schedule.",
  } as L,
  targetsCta: {
    ko: "프로그램 · 협력 문의하기",
    en: "Inquire about programs",
  } as L,
};

export const newsUi = {
  filterLabel: { ko: "분류 필터", en: "Filter by category" } as L,
  empty: { ko: "해당 분류의 소식이 없습니다.", en: "No entries in this category yet." } as L,
  transparencyKicker: { ko: "재무 투명성 공시", en: "Annual Disclosure" } as L,
  transparencyTitle: {
    ko: "연간 기부금 모금액 및 활용실적 명세서",
    en: "Annual Donation Income & Expenditure Reports",
  } as L,
  transparencyLead: {
    ko: "지정기부금단체로 지정된 2014년부터 2025년까지 한 해도 빠짐없이 공시해 왔습니다. 정식 오픈 시 연도별 명세서 PDF 원문이 바로 연결됩니다.",
    en: "Published every single year from 2014 through 2025. Original yearly PDF statements will be linked directly at launch.",
  } as L,
  published: { ko: "공시 완료", en: "Published" } as L,
  latestTag: { ko: "최신 공시", en: "Latest" } as L,
  pdfPlanned: { ko: "원문 PDF 연결 예정", en: "PDF link at launch" } as L,
  updateNote: {
    ko: "소식 데이터는 단일 파일(content/news.ts)에서 관리되며, 정식 오픈 시 관리자 화면(CMS)과 바로 연동할 수 있습니다.",
    en: "Entries are managed from a single data module and can be connected directly to a CMS at launch.",
  } as L,
};
