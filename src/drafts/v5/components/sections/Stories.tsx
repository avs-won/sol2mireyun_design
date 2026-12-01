"use client";

import { useState } from "react";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { resultGroups } from "@/content/results";

type Props = { locale: Locale };

const featuredCases = [
  {
    no: "01",
    tag: ["#2a8b66", "#a8e6cc"],
    category: ["기술설계 · 사업화", "Technology & Commercialization"],
    title: ["스마트 의류 및 섬유 소재", "Smart clothing and textile materials"],
    focus: [
      "원천 소재 기술의 사업화 구조 설계 및 권리화 연계",
      "Structuring commercialization pathways alongside core IP protection",
    ],
  },
  {
    no: "02",
    tag: ["#3b82d6", "#a6ceff"],
    category: ["IP 컨설팅", "IP Consulting"],
    title: ["홍수위험 평가 및 완화 기술 개발", "Flood risk assessment and mitigation technology"],
    focus: [
      "공공·재난 안전 기술의 IP 전략 수립 및 권리 포트폴리오 고도화",
      "Strategic IP architecture and portfolio planning for public-safety technology",
    ],
  },
  {
    no: "03",
    tag: ["#d4b475", "#edd6a7"],
    category: ["특허맵 · 기술조사", "Patent Maps & Research"],
    title: ["소규모 특허맵 (섬유의 경화현상 개선기술)", "Patent map: improving fabric hardening"],
    focus: [
      "경쟁 기술 지형 분석을 통한 공백 기술 발굴 및 R&D 방향 제시",
      "Landscape intelligence uncovering white-space opportunities for R&D",
    ],
  },
];

/**
 * Awwwards 에디토리얼 인덱스 & 카테고리 필터 아카이브:
 * - 실적 숫자를 과하게 강조하지 않고, 실제 기술 영역과 문제 해결의 맥락을 에디토리얼하게 제시
 * - 전체 이력은 카테고리 필터 탭으로 즉시 탐색 가능
 */
export default function Stories({ locale }: Props) {
  const en = locale === "en";
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  const visibleGroups =
    selectedGroup === "all"
      ? resultGroups
      : resultGroups.filter((g) => g.key === selectedGroup);

  return (
    <section id="stories" className="relative border-t border-line bg-bg py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{en ? "Selected Work" : "수행 이력"}</p>
            <h2 className="v5-section-title mt-3 text-fg">
              {en ? "Experience across diverse technologies." : "다양한 기술의 가능성과 함께해 왔습니다."}
            </h2>
          </div>
          <p className="max-w-[48ch] text-[16px] leading-[1.8] text-fg-soft lg:col-span-5">
            {en
              ? "A curated look at our track record across IP, technology design, and commercialization. New cases will continue to be added."
              : "실적의 숫자보다 기술이 시장에 안착한 맥락에 집중합니다. 최신 수행 사례는 지속적으로 업데이트됩니다."}
          </p>
        </div>

        {/* 대표 3건 아키텍처 인덱스 블록 */}
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {featuredCases.map((item) => (
            <article
              key={item.no}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-all duration-400 hover:-translate-y-1 hover:border-white/25 hover:bg-surface-2"
            >
              {/* 상단 컬러 액센트 라인 */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, ${item.tag[0]}, transparent)` }}
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold" style={{ color: item.tag[1] }}>
                    {item.category[en ? 1 : 0]}
                  </span>
                  <span className="text-[32px] font-bold leading-none tracking-[-0.04em] text-white/12 transition-colors group-hover:text-white/25">
                    {item.no}
                  </span>
                </div>

                <h3 className="mt-6 text-[21px] font-bold leading-[1.42] tracking-[-0.025em] text-fg">
                  {item.title[en ? 1 : 0]}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.72] text-fg-mute">
                  {item.focus[en ? 1 : 0]}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-line pt-4 text-[12.5px] font-medium text-fg-mute">
                <span>{en ? "Case Highlight" : "주요 수행 분야"}</span>
                <span className="text-accent-soft transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 전체 수행실적 인터랙티브 아카이브 */}
        <div className="mt-12 rounded-3xl border border-line bg-surface/70 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[17px] font-bold text-fg">
                {en ? "Full Track Record Archive (Korean)" : "전체 수행실적 아카이브"}
              </p>
              <p className="mt-1 text-[13.5px] text-fg-mute">
                {en
                  ? "Filter our published project archive by practice category."
                  : "분야별 필터로 기존에 공개된 수행실적 전체 목록을 살펴보실 수 있습니다."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setArchiveOpen((v) => !v)}
              aria-expanded={archiveOpen}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-[14px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent-soft"
            >
              <span>
                {archiveOpen
                  ? en
                    ? "Collapse Archive"
                    : "아카이브 접기"
                  : en
                    ? "Browse Archive"
                    : "전체 목록 펼쳐보기"}
              </span>
              <span aria-hidden="true" className="text-base leading-none">
                {archiveOpen ? "−" : "+"}
              </span>
            </button>
          </div>

          {archiveOpen && (
            <div className="mt-7 border-t border-line pt-7">
              {/* 카테고리 필터 탭 */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedGroup("all")}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    selectedGroup === "all"
                      ? "bg-fg text-bg"
                      : "border border-white/15 text-fg-soft hover:border-white/35 hover:text-white"
                  }`}
                >
                  {en ? "All Categories" : "전체 보기"}
                </button>
                {resultGroups.map((group) => (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => setSelectedGroup(group.key)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                      selectedGroup === group.key
                        ? "bg-accent text-bg"
                        : "border border-white/15 text-fg-soft hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {group.short}
                  </button>
                ))}
              </div>

              <div
                className={`mt-7 grid gap-8 ${
                  selectedGroup === "all" ? "md:grid-cols-3" : "md:grid-cols-1"
                }`}
                lang="ko"
              >
                {visibleGroups.map((group) => (
                  <div key={group.key}>
                    <h3 className="text-[15px] font-bold text-accent-soft">{group.short}</h3>
                    <ul
                      className={`mt-4 border-t border-line text-[14px] leading-[1.65] text-fg-soft ${
                        selectedGroup === "all"
                          ? "divide-y divide-line"
                          : "grid gap-x-8 sm:grid-cols-2"
                      }`}
                    >
                      {group.items.map((item, index) => (
                        <li
                          key={`${group.key}-${index}`}
                          className="border-b border-line py-3 transition-colors hover:text-white"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
