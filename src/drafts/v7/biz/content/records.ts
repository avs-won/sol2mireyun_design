/**
 * 수행실적 — 기존 사이트(sol2mireyun.com) 실적 목록을 그대로 쓴다(데이터는 특허 사이트와 공용: `../../ip/content/results`).
 * 원본에는 법인 구분이 없어 "미래연 그룹 수행실적"으로 표기한다 → 솔투 단독 실적은 클라이언트 확인 후 분리할 것.
 */
import type { T } from "../i18n";
import { fields, results, type ResultCat, type ResultItem } from "../../ip/content/results";

export const recordGroups: Array<{ id: string; cat: ResultCat; name: T; lead: T }> = [
  {
    id: "consulting",
    cat: "ip",
    name: { ko: "IP 컨설팅", en: "IP consulting" },
    lead: { ko: "국가 연구개발 과제와 기업 기술의 IP 전략 수립, 권리화 컨설팅", en: "IP strategy and protection for national R&D projects and corporate technology" },
  },
  {
    id: "commercial",
    cat: "design",
    name: { ko: "사업화 컨설팅", en: "Commercialization consulting" },
    lead: { ko: "제품 기술의 권리 설계와 사업화 방향 컨설팅", en: "Rights design and commercialization advice for products" },
  },
  {
    id: "research",
    cat: "map",
    name: { ko: "특허맵·기술조사", en: "Patent maps and research" },
    lead: { ko: "특허맵 작성, 기술 수요조사, 신사업 타당성 검토", en: "Patent maps, technology demand surveys, new-business feasibility" },
  },
];

export const recordsOf = (cat: ResultCat): ResultItem[] => results.filter((r) => r.cat === cat);
export const fieldName = (r: ResultItem): T => ({ ko: fields[r.field].ko, en: fields[r.field].en });

/** 홈 '주요 수행실적' — 분야가 겹치지 않게 고른 6건 (국문 과제명으로 찾는다) */
const FEATURED = [
  "실리콘 포토닉스 기반 SDN용 12채널 4x8 광스위치 모듈 개발",
  "단안카메라 기반 자동차 AEB 시스템 개발",
  "차세대 STT-MRAM Etcher 장비 개발",
  "인체 삽입 의료기기용 초음파 무선전력전송 기반 지속가능 전원모듈 개발",
  "초경량 다공질 폼 단열재 제조기술",
  "미래 에너지저장 기술 연구동향 분석 (에너지기술연구원)",
];
export const featured: ResultItem[] = FEATURED.map((ko) => results.find((r) => r.ko === ko)).filter((r): r is ResultItem => !!r);

export const recordUi = {
  field: { ko: "기술 분야", en: "Field" } satisfies T,
  kind: { ko: "구분", en: "Category" } satisfies T,
  title: { ko: "과제명", en: "Project" } satisfies T,
  more: { ko: "더보기", en: "Show more" } satisfies T,
  less: { ko: "접기", en: "Show less" } satisfies T,
  note: { ko: "미래연 그룹(국제특허법률사무소 미래연·㈜솔투미래연)이 수행한 실적입니다.", en: "Projects carried out by the SOL2 MIREYUN Group (Mireyun Patent & Law and SOL2 MIREYUN)." } satisfies T,
};
