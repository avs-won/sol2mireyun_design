/** 서비스 안내 한 칸의 공통 형식 — 하는 일(work) + 대상 · 기관 · 준비 자료(spec) */
import type { T } from "../i18n";

export type Service = {
  id: string;
  name: T;
  lead: T;
  work: T<string[]>;
  spec: Array<{ label: T; value: T }>;
};

export const serviceUi = {
  work: { ko: "지원 내용", en: "What we do" } satisfies T,
  target: { ko: "지원 대상", en: "Who it is for" } satisfies T,
  partner: { ko: "연계 기관", en: "Institutions" } satisfies T,
  prepare: { ko: "준비 자료", en: "What to prepare" } satisfies T,
};
