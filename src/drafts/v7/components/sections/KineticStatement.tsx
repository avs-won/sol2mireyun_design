"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, getBusiness, type BusinessSlug, type Locale } from "@/drafts/v7/content/businesses";
import { philosophyContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

const SLUG_ORDER: BusinessSlug[] = ["ip", "biz", "dream"];

const NODE_COORDS: Record<BusinessSlug, { cx: number; cy: number; step: string }> = {
  ip: { cx: 210, cy: 56, step: "01" },
  biz: { cx: 344, cy: 274, step: "02" },
  dream: { cx: 76, cy: 274, step: "03" },
};

const PHOTO_FOCUS: Record<BusinessSlug, string> = {
  ip: "object-[50%_46%]",
  biz: "object-[46%_45%]",
  dream: "object-[50%_42%]",
};

/**
 * 섹션 3 — 그룹 철학 & 인터랙티브 3법인 선순환 다이어그램 (v7)
 * - 상단: AE 블러→샤픈 스크롤 라이트 스윕 매니페스토
 * - 중단: 클릭하지 않아도 3개 하위 법인이 미래연 그룹을 중심으로 연결·순환함을 1초 만에 보여주는
 *   [좌측: 살아 움직이는 SVG 3법인 선순환 오르빗 다이어그램 + 4.6초 자동 순환]
 *   [우측: 활성화된 하위 법인의 실사 프리뷰 + 공식 홈페이지 바로가기 ↗ 카드]
 * - 하단: 미션 · 비전 2컬럼
 */
export default function KineticStatement({ locale }: Props) {
  const t = philosophyContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const rootRef = useRef<HTMLElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const [activeSlug, setActiveSlug] = useState<BusinessSlug>("ip");
  const [paused, setPaused] = useState(false);

  const activeTab = t.cycleTabs.find((tab) => tab.slug === activeSlug) ?? t.cycleTabs[0];
  const activeBiz = getBusiness(activeSlug);

  /* 자동 순환(4.6s): 버튼을 누르지 않아도 3개 하위 법인의 연결 흐름이 시각적으로 살아 움직임 */
  useEffect(() => {
    if (paused || prefersReduced()) return;
    const timer = window.setInterval(() => {
      setActiveSlug((prev) => {
        const idx = SLUG_ORDER.indexOf(prev);
        return SLUG_ORDER[(idx + 1) % SLUG_ORDER.length];
      });
    }, 4600);
    return () => window.clearInterval(timer);
  }, [paused]);

  /* 스크롤 매니페스토 & 미션·비전 리빌 */
  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-v7-kinetic-word]");
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.16, y: 14, filter: "blur(4px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-v7-kinetic-stage]",
              start: "top 84%",
              end: "bottom 48%",
              scrub: 0.55,
            },
          },
        );
      }

      gsap.fromTo(
        "[data-v7-phil-reveal]",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-v7-phil-pillars]",
            start: "top 92%",
            once: true,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  /* 활성 법인 전환 시 우측 스포트라이트 AE 마스크 트랜지션 */
  useEffect(() => {
    if (prefersReduced() || !previewRef.current) return;
    gsap.fromTo(
      previewRef.current,
      { opacity: 0.35, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
    );
  }, [activeSlug]);

  const activeCoord = NODE_COORDS[activeSlug];

  return (
    <section ref={rootRef} id="philosophy" className="relative bg-obsidian py-20 text-white sm:py-28">
      <div className="v7-container">
        {/* 상단: 스크롤 반응형 라이트 스윕 매니페스토 */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-bold tracking-[0.14em] text-white/55 lg:pt-3">GROUP PHILOSOPHY</p>
            <p className="mt-2 text-[14px] font-semibold text-white/80">{t.label}</p>
          </div>

          <div className="lg:col-span-8">
            <div data-v7-kinetic-stage className="pb-12 sm:pb-14">
              <h2 className="v7-manifesto">
                {t.kineticWords.map((word, idx) => (
                  <Fragment key={idx}>
                    <span
                      data-v7-kinetic-word
                      className={`mr-[0.26em] inline-block will-change-[transform,opacity,filter] ${
                        word.highlight ? "text-white" : "text-white/65"
                      }`}
                    >
                      {word.text}
                    </span>
                    {word.breakAfter && <br className="hidden sm:inline" />}
                  </Fragment>
                ))}
              </h2>

              <p className="mt-7 max-w-[54ch] text-[15.5px] leading-[1.82] text-white/74 sm:text-[16px]">
                {t.subCaption}
              </p>
            </div>
          </div>
        </div>

        {/* 중단: 살아 움직이는 3법인 연결 선순환 다이어그램 + 하위 법인 실사 스포트라이트 */}
        <div
          className="border-t border-white/15 pt-12 sm:pt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex flex-col justify-between gap-2 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-bold tracking-[0.14em] text-white/50">GROUP ECOSYSTEM</p>
              <h3 className="mt-2 text-[clamp(22px,2vw,28px)] font-bold tracking-[-0.03em] text-white">
                {t.tabsHeading}
              </h3>
            </div>
            <p className="text-[13px] text-white/58">
              {locale === "ko"
                ? "각 법인 노드를 선택하면 연결된 역할과 공식 홈페이지로 바로 이동합니다."
                : "Select any entity node to explore its role and open its website."}
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* 좌측 6컬럼: 인터랙티브 SVG 3법인 선순환 오르빗 다이어그램 */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[460px] border border-white/12 bg-white/[0.025] p-5 sm:p-7">
                <svg
                  viewBox="0 0 420 340"
                  className="mx-auto h-auto w-full overflow-visible"
                  role="img"
                  aria-label={
                    locale === "ko"
                      ? "미래연 그룹을 중심으로 세 독립 법인이 권리화, 사업화, 사회공헌으로 순환 연결된 다이어그램"
                      : "Diagram showing three independent entities orbiting Mireyun Group in a continuous cycle"
                  }
                >
                  {/* 외곽 순환 궤도 & 흐르는 빛의 대시 */}
                  <circle cx="210" cy="196" r="140" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <circle
                    cx="210"
                    cy="196"
                    r="140"
                    fill="none"
                    stroke={activeBiz.theme.bright}
                    strokeWidth="1.5"
                    strokeOpacity="0.65"
                    className="v7-orbit-dash"
                  />

                  {/* 3개 법인을 삼각 연결하는 내부 시너지 경로 */}
                  <polygon
                    points="210,56 344,274 76,274"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />

                  {/* 중앙 미래연 그룹 코어 → 각 법인 스포크(활성 스포크 점등) */}
                  {businesses.map((biz) => {
                    const pt = NODE_COORDS[biz.slug];
                    const isCurrent = biz.slug === activeSlug;
                    return (
                      <line
                        key={`spoke-${biz.slug}`}
                        x1="210"
                        y1="196"
                        x2={pt.cx}
                        y2={pt.cy}
                        stroke={isCurrent ? biz.theme.bright : "rgba(255,255,255,0.14)"}
                        strokeWidth={isCurrent ? "2" : "1"}
                        strokeDasharray={isCurrent ? undefined : "3 4"}
                        style={{ transition: "stroke 320ms ease, stroke-width 320ms ease" }}
                      />
                    );
                  })}

                  {/* 중앙 코어: 미래연 그룹 본사 */}
                  <g>
                    <circle cx="210" cy="196" r="46" fill="#101419" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                    <circle
                      cx="210"
                      cy="196"
                      r="54"
                      fill="none"
                      stroke={activeBiz.theme.bright}
                      strokeOpacity="0.35"
                      strokeWidth="1"
                      className="v7-node-halo"
                    />
                    <text
                      x="210"
                      y="191"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="700"
                      letterSpacing="0.06em"
                    >
                      MIREYUN
                    </text>
                    <text x="210" y="209" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10.5" fontWeight="600">
                      {locale === "ko" ? "미래연 그룹" : "GROUP HQ"}
                    </text>
                  </g>

                  {/* 활성 노드 펄스 링 */}
                  <circle
                    cx={activeCoord.cx}
                    cy={activeCoord.cy}
                    r="26"
                    fill="none"
                    stroke={activeBiz.theme.bright}
                    strokeWidth="1.5"
                    className="v7-node-halo"
                  />

                  {/* 3개 독립 법인 인터랙티브 노드 */}
                  {businesses.map((biz) => {
                    const pt = NODE_COORDS[biz.slug];
                    const isCurrent = biz.slug === activeSlug;
                    const labelY = biz.slug === "ip" ? pt.cy - 28 : pt.cy + 34;

                    return (
                      <g
                        key={biz.slug}
                        onClick={() => setActiveSlug(biz.slug)}
                        onMouseEnter={() => setActiveSlug(biz.slug)}
                        style={{ cursor: "pointer" }}
                      >
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r={isCurrent ? 18 : 14}
                          fill={isCurrent ? biz.theme.bright : "#161b22"}
                          stroke={biz.theme.bright}
                          strokeWidth={isCurrent ? "2" : "1.5"}
                          style={{ transition: "all 300ms ease" }}
                        />
                        <text
                          x={pt.cx}
                          y={pt.cy + 4}
                          textAnchor="middle"
                          fill={isCurrent ? "#101419" : "#ffffff"}
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          {pt.step}
                        </text>
                        <text
                          x={pt.cx}
                          y={labelY}
                          textAnchor="middle"
                          fill={isCurrent ? "#ffffff" : "rgba(255,255,255,0.72)"}
                          fontSize="11.5"
                          fontWeight={isCurrent ? "700" : "600"}
                        >
                          {biz.shortName[locale]}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* 하단 3법인 선택 컨트롤 + 자동 순환 프로그레스 바 */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/12 pt-4" role="tablist" aria-label={t.tabsHeading}>
                  {t.cycleTabs.map((tab) => {
                    const tabBiz = getBusiness(tab.slug);
                    const isSelected = tab.slug === activeSlug;
                    return (
                      <button
                        key={tab.slug}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveSlug(tab.slug)}
                        className={`relative overflow-hidden border px-2.5 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "border-white/35 bg-white/[0.08] text-white"
                            : "border-white/10 bg-transparent text-white/58 hover:border-white/25 hover:text-white/90"
                        }`}
                      >
                        <span className="block text-[10.5px] font-bold" style={{ color: tabBiz.theme.bright }}>
                          {tabBiz.roleTag[locale]}
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] font-semibold text-white">
                          {tabBiz.shortName[locale]}
                        </span>

                        {isSelected && (
                          <span
                            key={`${activeSlug}-${paused ? "p" : "r"}`}
                            aria-hidden="true"
                            className={`absolute inset-x-0 bottom-0 h-[2px] ${paused ? "" : "v7-tab-timer"}`}
                            style={{ backgroundColor: tabBiz.theme.bright }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 우측 6컬럼: 활성 하위 법인 실사 스포트라이트 + 직접 이동 CTA */}
            <div ref={previewRef} role="tabpanel" className="lg:col-span-6">
              <div className="overflow-hidden border border-white/15 bg-white/[0.03]">
                {/* 활성 법인의 실제 현장 실사 프리뷰 */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                  <Image
                    src={asset(activeBiz.theme.image)}
                    alt={activeBiz.theme.imageAlt[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className={`object-cover ${PHOTO_FOCUS[activeSlug]}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101419] via-[#101419]/25 to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <span
                        className="inline-block text-[12px] font-bold"
                        style={{ color: activeBiz.theme.bright }}
                      >
                        {activeBiz.entityType[locale]} · {activeTab.tabTitle}
                      </span>
                      <h4 className="mt-1 text-[clamp(20px,1.9vw,26px)] font-bold tracking-[-0.03em] text-white">
                        {activeBiz.name[locale]}
                      </h4>
                    </div>
                    <span className="hidden text-[12px] font-medium text-white/65 sm:inline">
                      {activeBiz.subdomain}
                    </span>
                  </div>
                </div>

                {/* 상단 2px 법인 컬러 바 */}
                <div className="h-[2px] w-full" style={{ backgroundColor: activeBiz.theme.bright }} aria-hidden="true" />

                <div className="p-6 sm:p-7">
                  <p className="text-[17px] font-bold leading-[1.45] text-white">{activeTab.headline}</p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.75] text-white/75">{activeTab.body}</p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                    <span className="text-[12.5px] text-white/60">
                      {activeBiz.keywords[locale].join("  ·  ")}
                    </span>

                    <a
                      href={asset(`${basePrefix}/${activeSlug}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-10 items-center gap-2.5 px-5 text-[13.5px] font-bold text-[#101419] transition-opacity hover:opacity-90"
                      style={{ backgroundColor: activeBiz.theme.bright }}
                    >
                      <span>{activeBiz.ctaLabel[locale]}</span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 하단: 미션 · 비전 2컬럼 */}
        <div
          data-v7-phil-pillars
          className="mt-12 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2 sm:gap-12"
        >
          {t.pillars.map((pillar) => (
            <article key={pillar.label} data-v7-phil-reveal>
              <h3 className="text-[12.5px] font-bold tracking-[0.06em] text-white/55">{pillar.label}</h3>
              <p className="mt-2.5 text-[17px] font-semibold leading-[1.62] tracking-[-0.022em] text-white sm:text-[18.5px]">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
