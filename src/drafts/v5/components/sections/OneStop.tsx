"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { getAffiliate } from "@/drafts/v5/content/affiliates";
import { oneStopContent } from "@/drafts/v5/content/group";

type Props = { locale: Locale };

/**
 * Awwwards 컨설팅/로펌 수상작 스타일 인터랙티브 원스톱 여정:
 * - 좌측 Sticky 에디토리얼 헤드라인 + 현재 활성 단계의 담당 법인 요약 카드
 * - 우측 4단계 인터랙티브 스텝 리스트 (클릭/호버로 활성화, 진행률 바 + 담당 법인 시그니처 컬러 글로우)
 */
export default function OneStop({ locale }: Props) {
  const t = oneStopContent[locale];
  const [activeIndex, setActiveIndex] = useState(0);
  const basePrefix = locale === "en" ? "/v5/en" : "/v5";

  const activeStep = t.steps[activeIndex];
  const activeAffiliate = getAffiliate(activeStep.owner);
  const progressPct = ((activeIndex + 1) / t.steps.length) * 100;

  return (
    <section id="onestop" className="v5-grain relative border-t border-line bg-surface py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* 좌측 Sticky 에디토리얼 패널 */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 whitespace-pre-line text-fg">{t.title}</h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.8] text-fg-soft">{t.lead}</p>

            {/* 현재 선택된 단계의 진행 바 + 담당 법인 바로가기 카드 */}
            <div
              className="mt-10 rounded-3xl border bg-bg/80 p-6 backdrop-blur-md transition-colors duration-500 sm:p-7"
              style={{ borderColor: activeAffiliate.theme.border }}
            >
              <div className="flex items-center justify-between text-[12px] font-semibold">
                <span style={{ color: activeAffiliate.theme.text }}>
                  STEP {String(activeIndex + 1).padStart(2, "0")} / 0{t.steps.length}
                </span>
                <span className="text-fg-mute">{activeStep.ownerLabel}</span>
              </div>

              {/* 동적 진행 게이지 */}
              <div className="mt-3.5 h-[2px] w-full overflow-hidden bg-white/10">
                <motion.div
                  className="h-full"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ backgroundColor: activeAffiliate.theme.glow }}
                />
              </div>

              <p className="mt-5 text-[18px] font-bold text-white">{activeStep.title}</p>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-fg-soft">{activeStep.desc}</p>

              <a
                href={asset(`${basePrefix}/${activeAffiliate.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: activeAffiliate.theme.glow,
                  backgroundColor: `${activeAffiliate.theme.deep}88`,
                }}
              >
                <span>
                  {locale === "ko"
                    ? `${activeAffiliate.shortName.ko} 살펴보기 ↗`
                    : `Explore ${activeAffiliate.shortName.en} ↗`}
                </span>
              </a>
            </div>
          </div>

          {/* 우측 인터랙티브 4단계 아키텍처 스택 */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {t.steps.map((step, index) => {
                const affiliate = getAffiliate(step.owner);
                const isActive = activeIndex === index;

                return (
                  <button
                    key={step.title}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative flex w-full flex-col gap-4 px-4 py-7 text-left transition-all duration-300 sm:flex-row sm:items-start sm:gap-7 sm:px-6 sm:py-8 ${
                      isActive ? "bg-white/[0.045]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    {/* 좌측 활성 컬러 바 */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] transition-opacity duration-300"
                      style={{
                        backgroundColor: affiliate.theme.glow,
                        opacity: isActive ? 1 : 0,
                      }}
                    />

                    <span
                      className="shrink-0 text-[28px] font-bold leading-none tracking-[-0.04em] transition-colors duration-300 sm:w-14 sm:text-[34px]"
                      style={{ color: isActive ? affiliate.theme.text : "rgba(244,245,247,0.22)" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={`text-[21px] font-bold tracking-[-0.025em] transition-colors sm:text-[23px] ${
                            isActive ? "text-white" : "text-fg-soft group-hover:text-white"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <span
                          className="rounded-full border px-3 py-1 text-[12px] font-semibold transition-all"
                          style={{
                            color: affiliate.theme.text,
                            borderColor: isActive ? affiliate.theme.glow : "rgba(255,255,255,0.12)",
                            backgroundColor: isActive ? `${affiliate.theme.deep}80` : "transparent",
                          }}
                        >
                          {step.ownerLabel}
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-[15.5px] leading-[1.78] transition-colors ${
                          isActive ? "text-fg-soft" : "text-fg-mute"
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
