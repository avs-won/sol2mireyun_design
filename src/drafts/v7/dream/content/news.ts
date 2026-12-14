/**
 * (사)꿈을 키우는 세상 — 활동 · 소식 데이터 (지속 업데이트용)
 *
 * 새 소식 올리는 법: `news` 배열 맨 위에 항목 하나를 추가하면 홈(최신 3건) · 소식 페이지(필터 · 연도별)에 자동 반영.
 *  - date: "YYYY-MM-DD" · "YYYY-MM" · "YYYY" 중 아는 만큼 (정렬은 문자열 기준)
 *  - 정식 오픈 시 이 배열을 CMS(예: 노션 · 헤드리스 CMS) 응답으로 바꾸면 화면 코드는 그대로 쓸 수 있다.
 *
 * 출처: dreamtogether.kr 공지사항 · 보도자료 · 사진자료 게시판 (2026-12-14 수집).
 * 자유게시판의 광고성 글, 날짜를 확인할 수 없는 공연 사진, 정치 행사 관련 게시글은 옮기지 않았다.
 */
import type { Locale } from "../i18n";

type L<T = string> = Record<Locale, T>;

export type NewsCategory = "notice" | "press" | "activity";

export type NewsItem = {
  id: string;
  category: NewsCategory;
  date: string;
  title: L;
  summary: L;
};

export const newsCategoryLabel: Record<NewsCategory | "all", L> = {
  all: { ko: "전체", en: "All" },
  notice: { ko: "공지", en: "Notice" },
  press: { ko: "보도", en: "Press" },
  activity: { ko: "활동", en: "Activity" },
};

export const news: NewsItem[] = [
  {
    id: "donation-2025",
    category: "notice",
    date: "2026-04-29",
    title: {
      ko: "2025년 연간 기부금 모금액 및 활용실적 명세서 공개",
      en: "2025 annual donation and expenditure report published",
    },
    summary: {
      ko: "2025년 한 해 동안 모인 기부금과 그 쓰임을 공개합니다. 후원해 주신 모든 분께 감사드립니다.",
      en: "We have published how much was donated in 2025 and how it was used. Thank you to everyone who gave.",
    },
  },
  {
    id: "donation-2024",
    category: "notice",
    date: "2025-05-08",
    title: {
      ko: "2024년도 연간 기부금 모금액 및 활용실적 명세서 공개",
      en: "2024 annual donation and expenditure report published",
    },
    summary: {
      ko: "2024년도 기부금 모금액과 활용실적 명세서를 공개합니다.",
      en: "Our donation income and expenditure statement for 2024.",
    },
  },
  {
    id: "military-2017",
    category: "activity",
    date: "2017",
    title: {
      ko: "군부대 · 보호관찰소 문화예술교육 사업 진행",
      en: "Arts education for military units and a probation office",
    },
    summary: {
      ko: "한국문화예술교육진흥원이 주관하는 부처 간 협력 문화예술교육 지원사업에 선정되어 군부대와 보호관찰소에서 문화예술교육을 진행했습니다.",
      en: "Selected for the Korea Arts & Culture Education Service’s inter-ministry programme, we ran arts classes at military units and a probation office.",
    },
  },
  {
    id: "press-2017-career",
    category: "press",
    date: "2017-10",
    title: {
      ko: "[월간 진로적성 10월호] 청소년 스스로 진로 개척하기",
      en: "[Monthly Career & Aptitude, Oct.] Young people charting their own careers",
    },
    summary: {
      ko: "(사)꿈을 키우는 세상과 ㈜솔투미래연이 함께 운영하는 현장 직업체험이 월간 진로적성 10월호에 소개되었습니다.",
      en: "The on-site job experience run with SOL2 MIREYUN was featured in the October issue of Monthly Career & Aptitude.",
    },
  },
  {
    id: "concert-2017",
    category: "activity",
    date: "2017-01-05",
    title: {
      ko: "‘라 세라타 무지칼레’ 창단 연주회 개최",
      en: "Inaugural concert of ‘La Serata Musicale’",
    },
    summary: {
      ko: "(사)꿈을 키우는 세상이 주최한 ‘라 세라타 무지칼레’ 창단 연주회를 강남 삼성동 올림푸스홀에서 열었습니다.",
      en: "We hosted the inaugural concert of ‘La Serata Musicale’ at Olympus Hall in Samseong-dong, Gangnam.",
    },
  },
  {
    id: "learning-site",
    category: "activity",
    date: "2016",
    title: {
      ko: "‘서울학생배움터’ 지정",
      en: "Designated a ‘Seoul Student Learning Site’",
    },
    summary: {
      ko: "㈜솔투미래연과 함께하는 현장 직업체험이 서울특별시교육청 진로체험분야 ‘서울학생배움터’로 지정되었습니다.",
      en: "Our on-site job experience with SOL2 MIREYUN was designated a career-experience ‘Seoul Student Learning Site’ by the Seoul Metropolitan Office of Education.",
    },
  },
  {
    id: "career-2016",
    category: "activity",
    date: "2016-11",
    title: {
      ko: "청소년 진로직업체험 5개 중학교 진행",
      en: "Career experience days at five middle schools",
    },
    summary: {
      ko: "단대부속중 · 언북중 · 수서중 · 숙명여중 · 압구정중 학생들과 진로직업체험을 함께했습니다.",
      en: "Career and job experience days with students from five middle schools in Gangnam.",
    },
  },
  {
    id: "musical-fest-2016",
    category: "activity",
    date: "2016-07",
    title: {
      ko: "제12회 즐겨라 뮤지컬 페스티벌 공동 주관",
      en: "Co-organised the 12th ‘Enjoy Musical’ Festival",
    },
    summary: {
      ko: "용인문화재단이 주최하고 (사)꿈을 키우는 세상과 한국대학뮤지컬협의회가 주관한 페스티벌이 7월 11일부터 17일까지 용인포은아트홀 등에서 열렸습니다.",
      en: "Hosted by the Yongin Cultural Foundation and co-organised with the Korean university musical council, held 11–17 July at Yongin Poeun Art Hall and other venues.",
    },
  },
  {
    id: "tancheon-2016",
    category: "activity",
    date: "2016-03",
    title: {
      ko: "지역특성화 ‘탄천 팝팝 디자인’",
      en: "‘Tancheon Pop-Pop Design’ local arts programme",
    },
    summary: {
      ko: "3월부터 10월까지 탄천을 주제로 드로잉 · 실크스크린 · 컬러링북 제작 · 디자인 수업과 리사이클링 아트센터 체험을 진행했습니다.",
      en: "From March to October: drawing, silkscreen, colouring-book and design classes themed on the Tancheon, plus a recycling art-centre visit.",
    },
  },
  {
    id: "gardening-2016",
    category: "notice",
    date: "2016-07",
    title: {
      ko: "청소년마을예술단 ‘꿈꾸는 가드닝’ 2기 참여자 모집",
      en: "Call for participants: ‘Dreaming Gardening’ youth troupe, cohort 2",
    },
    summary: {
      ko: "꿈다락토요문화학교 청소년마을예술단 ‘꿈꾸는 가드닝’ 1기(3~7월)에 이어 2기 참여자를 모집했습니다.",
      en: "Following the first cohort (March–July), we recruited young people for the second cohort.",
    },
  },
  {
    id: "rhythm-2015",
    category: "activity",
    date: "2015-10",
    title: {
      ko: "강남마을넷 마을아카데미 ‘리듬으로 만나기’",
      en: "‘Meeting Through Rhythm’ village academy",
    },
    summary: {
      ko: "10월 한 달 동안 에그쉐이커 · 마라카스 · 카주 · 젬베 · 카혼으로 이웃과 함께 연주했습니다.",
      en: "Throughout October, neighbours played together on egg shakers, maracas, kazoos, djembes and cajóns.",
    },
  },
  {
    id: "wildflower-2015",
    category: "activity",
    date: "2015",
    title: {
      ko: "‘탄천 야생화 그리기’ 전시",
      en: "‘Tancheon Wildflower Drawing’ exhibition",
    },
    summary: {
      ko: "지역 이웃 모임과 함께 그린 탄천 야생화 그림을 송파와 커뮤니티 허브 네트워크 파티에서 전시했습니다.",
      en: "Wildflower drawings made with a neighbourhood group were exhibited in Songpa and at a community-hub network party.",
    },
  },
  {
    id: "lowclef-2015",
    category: "notice",
    date: "2015-03",
    title: {
      ko: "낮은음자리 COP, 군부대 문화예술교육지원사업 선정",
      en: "‘Low Clef’ COP selected for military arts education",
    },
    summary: {
      ko: "음악 · 뮤지컬 문화예술교육 모임 ‘낮은음자리’가 군부대 문화예술교육지원사업에 선정되었습니다.",
      en: "Our music and musical learning community was selected to deliver arts education to military units.",
    },
  },
  {
    id: "portrait-2014",
    category: "notice",
    date: "2014-10",
    title: {
      ko: "연필인물화 · 미술사 강좌 개설",
      en: "Pencil portrait and art history classes open",
    },
    summary: {
      ko: "누구나 참여할 수 있는 연필인물화 · 미술사 강좌를 사무실에서 상시 운영했습니다.",
      en: "Open-to-all pencil portrait and art history classes, held regularly at our office.",
    },
  },
];

/** 연간 기부금 모금액 및 활용실적 명세서 — 기존 공지사항에 2014~2025년 12개 연도 모두 공개돼 있음 */
export const donationReportYears = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014];

export function formatNewsDate(date: string, locale: Locale): string {
  const [y, m, d] = date.split("-");
  if (locale === "ko") return [y, m, d].filter(Boolean).join(".");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (!m) return y;
  return d ? `${Number(d)} ${months[Number(m) - 1]} ${y}` : `${months[Number(m) - 1]} ${y}`;
}

export function sortedNews(): NewsItem[] {
  return [...news].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
