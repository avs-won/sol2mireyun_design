"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { asset } from "@/lib/env";
import { affiliates, type AffiliateSlug, type Locale } from "@/drafts/v5/content/affiliates";
import { affiliatesSectionContent } from "@/drafts/v5/content/group";

type Props = {
  locale: Locale;
};

/** 사진 구도에 맞춘 법인별 최적 포컬 포인트 및 대비 그라데이션 */
const visualTuning: Record<
  AffiliateSlug,
  {
    objectPos: string;
    overlayActive: string;
    overlayIdle: string;
  }
> = {
  ip: {
    objectPos: "object-center",
    overlayActive:
      "linear-gradient(180deg, rgba(7,9,15,0.45) 0%, rgba(15,61,46,0.16) 36%, rgba(7,12,11,0.52) 66%, rgba(8,14,12,0.92) 100%)",
    overlayIdle:
      "linear-gradient(180deg, rgba(7,9,15,0.58) 0%, rgba(11,23,19,0.55) 55%, rgba(8,14,12,0.94) 100%)",
  },
  biz: {
    // 밝은 주간 유리 빌딩이므로 상단·중단 대비를 안정적으로 잡아 텍스트 선명도 확보
    objectPos: "object-[50%_38%]",
    overlayActive:
      "linear-gradient(180deg, rgba(7,12,22,0.56) 0%, rgba(14,41,75,0.28) 38%, rgba(8,15,28,0.68) 68%, rgba(8,14,26,0.94) 100%)",
    overlayIdle:
      "linear-gradient(180deg, rgba(7,12,22,0.68) 0%, rgba(10,18,32,0.64) 55%, rgba(8,14,26,0.95) 100%)",
  },
  dream: {
    // 해변 5인 실루엣(하단 25% 위치)이 텍스트에 가리지 않고 시선 중앙~중하단에 온전히 살도록 튜닝
    objectPos: "object-[50%_76%]",
    overlayActive:
      "linear-gradient(180deg, rgba(16,8,14,0.42) 0%, rgba(92,24,48,0.12) 34%, rgba(18,9,14,0.34) 64%, rgba(17,9,14,0.92) 100%)",
    overlayIdle:
      "linear-gradient(180deg, rgba(16,8,14,0.58) 0%, rgba(23,11,17,0.52) 55%, rgba(17,9,14,0.94) 100%)",
  },
};

/** 각 산하 법인의 역할을 직관적으로 상징하는 아이콘 */
function AffiliateSymbol({ slug, color }: { slug: AffiliateSlug; color: string }) {
  if (slug === "ip") {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
        <path d="M14 3.5L5.5 7v6.4c0 5.4 3.6 9.9 8.5 11.4 4.9-1.5 8.5-6 8.5-11.4V7L14 3.5z" strokeLinejoin="round" />
        <path d="M10.2 14.2l2.6 2.6 5.2-5.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (slug === "biz") {
    return (
      <svg viewBox="0 0 28 28" width="22" height="22" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
        <path d="M4.5 21.5h19" strokeLinecap="round" />
        <path d="M6.5 17l5-5 4 3.5 6.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 8H22v4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" width="22" height="22" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
      <path d="M14 23v-9" strokeLinecap="round" />
      <path d="M14 14c0-4.5 3.4-7.5 8-7.5 0 4.5-3 7.5-8 7.5z" strokeLinejoin="round" />
      <path d="M14 16.5c0-3.8-2.8-6.5-7-6.5 0 3.8 2.6 6.5 7 6.5z" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Awwwards 홀딩스/건축 수상작 스타일 풀와이드 시네마틱 아코디언 쇼케이스:
 * - 데스크톱: 호버·클릭한 법인 패널이 유려하게 확장(flex-[2.1])되며 사진의 색감·깊이·세부 설명이 살아남
 * - 상단 3단계 밸류체인 스위처(01 권리 확보 → 02 자금·사업화 → 03 사회적 환원)와 완벽 연동
 * - 각 법인 카드 클릭 시 독립 새 탭 오픈 (기흥그룹 레퍼런스 요구사항 준수)
 */
export default function Affiliates({ locale }: Props) {
  const t = affiliatesSectionContent[locale];
  const basePrefix = locale === "en" ? "/v5/en" : "/v5";
  const [active, setActive] = useState<AffiliateSlug>("ip");

  return (
    <section id="affiliates" className="relative border-t border-line bg-bg py-24 sm:py-32">
      <div className="v5-wrap">
        {/* 에디토리얼 헤더 */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 text-fg">{t.title}</h2>
          </div>
          <p className="text-[16px] leading-[1.78] text-fg-soft lg:col-span-5">{t.lead}</p>
        </div>

        {/* 상단 인터랙티브 3단계 밸류체인 탭 바 */}
        <div className="mt-10 grid grid-cols-1 gap-2 border-y border-line py-3 sm:grid-cols-3">
          {affiliates.map((aff) => {
            const isActive = active === aff.slug;
            return (
              <button
                key={aff.slug}
                type="button"
                onMouseEnter={() => setActive(aff.slug)}
                onClick={() => setActive(aff.slug)}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all duration-300 ${
                  isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="text-[12px] font-bold tracking-[0.12em] transition-colors"
                    style={{ color: isActive ? aff.theme.text : "rgba(244,245,247,0.4)" }}
                  >
                    {aff.stepNo}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`truncate text-[14.5px] font-bold transition-colors ${
                        isActive ? "text-white" : "text-fg-soft group-hover:text-white"
                      }`}
                    >
                      {aff.shortName[locale]}
                    </p>
                    <p className="truncate text-[12px] text-fg-mute">{aff.stepRole[locale]}</p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: isActive ? aff.theme.glow : "rgba(255,255,255,0.18)",
                    boxShadow: isActive ? `0 0 12px ${aff.theme.glow}` : "none",
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* 풀와이드 시네마틱 확장 아코디언 쇼케이스 */}
        <div className="mt-8 flex flex-col gap-4 lg:h-[600px] lg:flex-row">
          {affiliates.map((aff, idx) => {
            const isActive = active === aff.slug;
            const tuning = visualTuning[aff.slug];

            return (
              <motion.div
                key={aff.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActive(aff.slug)}
                onFocus={() => setActive(aff.slug)}
                style={{
                  borderColor: isActive ? aff.theme.glow : "rgba(244,245,247,0.12)",
                  boxShadow: isActive ? `0 24px 64px -18px ${aff.theme.deep}cc` : "none",
                }}
                className={`v5-aff-panel group relative overflow-hidden rounded-3xl border bg-surface ${
                  isActive ? "lg:flex-[2.15]" : "lg:flex-[0.82]"
                }`}
              >
                <a
                  href={asset(`${basePrefix}/${aff.slug}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex h-full min-h-[460px] flex-col justify-between p-7 sm:p-9 lg:min-h-0"
                >
                  {/* 풀블리드 실사 배경 이미지 + 활성 상태에 따른 시네마틱 톤 변화 */}
                  <div className="pointer-events-none absolute inset-0">
                    <Image
                      src={asset(aff.theme.image)}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className={`v5-aff-img object-cover ${tuning.objectPos} ${
                        isActive
                          ? "scale-[1.03] brightness-100 saturate-105"
                          : "scale-100 brightness-[0.68] saturate-[0.72]"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{
                        background: isActive ? tuning.overlayActive : tuning.overlayIdle,
                      }}
                    />
                  </div>

                  {/* 상단 바: 번호 · 역할 · 아이콘 · 새 탭 버튼 */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex size-11 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md transition-colors duration-300"
                        style={{
                          backgroundColor: isActive ? `${aff.theme.deep}dd` : "rgba(7,9,15,0.55)",
                          borderColor: isActive ? aff.theme.glow : "rgba(255,255,255,0.18)",
                        }}
                      >
                        <AffiliateSymbol slug={aff.slug} color={aff.theme.text} />
                      </span>
                      <div>
                        <span
                          className="block text-[11.5px] font-bold tracking-[0.14em]"
                          style={{ color: aff.theme.text }}
                        >
                          {aff.stepNo} · {aff.stepRole[locale]}
                        </span>
                        <span className="mt-0.5 block text-[13.5px] font-semibold text-white/90">
                          {aff.role[locale]}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? "border-white/70 bg-white text-bg shadow-lg"
                          : "border-white/25 bg-black/40 text-white"
                      }`}
                    >
                      ↗
                    </span>
                  </div>

                  {/* 하단 에디토리얼 콘텐츠 영역 (사진의 중앙·중하단 구도를 살리기 위해 컴팩트하게 정돈) */}
                  <div className="relative z-10 mt-auto">
                    <div className="max-w-[560px]">
                      <p
                        className={`font-bold leading-[1.14] tracking-[-0.035em] transition-all duration-500 ${
                          isActive
                            ? "text-[clamp(30px,2.8vw,42px)]"
                            : "text-[clamp(24px,2vw,28px)]"
                        }`}
                        style={{ color: aff.theme.text }}
                      >
                        {aff.headlineKeyword[locale]}
                      </p>

                      <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-white sm:text-[21px]">
                        {aff.name[locale]}
                      </h3>

                      <p
                        className={`mt-2.5 text-[15px] leading-[1.65] text-white/85 transition-all duration-500 ${
                          isActive ? "max-h-24 opacity-100" : "lg:max-h-0 lg:overflow-hidden lg:opacity-0"
                        }`}
                      >
                        {aff.oneLiner[locale]}
                      </p>
                    </div>

                    {/* 하단 메타 & CTA 바 */}
                    <div
                      className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 transition-all duration-500 ${
                        isActive ? "opacity-100" : "lg:opacity-75"
                      }`}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {aff.briefTags[locale].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[12px] font-medium text-white/85 backdrop-blur-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold text-white">
                        <span>{t.openSite} ↗</span>
                      </span>
                    </div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
