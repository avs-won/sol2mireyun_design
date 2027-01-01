/**
 * (사)꿈을 키우는 세상 — 법인 소개 콘텐츠
 * 출처: 기존 홈페이지 dreamtogether.kr (인사말 · 연혁 · 조직구성 · 찾아오시는길, 2026-12-14 수집)
 * - 기존 사이트는 본문이 대부분 이미지였으므로 텍스트로 다시 옮겨 적었다.
 * - 임원 · 자문위원 개인 명단은 2018년 이전 자료라 최신 여부를 알 수 없어 싣지 않았다(정식 오픈 전 확인).
 */
import { contact, telHref } from "@/content/site";
import type { DreamPage, Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

/**
 * 꿈키세 고유 연락처 — dreamtogether.kr 하단 표기(전화 · 팩스 · 이메일) 기준. 실제 값은 환경 변수(NEXT_PUBLIC_DREAM_*)에 둔다.
 * 주소는 그룹 공용 `contact.address`(같은 건물)를 쓰고, 공개 시안 빌드(NEXT_PUBLIC_MASK_CONTACT=1)에서는
 * 그룹 연락처와 같은 규칙으로 가린다. 후원 계좌번호는 원본 출처를 확인하지 못해 싣지 않았다(정식 오픈 전 확인).
 */
const real = {
  phone: process.env.NEXT_PUBLIC_DREAM_PHONE || "",
  fax: process.env.NEXT_PUBLIC_DREAM_FAX || "",
  email: process.env.NEXT_PUBLIC_DREAM_EMAIL || "",
};

export const dreamContact = contact.masked || Object.values(real).some((v) => !v)
  ? {
      phone: "070-4099-****",
      phoneHref: "#contact",
      fax: "02-508-****",
      email: "dream******@gmail.com",
      emailHref: "#contact",
      masked: true,
    }
  : {
      phone: real.phone,
      phoneHref: telHref(real.phone),
      fax: real.fax,
      email: real.email,
      emailHref: `mailto:${real.email}`,
      masked: false,
    };

export const org = {
  name: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" } as L,
  shortName: { ko: "꿈을 키우는 세상", en: "Growing Dreams" } as L,
  entity: { ko: "비영리 사단법인", en: "Non-profit incorporated association" } as L,
  since: 2011,
  /** 기존 사이트 메인 배너 문구 */
  tagline: { ko: "꿈을 현실로 만들어 주기 위한 작은 실천", en: "Small acts that turn dreams into reality" } as L,
  representative: { ko: "대표 조경화", en: "President: Kyung-Hwa Cho" } as L,
  /** 비영리 법인 고유번호 (기존 사이트 하단 공개 정보) */
  registration: { ko: "고유번호 120-82-10036", en: "Registration No. 120-82-10036" } as L,
};

export type NavItem = { page: DreamPage; hash?: string; label: string; sub?: { label: string; hash: string }[] };

/** 메뉴 — 법인소개 · 주요사업 · 알림마당 · 후원·참여 (비영리 사단법인 홈페이지의 일반적인 구성) */
export const nav: L<NavItem[]> = {
  ko: [
    {
      page: "about",
      label: "법인소개",
      sub: [
        { label: "인사말", hash: "greeting" },
        { label: "법인개요", hash: "overview" },
        { label: "연혁", hash: "history" },
        { label: "조직도", hash: "organization" },
        { label: "오시는 길", hash: "location" },
      ],
    },
    {
      page: "programs",
      label: "주요사업",
      sub: [
        { label: "대상별 사업", hash: "targets" },
        { label: "공연·연극 사업", hash: "signature" },
        { label: "문화예술교육", hash: "community" },
      ],
    },
    {
      page: "news",
      label: "알림마당",
      sub: [
        { label: "공지·소식", hash: "archive" },
        { label: "활동사진", hash: "photos" },
      ],
    },
    {
      page: "support",
      label: "후원·참여",
      sub: [
        { label: "후원 안내", hash: "donate" },
        { label: "프로그램 참여", hash: "participate" },
        { label: "기업·기관 협력", hash: "partner" },
        { label: "기부금 공시", hash: "transparency" },
      ],
    },
  ],
  en: [
    {
      page: "about",
      label: "About us",
      sub: [
        { label: "Greeting", hash: "greeting" },
        { label: "Overview", hash: "overview" },
        { label: "History", hash: "history" },
        { label: "Organisation", hash: "organization" },
        { label: "Location", hash: "location" },
      ],
    },
    {
      page: "programs",
      label: "Programmes",
      sub: [
        { label: "By group", hash: "targets" },
        { label: "Theatre and performance", hash: "signature" },
        { label: "Arts education", hash: "community" },
      ],
    },
    {
      page: "news",
      label: "News",
      sub: [
        { label: "Notices and news", hash: "archive" },
        { label: "Photos", hash: "photos" },
      ],
    },
    {
      page: "support",
      label: "Get involved",
      sub: [
        { label: "Donate", hash: "donate" },
        { label: "Take part", hash: "participate" },
        { label: "Partnerships", hash: "partner" },
        { label: "Donation reports", hash: "transparency" },
      ],
    },
  ],
};

/** 법인개요 — 기존 사이트 하단 · 연혁에서 확인되는 항목만 (연락처는 화면에서 dreamContact로) */
export const overview: { title: L; rows: { label: L; text: L }[] } = {
  title: { ko: "법인개요", en: "Overview" },
  rows: [
    {
      label: { ko: "법인명", en: "Name" },
      text: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" },
    },
    { label: { ko: "대표", en: "President" }, text: { ko: "조경화", en: "Kyung-Hwa Cho" } },
    { label: { ko: "설립", en: "Founded" }, text: { ko: "2011년 3월", en: "March 2011" } },
    { label: { ko: "고유번호", en: "Registration No." }, text: { ko: "120-82-10036", en: "120-82-10036" } },
    {
      label: { ko: "인증·지정", en: "Designations" },
      text: {
        ko: "예비 서울형 사회적기업(2011), 지정기부금단체(2014)",
        en: "Pre-social enterprise, Seoul (2011); donation-eligible organisation (2014)",
      },
    },
    {
      label: { ko: "주요사업", en: "Work" },
      text: { ko: "문화예술교육, 공연기획, 사회공헌", en: "Arts education, productions, community work" },
    },
  ],
};

/** 인사말 — 기존 사이트 "Message From CEO" 이미지 문구를 옮기고 문장만 다듬음 */
export const greeting = {
  title: { ko: "인사말", en: "Greeting" } as L,
  headline: {
    ko: "하고 싶은 일과 원하는 꿈을\n현실로 만들도록 돕겠습니다.",
    en: "We help people turn what they\nwant to do into something real.",
  } as L,
  body: {
    ko: [
      "사단법인 꿈을 키우는 세상은 취약계층 청장년과 장애인을 돕기 위해 2011년 3월에 설립한 비영리 법인입니다.",
      "찾아가는 공연 ‘무빙 씨어터’와 ‘딴’ 학교를 운영하며 참여자가 자신의 생각과 목소리를 무대에서 표현하도록 도왔고, 하고 싶은 일을 현실로 만들기 위한 작은 실천을 이어 왔습니다.",
      "앞으로도 상담과 치유, 교육과 훈련, 기획사와 연계한 일자리까지 꾸준히 지원하겠습니다. 많은 관심과 참여를 부탁드립니다.",
    ],
    en: [
      "Growing Dreams Association is a non-profit founded in March 2011 to support young adults from vulnerable communities and people with disabilities.",
      "Through the Moving Theater and the ‘Ttan’ School, we have helped participants express their thoughts on stage and taken small, practical steps towards what they want to do.",
      "We will continue to provide counselling, education, training and jobs created with entertainment partners. Thank you for your interest and support.",
    ],
  } as L<string[]>,
  signName: { ko: "조경화", en: "Kyung-Hwa Cho" } as L,
  signRole: { ko: "사단법인 꿈을 키우는 세상 대표", en: "President, Growing Dreams Association" } as L,
  /** 대표 이력 (기존 사이트 인사말 이미지 · 그룹 공용 ceo.ts와 일치하는 항목만) */
  profile: {
    ko: [
      "국제특허법률사무소 미래연 대표 변리사",
      "㈜솔투미래연 대표",
      "방송·공연·음악 분야 기획사의 저작권·지식재산권 담당 변리사",
      "엔터테인먼트 법학회 위원, 음악·디스플레이 산업 협회 자문 변리사",
    ],
    en: [
      "Managing patent attorney, Mireyun International Patent & Law Firm",
      "CEO, SOL2 MIREYUN Co., Ltd.",
      "Copyright and IP counsel to broadcasting, performance and music companies",
      "Member of an entertainment law society; advisory attorney to music and display industry associations",
    ],
  } as L<string[]>,
};

export type HistoryYear = { year: string; items: L<string[]> };

/** 연혁 — 기존 사이트 연혁 이미지(2011 ~ 2016~)를 그대로 텍스트화 */
export const history: HistoryYear[] = [
  {
    year: "2016",
    items: {
      ko: [
        "한국문화예술교육진흥원 예술문화교육지원사업 단체 선정: 군부대 ‘보사노바 버스킹 밴드’, ‘마음으로 전하는 글’, 보호관찰소 ‘보사노바 버스킹 밴드’",
        "서울문화재단 꿈다락토요문화학교 청소년마을예술단 ‘꿈꾸는 가드닝’",
        "서울문화재단 지역특성화 ‘탄천 팝팝 디자인’",
        "제12회 즐겨라 뮤지컬 페스티벌 공동 주관 (한국대학뮤지컬교수협의회)",
        "청소년 진로직업체험 총 5회 운영",
        "가족 힐링 프로그램 ‘HOPING DAY’ 운영",
        "음악·뮤지컬 문화예술 프로그램 ‘낮은음자리’ 운영",
      ],
      en: [
        "Selected by the Korea Arts & Culture Education Service: ‘Bossa Nova Busking Band’ and ‘Words from the Heart’ for military units, and a busking band for a probation office",
        "‘Dreaming Gardening’ youth village art troupe (Seoul Foundation for Arts and Culture, Saturday Culture School)",
        "‘Tancheon Pop-Pop Design’ local arts programme (Seoul Foundation for Arts and Culture)",
        "Co-organised the 12th ‘Enjoy Musical’ Festival with the Korean university musical professors’ council",
        "Five youth career & job experience programmes",
        "‘HOPING DAY’ family healing programme",
        "‘Low Clef’ music and musical programme",
      ],
    },
  },
  {
    year: "2015",
    items: {
      ko: ["교육 뮤지컬 극단 ‘푸른하늘’ 창단", "한국문화예술교육진흥원 군부대 문화예술교육지원사업 단체 선정"],
      en: [
        "Founded ‘Blue Sky’, an educational musical theatre company",
        "Selected for the military arts-education programme of the Korea Arts & Culture Education Service",
      ],
    },
  },
  {
    year: "2014",
    items: {
      ko: [
        "법인명 변경: (사)꿈을 키우는 세상",
        "지정기부금단체 지정",
        "BY PLAYING THÉÂTRE 창단",
        "연필인물화 그리기 강좌 개설",
        "문화예술교육 모임 운영: 음악·뮤지컬 ‘낮은음자리’, 시각예술 ‘미술로 놀기’",
        "강남구 탄천축제한마당 참여",
      ],
      en: [
        "Renamed Growing Dreams Association",
        "Designated as a donation-eligible organisation",
        "Founded BY PLAYING THÉÂTRE",
        "Opened pencil portrait drawing classes",
        "Arts-education groups: ‘Low Clef’ (music and musical) and ‘Playing with Art’ (visual arts)",
        "Took part in the Gangnam Tancheon Festival",
      ],
    },
  },
  {
    year: "2013",
    items: {
      ko: [
        "강남구 엄마들 모임 ‘K-MOM’S HEALING PROJECT’ 결성",
        "‘케이맘스톡’ 카페 개설",
        "전국 사랑의 삼계탕 나눔잔치 및 힐링콘서트 행사 후원",
        "청소년 체험형 역사캠프 ‘나주역사캠핑탐험대’ 계약 체결 및 기획안 저작권 등록",
        "어머니 독서토론 모임 개최",
      ],
      en: [
        "Formed ‘K-MOM’S HEALING PROJECT’, a mothers’ circle in Gangnam",
        "Opened the ‘K-Mom’s Talk’ café",
        "Sponsored a nationwide samgyetang sharing feast and healing concert",
        "Signed and copyrighted ‘Naju History Camping Expedition’, a hands-on youth history camp",
        "Hosted a mothers’ book discussion group",
      ],
    },
  },
  {
    year: "2012",
    items: {
      ko: [
        "‘비틀깨비’ 공연 (숲)",
        "‘딴’ 학교 운영 (1~12월)",
        "나주시청과 나주영상테마파크 활성화 및 역사캠프 사업 활성화를 위한 MOU 체결",
        "‘HOW TO COOK’ 기획, 청소년 심리치료연극 및 상담 온유 기획",
      ],
      en: [
        "‘Beetle Goblin’ performances (Sup)",
        "Ran the ‘Ttan’ School all year",
        "MOU with Naju City to revitalise the Naju Film Theme Park and history camps",
        "Planned ‘HOW TO COOK’ and a youth drama-therapy and counselling programme",
      ],
    },
  },
  {
    year: "2011",
    items: {
      ko: [
        "(사)쏘스미래연 설립 (3월)",
        "한국장애경제인협회 업무협약",
        "(사)한식문화교류협회 업무협약, ‘비틀깨비’, ‘빨간모자야 노래를 부르렴’ 공연 (숲)",
        "예비 서울형 사회적기업 인증 (10월)",
      ],
      en: [
        "Founded as SOS Mireyun (March)",
        "Partnership with the Korea Disabled Entrepreneurs Association",
        "Partnership with the Korean Food Culture Exchange Association; ‘Beetle Goblin’ and ‘Sing, Little Red Riding Hood’ performances",
        "Certified as a pre-social enterprise by the Seoul Metropolitan Government (October)",
      ],
    },
  },
];

export type OrgUnit = { title: L; groups: { title: L; items: L<string[]> }[] };

/** 조직 — 기존 조직도(기획/경영 · 예술마을 · 공연/문화예술교육)를 HTML로 다시 그림 */
export const organization: { root: L; units: OrgUnit[]; board: L; advisors: L } = {
  root: { ko: "꿈을 키우는 세상", en: "Growing Dreams" },
  units: [
    {
      title: { ko: "기획·경영", en: "Planning & Management" },
      groups: [
        {
          title: { ko: "사회공헌팀", en: "Social Contribution" },
          items: { ko: ["무빙 씨어터 운영", "지역사회 네트워크"], en: ["Moving Theater", "Community network"] },
        },
        {
          title: { ko: "후원·행정", en: "Support & Admin" },
          items: { ko: ["지역사회 기여", "홍보"], en: ["Community contribution", "Communications"] },
        },
      ],
    },
    {
      title: { ko: "예술마을", en: "Arts Village" },
      groups: [
        {
          title: { ko: "복합문화공간 운영", en: "Cultural space" },
          items: {
            ko: ["온라인: 단원 모집, 네트워크", "오프라인: 연예인 자문단, 오디션 정보 공유, 커뮤니티 공간"],
            en: [
              "Online: member recruitment and network",
              "Offline: artist advisory group, audition info, community space",
            ],
          },
        },
      ],
    },
    {
      title: { ko: "공연·문화예술교육", en: "Performance & Arts Education" },
      groups: [
        {
          title: { ko: "극단 푸른하늘", en: "Blue Sky Theatre" },
          items: { ko: ["교육 뮤지컬 제작 및 공연"], en: ["Educational musicals"] },
        },
        {
          title: { ko: "문화예술교육", en: "Arts education" },
          items: {
            ko: ["시각예술: 미술로 놀기", "음악: 낮은음자리", "군부대·지역사회 문화예술교육 지원"],
            en: [
              "Visual arts: Playing with Art",
              "Music: Low Clef",
              "Arts education for military units & local communities",
            ],
          },
        },
      ],
    },
  ],
  board: { ko: "사단법인 임원진", en: "Board of directors" },
  advisors: { ko: "자문위원: 대학 교수, 문화예술 현장 전문가", en: "Advisors: professors and arts professionals" },
};

/** 오시는 길 — 주소 · 전화는 그룹 공용 contact(마스킹 규칙 적용)를 쓴다. 꿈키세도 함께 이전했는지는 클라이언트 확인 필요(2026-12-28) */
export const locationCopy = {
  title: { ko: "오시는 길", en: "Location" } as L,
  labels: {
    address: { ko: "주소", en: "Address" } as L,
    phone: { ko: "전화", en: "Phone" } as L,
    fax: { ko: "팩스", en: "Fax" } as L,
    map: { ko: "네이버 지도에서 보기", en: "Open map" } as L,
  },
};
