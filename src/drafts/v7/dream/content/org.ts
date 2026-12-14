/**
 * (사)꿈을 키우는 세상 — 법인 소개 및 고유 연락처 · 후원 계좌 콘텐츠
 * 출처: 기존 홈페이지 dreamtogether.kr (인사말 · 연혁 · 조직구성 · 찾아오시는길 · 기부금 계좌, 2026-12-14 수집)
 */
import type { DreamPage, Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

const isMasked = process.env.NEXT_PUBLIC_MASK_CONTACT === "1";

/**
 * 꿈키세 고유 연락처 및 기부금 계좌 (dreamtogether.kr 기준)
 * - 공개 시안 빌드(NEXT_PUBLIC_MASK_CONTACT=1)에서는 개인정보·계좌번호를 자동 마스킹한다.
 */
export const dreamContact = isMasked
  ? {
      phone: "070-4099-****",
      phoneHref: "#join-contact",
      fax: "02-508-****",
      email: "dr**********@gmail.com",
      emailHref: "#join-contact",
      bank: { ko: "IBK기업은행", en: "IBK (Industrial Bank of Korea)" } as L,
      account: "337-******-**-***",
      holder: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" } as L,
      masked: true,
    }
  : {
      phone: "070-4099-8406",
      phoneHref: "tel:07040998406",
      fax: "02-508-9095",
      email: "dreamtogether0510@gmail.com",
      emailHref: "mailto:dreamtogether0510@gmail.com",
      bank: { ko: "IBK기업은행", en: "IBK (Industrial Bank of Korea)" } as L,
      account: "337-073679-04-018",
      holder: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" } as L,
      masked: false,
    };

export const org = {
  name: {
    ko: "사단법인 꿈을 키우는 세상",
    en: "Growing Dreams Association",
  } as L,
  shortName: { ko: "꿈을 키우는 세상", en: "Growing Dreams" } as L,
  brandSub: "dream Together",
  entity: {
    ko: "비영리 사단법인 · 지정기부금단체",
    en: "Non-profit Cultural Arts Association",
  } as L,
  since: 2011,
  tagline: {
    ko: "꿈을 현실로 만들어 주기 위한 작은 실천",
    en: "Small acts that turn dreams into reality",
  } as L,
  representative: { ko: "대표 조경화", en: "President: Kyung-Hwa Cho" } as L,
  registration: {
    ko: "고유번호 120-82-10036",
    en: "Registration No. 120-82-10036",
  } as L,
};

export type NavItem = {
  page: DreamPage;
  hash?: string;
  label: string;
  sub?: { label: string; hash: string }[];
};

export const nav: L<NavItem[]> = {
  ko: [
    {
      page: "about",
      label: "법인 소개",
      sub: [
        { label: "인사말", hash: "greeting" },
        { label: "걸어온 길", hash: "history" },
        { label: "조직 구성", hash: "organization" },
        { label: "오시는 길", hash: "location" },
      ],
    },
    {
      page: "programs",
      label: "사업 안내",
      sub: [
        { label: "대상별 프로그램", hash: "targets" },
        { label: "대표 무대 · 교육", hash: "signature" },
        { label: "지역 문화예술교육", hash: "community" },
      ],
    },
    {
      page: "news",
      label: "활동 · 소식",
      sub: [
        { label: "공지 · 보도 · 활동", hash: "archive" },
        { label: "기부금 투명 공개", hash: "transparency" },
      ],
    },
    { page: "home", hash: "join", label: "함께하기" },
  ],
  en: [
    {
      page: "about",
      label: "About",
      sub: [
        { label: "Greeting", hash: "greeting" },
        { label: "History", hash: "history" },
        { label: "Organization", hash: "organization" },
        { label: "Location", hash: "location" },
      ],
    },
    {
      page: "programs",
      label: "Programs",
      sub: [
        { label: "Who we serve", hash: "targets" },
        { label: "Signature stage & arts", hash: "signature" },
        { label: "Community arts", hash: "community" },
      ],
    },
    {
      page: "news",
      label: "News",
      sub: [
        { label: "Archive", hash: "archive" },
        { label: "Donation transparency", hash: "transparency" },
      ],
    },
    { page: "home", hash: "join", label: "Get involved" },
  ],
};

/** 인사말 — dreamtogether.kr "Message From CEO" 원문 취지를 자연스러운 문장으로 정리 */
export const greeting = {
  kicker: { ko: "대표 인사말", en: "Message from the President" } as L,
  title: {
    ko: "하고 싶은 일, 원하는 꿈을\n현실로 만들어 가는 문화의 길",
    en: "Building a cultural path\nwhere held dreams become real",
  } as L,
  quote: {
    ko: "한 사람의 생각과 목소리가 무대 위에서 존중받을 때, 막연하던 꿈은 비로소 삶의 방향이 됩니다.",
    en: "When one person's thoughts and voice are respected on stage, a distant dream becomes a direction for life.",
  } as L,
  body: {
    ko: [
      "사단법인 꿈을 키우는 세상은 2011년 3월, 취약계층 청장년과 장애인의 곁에서 시작한 비영리 문화예술 사단법인입니다.",
      "현장에서 그들의 생각과 행동, 목소리를 무빙 씨어터(Moving Theater)와 '딴' 학교 연극교실로 담아내며, 하고 싶은 일과 원하는 꿈을 현실로 만들기 위한 작은 실천을 이어 왔습니다.",
      "상담과 치유에서 시작해 교육과 훈련, 그리고 기획사 연계를 통한 일자리로 이어지는 문화의 길을 함께 만드는 것. 그것이 저희가 걸어온 이유이며 앞으로도 지켜 갈 약속입니다.",
    ],
    en: [
      "Growing Dreams Association is a non-profit cultural arts association founded in March 2011 to stand beside young adults and people with disabilities from underserved communities.",
      "Through Moving Theater and the 'Ttan' School drama classes, we have brought their thoughts, movement and voices onto the stage, continuing small practical steps so that what they long to do can become reality.",
      "Building an unbroken cultural path from counselling and healing to education, training and real employment with entertainment partners: that is why we began and the promise we continue to keep.",
    ],
  } as L<string[]>,
  signName: { ko: "조경화", en: "Kyung-Hwa Cho" } as L,
  signRole: {
    ko: "사단법인 꿈을 키우는 세상 대표",
    en: "President, Growing Dreams Association",
  } as L,
  profileTitle: { ko: "대표 약력", en: "Biography" } as L,
  profile: {
    ko: [
      "국제특허법률사무소 미래연 대표 변리사",
      "㈜솔투미래연 대표",
      "방송 · 공연 · 음악 분야 기획사 저작권 및 지식재산권 담당 변리사",
      "엔터테인먼트 법학회 위원, 음악 · 디스플레이 산업 협회 자문 변리사",
    ],
    en: [
      "Managing patent attorney, Mireyun International Patent & Law Firm",
      "CEO, SOL2 MIREYUN Co., Ltd.",
      "Copyright and IP counsel to broadcasting, performance and music companies",
      "Committee member, Entertainment Law Society; advisory attorney to music and display industry associations",
    ],
  } as L<string[]>,
};

export type HistoryYear = { year: string; headline: L; items: L<string[]> };

/** 연혁 — dreamtogether.kr 연혁(2011~2016~) 원문 기반 */
export const history: HistoryYear[] = [
  {
    year: "2016~",
    headline: {
      ko: "군부대 · 지역사회 문화예술교육과 진로체험 확장",
      en: "Expanding community arts education and youth career programs",
    },
    items: {
      ko: [
        "한국문화예술교육진흥원 예술문화교육지원사업 단체 선정 (군부대 '보사노바 버스킹 밴드' · '마음으로 전하는 글', 보호관찰소 '보사노바 버스킹 밴드')",
        "서울문화재단 꿈다락토요문화학교 청소년마을예술단 '꿈꾸는 가드닝' 운영",
        "서울문화재단 지역특성화 '탄천 팝팝 디자인' 진행",
        "제12회 즐겨라 뮤지컬 페스티벌 공동 주관 (한국대학뮤지컬교수협의회)",
        "서울시교육청 '서울학생배움터' 지정 및 청소년 진로직업체험 5개 중학교 운영",
        "가족 힐링 프로그램 'HOPING DAY' 및 음악 · 뮤지컬 COP '낮은음자리' 운영",
      ],
      en: [
        "Selected by the Korea Arts & Culture Education Service for military units ('Bossa Nova Busking Band', 'Words from the Heart') and probation office programs",
        "Operated 'Dreaming Gardening' youth village art troupe (Seoul Foundation for Arts and Culture)",
        "Delivered 'Tancheon Pop-Pop Design' local community arts program",
        "Co-organised the 12th 'Enjoy Musical' Festival with the Korean university musical professors' council",
        "Designated a Seoul Student Learning Site and hosted youth career experience programs across five middle schools",
        "Operated 'HOPING DAY' family healing program and 'Low Clef' music & musical COP",
      ],
    },
  },
  {
    year: "2015",
    headline: {
      ko: "교육 뮤지컬 극단 창단 및 군부대 지원사업 선정",
      en: "Founding of Blue Sky Theatre and military arts education",
    },
    items: {
      ko: [
        "교육 뮤지컬 극단 '푸른하늘' 창단",
        "한국문화예술교육진흥원 군부대 문화예술교육지원사업 단체 선정",
        "강남마을넷 마을아카데미 '리듬으로 만나기' 및 '탄천 야생화 그리기' 전시 진행",
      ],
      en: [
        "Founded 'Blue Sky', an educational musical theatre company",
        "Selected for the military arts-education support program by the Korea Arts & Culture Education Service",
        "Hosted 'Meeting Through Rhythm' village academy and 'Tancheon Wildflower Drawing' exhibition",
      ],
    },
  },
  {
    year: "2014",
    headline: {
      ko: "(사)꿈을 키우는 세상 개명 및 지정기부금단체 지정",
      en: "Renamed Growing Dreams Association and designated donation-eligible",
    },
    items: {
      ko: [
        "법인명 변경: 사단법인 꿈을 키우는 세상",
        "기획재정부 지정기부금단체 지정 (이후 매년 모금액 · 활용실적 투명 공개)",
        "BY PLAYING THÉÂTRE 창단 및 연필인물화 · 미술사 강좌 개설",
        "문화예술교육 COP 운영: 음악 · 뮤지컬 '낮은음자리', 시각예술 '미술로 놀기'",
        "강남구 탄천축제한마당 참여",
      ],
      en: [
        "Renamed Growing Dreams Association",
        "Designated as a donation-eligible non-profit organisation (annual public reporting every year since)",
        "Founded BY PLAYING THÉÂTRE and launched open pencil portrait and art history classes",
        "Operated arts-education COPs: 'Low Clef' (music & musical) and 'Playing with Art' (visual arts)",
        "Participated in the Gangnam Tancheon Festival",
      ],
    },
  },
  {
    year: "2013",
    headline: {
      ko: "학부모 힐링 모임과 청소년 역사캠프 기획",
      en: "Mothers' healing circles and youth hands-on history camps",
    },
    items: {
      ko: [
        "강남구 엄마들 모임 'K-MOM'S HEALING PROJECT' 결성 및 '케이맘스톡' 카페 개설",
        "전국 사랑의 삼계탕 나눔잔치 및 힐링콘서트 행사 후원",
        "청소년 체험형 역사캠프 '나주역사캠핑탐험대' 계약 체결 및 기획안 저작권 등록",
        "어머니 독서토론 모임 개최",
      ],
      en: [
        "Formed 'K-MOM'S HEALING PROJECT' in Gangnam and opened the 'K-Mom's Talk' community",
        "Sponsored the nationwide Samgyetang Sharing Feast and Healing Concert",
        "Signed and registered copyright for 'Naju History Camping Expedition', a hands-on youth history camp",
        "Hosted mothers' reading and discussion circles",
      ],
    },
  },
  {
    year: "2012",
    headline: {
      ko: "'딴' 학교 연극교실 상시 운영 및 지자체 협력",
      en: "Year-round 'Ttan' School drama classes and municipal MOU",
    },
    items: {
      ko: [
        "공연 '비틀깨비' (숲) 무대 진행",
        "'딴' 학교 연극교실 연중 운영 (1~12월)",
        "나주시청과 나주영상테마파크 및 역사캠프 활성화를 위한 MOU 체결",
        "'HOW TO COOK' 및 청소년 심리치료연극 · 상담 '온유' 기획",
      ],
      en: [
        "Staged 'Beetle Goblin' performances (Sup)",
        "Operated the 'Ttan' School drama classes throughout the year",
        "Signed MOU with Naju City to revitalise Naju Film Theme Park and youth history camps",
        "Planned 'HOW TO COOK' and 'Onyu', a youth drama-therapy and counselling program",
      ],
    },
  },
  {
    year: "2011",
    headline: {
      ko: "법인 설립과 예비 사회적기업 인증",
      en: "Foundation and Seoul pre-social enterprise certification",
    },
    items: {
      ko: [
        "사단법인 쏘스미래연 설립 (3월)",
        "한국장애경제인협회 업무협약 체결",
        "(사)한식문화교류협회 업무협약 및 '비틀깨비' · '빨간모자야 노래를 부르렴' 공연",
        "서울특별시 예비 사회적기업 인증 (10월)",
      ],
      en: [
        "Founded as SOS Mireyun Incorporated Association (March)",
        "Signed partnership with the Korea Disabled Entrepreneurs Association",
        "Partnered with the Korean Food Culture Exchange Association and staged youth performances",
        "Certified as a Seoul Metropolitan Government pre-social enterprise (October)",
      ],
    },
  },
];

export type OrgUnit = { title: L; subtitle: L; groups: { title: L; items: L<string[]> }[] };

/** 조직 — dreamtogether.kr 조직도(기획/경영 · 예술마을 · 공연/문화예술교육) 기반 */
export const organization: {
  root: L;
  units: OrgUnit[];
  board: { title: L; desc: L };
  advisors: { title: L; desc: L };
} = {
  root: { ko: "사단법인 꿈을 키우는 세상", en: "Growing Dreams Association" },
  units: [
    {
      title: { ko: "기획 · 경영", en: "Planning & Management" },
      subtitle: { ko: "사회공헌 기획과 후원 행정", en: "Social programs & stewardship" },
      groups: [
        {
          title: { ko: "사회공헌팀", en: "Social Contribution" },
          items: {
            ko: ["무빙 씨어터(찾아가는 무대) 운영", "지역사회 및 기관 네트워크 연계"],
            en: ["Moving Theater touring stage", "Local community & partner network"],
          },
        },
        {
          title: { ko: "후원 · 행정", en: "Support & Admin" },
          items: {
            ko: ["지역사회 기여 및 기부금 관리", "대외 홍보 및 공시 운영"],
            en: ["Community contribution & donation stewardship", "Public communications & reporting"],
          },
        },
      ],
    },
    {
      title: { ko: "예술마을", en: "Arts Village" },
      subtitle: { ko: "예술가와 참여자가 만나는 거점", en: "Creative hub for artists & youth" },
      groups: [
        {
          title: { ko: "복합문화공간 운영", en: "Cultural Space Operations" },
          items: {
            ko: ["온라인: 단원 모집 및 참여자 네트워크", "오프라인: 문화예술 자문단 교류, 오디션 정보 공유, 커뮤니티 공간"],
            en: [
              "Online: member recruitment & network",
              "Offline: artist advisory exchange, audition info & community gathering space",
            ],
          },
        },
      ],
    },
    {
      title: { ko: "공연 · 문화예술교육", en: "Performance & Arts Education" },
      subtitle: { ko: "극단 운영과 현장 예술교육", en: "Theatre company & field workshops" },
      groups: [
        {
          title: { ko: "극단 푸른하늘", en: "Blue Sky Theatre" },
          items: {
            ko: ["교육 뮤지컬 제작 및 찾아가는 공연"],
            en: ["Educational musical production & performances"],
          },
        },
        {
          title: { ko: "문화예술교육", en: "Arts Education" },
          items: {
            ko: ["시각예술: 미술로 놀기 COP", "음악 · 뮤지컬: 낮은음자리 COP", "군부대 및 지역사회 문화예술교육 지원"],
            en: [
              "Visual arts: 'Playing with Art' COP",
              "Music & musical: 'Low Clef' COP",
              "Arts education for military units & local communities",
            ],
          },
        },
      ],
    },
  ],
  board: {
    title: { ko: "사단법인 임원진", en: "Board of Directors" },
    desc: {
      ko: "공익법인의 투명한 의사결정과 사업 운영을 감독합니다.",
      en: "Oversees transparent governance and public-interest operations.",
    },
  },
  advisors: {
    title: { ko: "자문위원단", en: "Advisory Committee" },
    desc: {
      ko: "대학 공연예술 전공 교수진과 현장 문화예술 전문가들이 함께합니다.",
      en: "University performing-arts faculty and practising cultural professionals.",
    },
  },
};

export const locationCopy = {
  kicker: { ko: "오시는 길", en: "Location" } as L,
  title: {
    ko: "서울 강남 대치동,\n미래연 그룹과 같은 공간에 있습니다",
    en: "In Daechi-dong, Gangnam,\nsharing our roof with SOL2 MIREYUN Group",
  } as L,
  lead: {
    ko: "프로그램 참여, 학교 및 기관 연계, 후원 문의는 전화나 이메일로 편하게 연락해 주세요.",
    en: "Reach out by phone or email for program participation, school or institutional partnerships, and donations.",
  } as L,
  labels: {
    address: { ko: "주소", en: "Address" } as L,
    phone: { ko: "대표 전화", en: "Phone" } as L,
    fax: { ko: "팩스", en: "Fax" } as L,
    email: { ko: "이메일", en: "Email" } as L,
    map: { ko: "네이버 지도에서 보기", en: "View on Map" } as L,
  },
  addressEn: "3F Hanlim Bldg., 22 Teheran-ro 88-gil, Gangnam-gu, Seoul",
};
