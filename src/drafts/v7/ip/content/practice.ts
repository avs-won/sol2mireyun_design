/**
 * 업무 분야 콘텐츠
 *
 * - 선행조사 · 출원 · 등급 관리 · 심사 트렌드 · 대학 서비스 본문은 그룹 V7 상세 페이지와 같은 원본
 *   (`drafts/v7/content/details.ts`의 businessDetails.ip — 「미래연 Group 회사 소개서.pptx」)을 그대로 가져와 쓴다.
 * - 특허맵 4가지 분석 · 분쟁 대응은 기존 사이트(sol2mireyun.com "Patent Map", 6대 서비스) 문장.
 * - 출원 신청 흐름은 「통합 사업계획서 확장본.pptx」 07 "특허 출원 신청" 경로.
 */
import { businessDetails, type DetailBlock } from "@/drafts/v7/content/details";
import type { Locale } from "../i18n";

type BlockOf<T extends DetailBlock["type"]> = Extract<DetailBlock, { type: T }>;

function block<T extends DetailBlock["type"]>(locale: Locale, id: string): BlockOf<T> {
  const found = businessDetails.ip[locale].blocks.find((b) => b.id === id);
  if (!found) throw new Error(`ip detail block not found: ${id}`);
  return found as BlockOf<T>;
}

export const practiceBlocks = (locale: Locale) => ({
  research: block<"cards">(locale, "research"),
  filing: block<"cards">(locale, "filing"),
  grades: block<"grades">(locale, "grades"),
  trends: block<"cards">(locale, "trends"),
  university: block<"cards">(locale, "university"),
});

/* ------------------------------------------------------------------ 특허맵 */

export type LensKey = "macro" | "micro" | "tower" | "patrol";

export const mapIntro: Record<Locale, { title: string; body: string; usesLabel: string; uses: string[] }> = {
  ko: {
    title: "특허맵 · 전략 보고서",
    body: "특정 분야의 국내외 특허 · 출원 현황을 분석해 기술의 흐름을 한눈에 보이게 만든 자료입니다. 네 가지 관점으로 읽습니다.",
    usesLabel: "이럴 때 씁니다",
    uses: ["연구개발 테마 선정", "신제품 개발 전략", "시장 진입 전 분쟁 예방", "경쟁사 현황 분석"],
  },
  en: {
    title: "Patent maps & strategy reports",
    body: "A visual analysis of domestic and foreign patents and filings in a given field, read through four lenses.",
    usesLabel: "Used for",
    uses: ["Choosing R&D themes", "New product strategy", "Preventing disputes before market entry", "Competitor analysis"],
  },
};

export const lenses: Record<Locale, Array<{ key: LensKey; name: string; short: string; desc: string }>> = {
  ko: [
    { key: "macro", name: "Macro 분석", short: "전체 지형", desc: "출원인별 · 연도별 통계로 기술 동향의 전반적인 흐름을 파악합니다." },
    {
      key: "micro",
      name: "Micro 분석",
      short: "공백 기술",
      desc: "기술 개발 단계와 아직 비어 있는 기술을 확인하고, OS Matrix · IP History로 구체적으로 분석합니다.",
    },
    {
      key: "tower",
      name: "Tower 분석",
      short: "기술-매출",
      desc: "자체 개발한 Tower 분석으로 기술과 매출(Revenue)의 관계, 경쟁사 비교 · 융합 기술을 읽고 회피 설계 기반 권리화 전략을 세웁니다.",
    },
    {
      key: "patrol",
      name: "Patrol 서비스",
      short: "18개월 감시",
      desc: "특허는 출원 후 18개월이 지나면 공개됩니다. 경쟁사 · 자사 사업과 관련된 공개 특허를 계속 지켜보며 대응 전략을 세웁니다.",
    },
  ],
  en: [
    { key: "macro", name: "Macro analysis", short: "The landscape", desc: "Applicant- and year-level statistics reveal the overall direction of a technology." },
    {
      key: "micro",
      name: "Micro analysis",
      short: "White space",
      desc: "Development stages and untouched areas, analysed in detail with OS Matrix and IP History.",
    },
    {
      key: "tower",
      name: "Tower analysis",
      short: "Tech vs. revenue",
      desc: "Our in-house Tower analysis links technology to revenue, compares competitors and converging fields, and plans design-around protection.",
    },
    {
      key: "patrol",
      name: "Patrol service",
      short: "18-month watch",
      desc: "Applications are published 18 months after filing. We keep watching publications related to your and competitors’ businesses and plan responses.",
    },
  ],
};

/* ------------------------------------------------------------------ 분쟁 · 해외 */

export const disputes: Record<Locale, Array<{ title: string; body: string; icon: "shield" | "globe" | "scale" | "eye" }>> = {
  ko: [
    { title: "국내외 출원", body: "특허 · 실용신안 · 디자인 · 상표를 국내와 PCT · 개별국으로 출원하고 심사 대응까지 맡습니다.", icon: "globe" },
    { title: "분쟁 예방", body: "시장 진입 전에 경쟁사 특허를 분석해 침해 위험을 미리 확인하고 회피 설계를 제안합니다.", icon: "shield" },
    { title: "분쟁 대응", body: "거절 · 무효 · 침해 이슈가 생기면 청구항과 증거를 다시 검토해 대응 전략을 세웁니다.", icon: "scale" },
    { title: "권리 확보 대안", body: "보유 특허가 없다면 등록 특허 양수, 실시권 취득, 신규 출원 중 알맞은 길을 함께 찾습니다.", icon: "eye" },
  ],
  en: [
    { title: "Domestic & foreign filing", body: "Patents, utility models, designs and trademarks — filed in Korea, via PCT or directly abroad, with full prosecution.", icon: "globe" },
    { title: "Dispute prevention", body: "We analyse competitors’ patents before market entry to flag infringement risk and propose design-arounds.", icon: "shield" },
    { title: "Dispute response", body: "When rejection, invalidation or infringement issues arise, we re-examine claims and evidence to build a response.", icon: "scale" },
    { title: "Alternative routes to rights", body: "No patents yet? We find the right path among acquiring registered patents, licensing in, or new filings.", icon: "eye" },
  ],
};

/* ------------------------------------------------------------------ 출원 흐름 */

export type FlowIcon = "inbox" | "search" | "pen" | "stamp" | "graph";

export const filingFlow: Record<Locale, Array<{ title: string; body: string; icon: FlowIcon }>> = {
  ko: [
    { title: "기술 개요 접수", body: "기술의 개요 · 차별점 · 공개 여부와 일정을 먼저 들어 봅니다.", icon: "inbox" },
    { title: "선행기술조사 · 특허성 검토", body: "102개국 특허 원문을 기준으로 신규성 · 진보성을 확인합니다.", icon: "search" },
    { title: "명세서 작성 · 출원", body: "발명자 인터뷰 후 사업화를 고려한 명세서와 청구항을 설계합니다.", icon: "pen" },
    { title: "심사 대응 · 등록", body: "의견서 · 보정서로 심사에 대응하고, 우선심사도 검토합니다.", icon: "stamp" },
    { title: "포트폴리오 · 사업화", body: "등급별로 관리하고 기술이전 · IP 금융으로 이어 갑니다.", icon: "graph" },
  ],
  en: [
    { title: "Technology intake", body: "We start with an outline, what sets it apart, disclosure status and timing.", icon: "inbox" },
    { title: "Search & patentability", body: "Novelty and inventive step checked against full texts from 102 countries.", icon: "search" },
    { title: "Drafting & filing", body: "After an inventor interview, we draft specifications and claims built for business.", icon: "pen" },
    { title: "Prosecution & grant", body: "Responses and amendments through examination, with accelerated review where useful.", icon: "stamp" },
    { title: "Portfolio & commercialization", body: "Graded management, then licensing and IP finance with our group.", icon: "graph" },
  ],
};
