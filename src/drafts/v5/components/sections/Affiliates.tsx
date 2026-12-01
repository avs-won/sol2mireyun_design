"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { asset } from "@/lib/env";
import { affiliates, futureExpansion, type AffiliateSlug, type Locale } from "@/drafts/v5/content/affiliates";
import { affiliatesSectionContent } from "@/drafts/v5/content/group";
import SpotlightCard from "@/drafts/v5/components/ui/SpotlightCard";

type Props = {
  locale: Locale;
};

/** 각 산하 법인의 역할을 0.5초 만에 인지시키는 직관 상징 아이콘 */
function AffiliateSymbol({ slug, color }: { slug: AffiliateSlug; color: string }) {
  if (slug === "ip") {
    // 특허 · 권리 보호 방패 + 체크
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
        <path d="M14 3.5L5.5 7v6.4c0 5.4 3.6 9.9 8.5 11.4 4.9-1.5 8.5-6 8.5-11.4V7L14 3.5z" strokeLinejoin="round" />
        <path d="M10.2 14.2l2.6 2.6 5.2-5.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (slug === "biz") {
    // 자금 · 기술사업화 상승 궤적
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
        <path d="M4.5 21.5h19" strokeLinecap="round" />
        <path d="M6.5 17l5-5 4 3.5 6.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 8H22v4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  // 사회공헌 · 다음 세대의 꿈 (빛나는 새싹/나눔)
  return (
    <svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
      <path d="M14 23v-9" strokeLinecap="round" />
      <path d="M14 14c0-4.5 3.4-7.5 8-7.5 0 4.5-3 7.5-8 7.5z" strokeLinejoin="round" />
      <path d="M14 16.5c0-3.8-2.8-6.5-7-6.5 0 3.8 2.6 6.5 7 6.5z" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 3개 산하 법인 직관 게이트웨이:
 * - 상단 연결 흐름 바(권리 확보 → 자금·사업화 → 사회적 환원)로 3개 법인의 관계를 즉시 시각화
 * - 텍스트를 대폭 압축해 '아이콘 + 초대형 핵심 키워드 + 법인명 + 1줄 요약'으로 1초 인지 구현
 * - Aceternity UI Card Spotlight(딥그린·딥네이비·딥버건디 커서 추적 빛) + Motion 스프링 등장
 */
export default function Affiliates({ locale }: Props) {
  const t = affiliatesSectionContent[locale];
  const basePrefix = locale === "en" ? "/v5/en" : "/v5";
  const [focused, setFocused] = useState<AffiliateSlug | null>(null);

  return (
    <section id="affiliates" className="relative bg-bg py-24 sm:py-32">
      <div className="v5-wrap">
        {/* 헤더 */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 text-fg">{t.title}</h2>
          </div>
          <p className="text-[16px] leading-[1.75] text-fg-mute lg:col-span-5">{t.lead}</p>
        </div>

        {/* 3개 법인 연결 흐름 시각화 바 (권리 확보 → 자금·사업화 → 사회적 환원) */}
        <div className="mt-10 hidden items-center justify-between gap-3 rounded-2xl border border-line bg-surface/80 px-6 py-4 md:flex">
          {affiliates.map((aff, idx) => {
            const isActive = focused === aff.slug;
            return (
              <div key={aff.slug} className="flex flex-1 items-center gap-3">
                <button
                  type="button"
                  onMouseEnter={() => setFocused(aff.slug)}
                  onMouseLeave={() => setFocused(null)}
                  onClick={() => setFocused((prev) => (prev === aff.slug ? null : aff.slug))}
                  className={`flex flex-1 items-center gap-3 rounded-xl px-3.5 py-2 text-left transition-all duration-300 ${
                    isActive ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white"
                    style={{ backgroundColor: aff.theme.deep, border: `1px solid ${aff.theme.glow}` }}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold" style={{ color: aff.theme.text }}>
                      {aff.headlineKeyword[locale]}
                    </p>
                    <p className="truncate text-[12px] text-fg-mute">{aff.shortName[locale]}</p>
                  </div>
                </button>
                {idx < affiliates.length - 1 && (
                  <svg viewBox="0 0 24 12" width="22" height="12" aria-hidden="true" className="shrink-0 text-white/25">
                    <path d="M1 6h20M16 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            );
          })}
        </div>

        {/* 3열 직관 시네마틱 카드 (글자 최소화 · 아이콘 + 대형 핵심 키워드 전면 배치) */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {affiliates.map((aff, idx) => {
            const isHighlighted = focused === aff.slug;
            return (
              <motion.div
                key={aff.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setFocused(aff.slug)}
                onMouseLeave={() => setFocused(null)}
              >
                <SpotlightCard
                  glowColor={`${aff.theme.glow}2e`}
                  borderGlow={`${aff.theme.glow}99`}
                  className={`h-full rounded-3xl border transition-all duration-400 hover:-translate-y-1.5 ${
                    isHighlighted ? "shadow-2xl" : ""
                  }`}
                >
                  <a
                    href={asset(`${basePrefix}/${aff.slug}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: aff.theme.surface,
                      borderColor: isHighlighted ? aff.theme.glow : aff.theme.border,
                    }}
                    className="group relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-[inherit] border"
                  >
                    {/* 시네마틱 딥 컬러 배경 비주얼 */}
                    <div className="pointer-events-none absolute inset-0">
                      <Image
                        src={asset(aff.theme.image)}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(180deg, ${aff.theme.deep}40 0%, rgba(7,9,15,0.42) 42%, ${aff.theme.surface}f5 84%)`,
                        }}
                      />
                    </div>

                    {/* 상단: 상징 아이콘 + 단계 + 새 탭 인디케이터 */}
                    <div className="relative z-10 flex items-center justify-between p-7">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex size-12 items-center justify-center rounded-2xl border backdrop-blur-md"
                          style={{
                            backgroundColor: `${aff.theme.deep}cc`,
                            borderColor: `${aff.theme.glow}80`,
                          }}
                        >
                          <AffiliateSymbol slug={aff.slug} color={aff.theme.text} />
                        </span>
                        <span className="text-[13px] font-semibold text-white/85">
                          {idx + 1} · {aff.stepRole[locale]}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-bg"
                      >
                        ↗
                      </span>
                    </div>

                    {/* 하단: 1초 인지 핵심 키워드 + 법인명 + 딱 1줄 설명 */}
                    <div className="relative z-10 p-7 pt-16">
                      <p
                        className="text-[clamp(28px,2.5vw,36px)] font-bold leading-[1.15] tracking-[-0.035em]"
                        style={{ color: aff.theme.text }}
                      >
                        {aff.headlineKeyword[locale]}
                      </p>

                      <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-white">
                        {aff.name[locale]}
                      </h3>

                      <p className="mt-3 text-[15px] leading-[1.6] text-white/80">
                        {aff.oneLiner[locale]}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-5">
                        <span className="text-[13px] font-medium text-white/60">
                          {aff.briefTags[locale].join(" · ")}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-white">
                          <span>{t.openSite}</span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            →
                          </span>
                        </span>
                      </div>
                    </div>
                  </a>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* 향후 확장 1줄 안내 */}
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-7 md:flex-row md:items-center">
          <p className="text-[15.5px] font-semibold text-fg">{futureExpansion.title[locale]}</p>
          <p className="max-w-[58ch] text-[14px] leading-[1.7] text-fg-mute">{futureExpansion.desc[locale]}</p>
        </div>
      </div>
    </section>
  );
}
