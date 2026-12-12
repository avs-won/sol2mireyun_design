"use client";

import { Fragment, useEffect, useRef } from "react";
import type { Locale } from "@/drafts/v7/content/businesses";
import { philosophyContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

/**
 * 섹션 3 — 그룹 철학 (v7)
 * - 상단: AE 블러→샤픈 스크롤 라이트 스윕 매니페스토
 * - 하단: 미션 · 비전 2컬럼
 * (2026-12-12: 3법인 선순환 다이어그램 "GROUP ECOSYSTEM"은 Businesses 섹션과 중복되어 제거,
 *  그 문구는 Businesses 섹션으로 통합)
 */
export default function KineticStatement({ locale }: Props) {
  const t = philosophyContent[locale];
  const rootRef = useRef<HTMLElement | null>(null);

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

        {/* 하단: 미션 · 비전 2컬럼 */}
        <div
          data-v7-phil-pillars
          className="grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2 sm:gap-12"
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
