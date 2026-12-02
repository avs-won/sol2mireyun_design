"use client";

import { useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, type BusinessSlug, type Locale } from "@/drafts/v6/content/businesses";
import { businessesSectionContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

const photoTuning: Record<
  BusinessSlug,
  {
    objectPos: string;
    scrimActive: string;
    scrimIdle: string;
  }
> = {
  ip: {
    objectPos: "object-center",
    scrimActive:
      "linear-gradient(180deg, rgba(11,18,32,0.28) 0%, rgba(14,59,45,0.14) 42%, rgba(9,22,18,0.68) 76%, rgba(7,15,13,0.92) 100%)",
    scrimIdle:
      "linear-gradient(180deg, rgba(11,18,32,0.44) 0%, rgba(9,22,18,0.5) 56%, rgba(7,15,13,0.92) 100%)",
  },
  biz: {
    objectPos: "object-[50%_38%]",
    scrimActive:
      "linear-gradient(180deg, rgba(11,18,32,0.38) 0%, rgba(13,40,73,0.22) 42%, rgba(9,17,31,0.72) 76%, rgba(8,14,26,0.94) 100%)",
    scrimIdle:
      "linear-gradient(180deg, rgba(11,18,32,0.54) 0%, rgba(9,17,31,0.6) 56%, rgba(8,14,26,0.94) 100%)",
  },
  dream: {
    objectPos: "object-[50%_76%]",
    scrimActive:
      "linear-gradient(180deg, rgba(16,8,14,0.3) 0%, rgba(94,26,50,0.08) 38%, rgba(20,10,16,0.42) 68%, rgba(16,8,14,0.92) 100%)",
    scrimIdle:
      "linear-gradient(180deg, rgba(16,8,14,0.48) 0%, rgba(23,11,17,0.48) 56%, rgba(16,8,14,0.92) 100%)",
  },
};

/**
 * 섹션 2 — 세 사업의 소개 및 개별 홈페이지 연결 (그룹 홈페이지 메인 콘텐츠)
 * - 와이드 순백 헤더 + 화면 좌우 끝까지 꽉 차는 Edge-to-Edge 3분할 확장 파노라마
 * - 각 사업 패널은 정확히 3가지 핵심 요소로만 정제:
 *   ① 브랜드 이름  ② 짧은 한 줄 설명  ③ 핵심 키워드 나열 (+ 공식 홈페이지 새 탭 바로가기)
 */
export default function Businesses({ locale }: Props) {
  const t = businessesSectionContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";
  const [active, setActive] = useState<BusinessSlug>("ip");

  return (
    <section id="businesses" data-rail-theme="light" className="relative bg-paper pt-24 text-ink sm:pt-32">
      {/* 와이드 순백 에디토리얼 헤더 */}
      <div className="v6-wrap pb-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="v6-eyebrow">{t.eyebrow}</p>
            <h2 className="v6-section-heading mt-3.5 text-ink">{t.title}</h2>
          </div>
          <p className="max-w-[48ch] text-[16px] leading-[1.78] text-ink-soft">{t.lead}</p>
        </div>
      </div>

      {/* Edge-to-Edge Zero-Gap, Zero-Radius 3사업 확장 파노라마 */}
      <div className="flex w-full flex-col lg:h-[680px] lg:flex-row">
        {businesses.map((biz, idx) => {
          const isActive = active === biz.slug;
          const tuning = photoTuning[biz.slug];

          return (
            <div
              key={biz.slug}
              onMouseEnter={() => setActive(biz.slug)}
              onFocus={() => setActive(biz.slug)}
              className={`v6-pillar-strip group relative overflow-hidden bg-navy ${
                idx > 0 ? "border-t border-white/20 lg:border-l lg:border-t-0" : ""
              } ${isActive ? "lg:flex-[2.05]" : "lg:flex-[0.98]"}`}
            >
              <a
                href={asset(`${basePrefix}/${biz.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex h-full min-h-[460px] flex-col justify-between p-8 sm:p-11 lg:min-h-0 lg:p-14"
              >
                {/* 풀블리드 실사 배경 */}
                <div className="pointer-events-none absolute inset-0">
                  <Image
                    src={asset(biz.theme.image)}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className={`v6-pillar-photo object-cover ${tuning.objectPos} ${
                      isActive
                        ? "scale-[1.03] brightness-100 saturate-105"
                        : "scale-100 brightness-[0.65] saturate-[0.72]"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ background: isActive ? tuning.scrimActive : tuning.scrimIdle }}
                  />
                </div>

                {/* 상단: 미니멀 넘버 + 우측 새 탭 화살표 */}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-2.5 text-[14px] font-bold tabular-nums tracking-[0.04em]"
                    style={{ color: biz.theme.tint }}
                  >
                    <span className="h-[2px] w-6" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />
                    {biz.stepNo}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex size-11 items-center justify-center border text-[16px] transition-all duration-300 ${
                      isActive ? "border-white bg-white text-navy" : "border-white/35 bg-black/25 text-white"
                    }`}
                  >
                    ↗
                  </span>
                </div>

                {/* 하단: 딱 3가지 요소(① 이름 · ② 짧은 설명 · ③ 브랜드 키워드 나열) + 바로가기 */}
                <div className="relative z-10 mt-auto">
                  <div className="max-w-[580px]">
                    {/* ① 브랜드 이름 */}
                    <h3
                      className={`font-bold leading-[1.18] tracking-[-0.034em] text-white transition-all duration-500 ${
                        isActive ? "text-[clamp(28px,2.7vw,42px)]" : "text-[clamp(22px,1.8vw,28px)]"
                      }`}
                    >
                      {biz.name[locale]}
                    </h3>

                    {/* ② 짧은 한 줄 설명 */}
                    <p
                      className={`mt-3.5 text-[16px] font-normal leading-[1.7] text-white/86 transition-all duration-500 ${
                        isActive ? "max-h-24 opacity-100" : "lg:max-h-0 lg:overflow-hidden lg:opacity-0"
                      }`}
                    >
                      {biz.shortDesc[locale]}
                    </p>
                  </div>

                  {/* ③ 브랜드 키워드 나열 + 바로가기 CTA */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/22 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {biz.keywords[locale].map((kw) => (
                        <span
                          key={kw}
                          className="border border-white/22 bg-black/30 px-3 py-1.5 text-[12.5px] font-semibold text-white/90 backdrop-blur-xs"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-2 bg-white px-5 py-2.5 text-[13.5px] font-bold text-navy transition-colors group-hover:bg-bronze-light">
                      <span>{t.openSiteShort}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
