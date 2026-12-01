"use client";

import { useState } from "react";
import { asset } from "@/lib/env";
import { getAffiliate, type Locale } from "@/drafts/v5/content/affiliates";
import { insights, type InsightScope } from "@/drafts/v5/content/insights";

type Props = { locale: Locale };

type FilterKey = "all" | InsightScope;

const filterTabs: Array<{ key: FilterKey; label: Record<Locale, string> }> = [
  { key: "all", label: { ko: "전체", en: "All" } },
  { key: "ip", label: { ko: "특허 · IP", en: "Patents & IP" } },
  { key: "biz", label: { ko: "사업화 · 금융", en: "Commercialization" } },
  { key: "group", label: { ko: "그룹 소식", en: "Group News" } },
  { key: "dream", label: { ko: "사회공헌", en: "Social Impact" } },
];

function scopeAccent(scope: InsightScope): { glow: string; text: string; deep: string } {
  if (scope === "group") {
    return { glow: "#d4b475", text: "#edd6a7", deep: "#2b2315" };
  }
  const aff = getAffiliate(scope);
  return { glow: aff.theme.glow, text: aff.theme.text, deep: aff.theme.deep };
}

/**
 * 리앤목특허법인 News & Insights 허브 + Awwwards 에디토리얼 인덱스 결합 섹션:
 * - 좌측 필터링 가능한 아티클 인덱스 리스트 + 우측 Sticky 핵심 브리프 리더 패널
 * - insights.ts 데이터만 추가하면 자동으로 확장되는 지속 업데이트 구조
 */
export default function Insights({ locale }: Props) {
  const en = locale === "en";
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string>(insights[0].id);

  const filtered = filter === "all" ? insights : insights.filter((item) => item.scope === filter);
  const current = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? insights[0];
  const currentAccent = scopeAccent(current.scope);
  const basePrefix = en ? "/v5/en" : "/v5";

  return (
    <section id="insights" className="v5-grain relative border-t border-line bg-surface py-24 sm:py-32">
      <div className="v5-wrap">
        {/* 에디토리얼 헤더 */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{en ? "Insights & News" : "인사이트 · 소식"}</p>
            <h2 className="v5-section-title mt-3 text-fg">
              {en
                ? "Perspectives on IP, growth, and innovation."
                : "기술과 권리, 기업 성장에 대한 인사이트."}
            </h2>
          </div>
          <p className="max-w-[46ch] text-[16px] leading-[1.8] text-fg-soft lg:col-span-5">
            {en
              ? "Practical guides on patent strategy, IP finance, and group updates — structured to grow continuously after launch."
              : "실무에 바로 도움이 되는 특허 전략, IP 금융 가이드, 그룹 소식을 지속적으로 발행하는 열린 지식 허브입니다."}
          </p>
        </div>

        {/* 법인별 필터 탭 */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-line pb-6">
          {filterTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  const nextList =
                    tab.key === "all" ? insights : insights.filter((item) => item.scope === tab.key);
                  if (nextList.length > 0) setSelectedId(nextList[0].id);
                }}
                className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all ${
                  active
                    ? "bg-fg text-bg"
                    : "border border-white/14 bg-white/[0.03] text-fg-soft hover:border-white/30 hover:text-white"
                }`}
              >
                {tab.label[locale]}
              </button>
            );
          })}
        </div>

        {/* 12단 에디토리얼 분할: 좌측 인덱스 리스트 + 우측 브리프 리더 */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* 좌측: 인터랙티브 인덱스 */}
          <div className="divide-y divide-line border-y border-line lg:col-span-7">
            {filtered.map((item, idx) => {
              const isSelected = item.id === current.id;
              const accent = scopeAccent(item.scope);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`group relative flex w-full flex-col gap-3 px-4 py-6 text-left transition-all duration-300 sm:px-6 ${
                    isSelected ? "bg-white/[0.055]" : "hover:bg-white/[0.025]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[3px] transition-opacity duration-300"
                    style={{
                      backgroundColor: accent.glow,
                      opacity: isSelected ? 1 : 0,
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: accent.glow }}
                        aria-hidden="true"
                      />
                      <span className="text-[12.5px] font-semibold" style={{ color: accent.text }}>
                        {item.category[locale]}
                      </span>
                      <span className="text-[12px] text-fg-mute">· {item.label[locale]}</span>
                    </div>
                    <span className="text-[12px] font-medium text-fg-mute">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    className={`text-[19px] font-bold leading-[1.45] tracking-[-0.022em] transition-colors sm:text-[21px] ${
                      isSelected ? "text-white" : "text-fg-soft group-hover:text-white"
                    }`}
                  >
                    {item.title[locale]}
                  </h3>

                  <p className="text-[14.5px] leading-[1.7] text-fg-mute">
                    {item.summary[locale]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 우측: Sticky 핵심 요약 브리프 리더 */}
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-3xl border bg-bg/85 p-7 backdrop-blur-md transition-colors duration-400 sm:p-8"
              style={{ borderColor: `${currentAccent.glow}55` }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{ background: `linear-gradient(90deg, ${currentAccent.glow}, transparent)` }}
              />

              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-semibold"
                  style={{
                    color: currentAccent.text,
                    borderColor: `${currentAccent.glow}66`,
                    backgroundColor: `${currentAccent.deep}99`,
                  }}
                >
                  {current.category[locale]}
                </span>
                <span className="text-[12px] font-medium text-fg-mute">
                  {current.tag[locale]}
                </span>
              </div>

              <h3 className="mt-5 text-[22px] font-bold leading-[1.4] tracking-[-0.025em] text-white sm:text-[24px]">
                {current.title[locale]}
              </h3>

              <p className="mt-3.5 text-[15px] leading-[1.78] text-fg-soft">
                {current.summary[locale]}
              </p>

              <div className="mt-6 border-t border-line pt-6">
                <p className="text-[12.5px] font-semibold tracking-[0.04em] text-fg-mute">
                  {en ? "KEY TAKEAWAYS" : "핵심 포인트"}
                </p>
                <ul className="mt-4 space-y-3">
                  {current.takeaways[locale].map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[14.5px] leading-[1.68] text-fg-soft">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: currentAccent.glow }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <span className="text-[12.5px] text-fg-mute">{current.label[locale]}</span>
                {current.scope !== "group" ? (
                  <a
                    href={asset(`${basePrefix}/${current.scope}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-[13px] font-semibold text-white transition-all hover:border-white/50 hover:bg-white hover:text-bg"
                  >
                    <span>{en ? "Visit Business Site ↗" : "관련 법인 보기 ↗"}</span>
                  </a>
                ) : (
                  <a
                    href="#connect"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-[13px] font-semibold text-white transition-all hover:border-accent hover:text-accent-soft"
                  >
                    <span>{en ? "Inquire Now →" : "문의하기 →"}</span>
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
