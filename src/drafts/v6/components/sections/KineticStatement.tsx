"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import type { Locale } from "@/drafts/v6/content/businesses";
import { philosophyContent } from "@/drafts/v6/content/group";
import { gsap, prefersReduced } from "@/drafts/v6/lib/motion";

type Props = {
  locale: Locale;
};

/**
 * 섹션 3 — 그룹 철학 (Warm Stone #F6F4EF · 페이지 유일한 톤 전환 밴드)
 * - 스크롤 진행에 따라 어절별 명암이 그림자에서 선명한 잉크·브론즈로 깨어나는 2~3줄 반응형 문장
 * - 하단 2컬럼(미션 · 비전). 태도(Ethos)는 보조 문장에 흡수 (2026-12-08 심플화)
 */
export default function KineticStatement({ locale }: Props) {
  const t = philosophyContent[locale];
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-kinetic-phrase]");
      if (!words.length) return;

      gsap.fromTo(
        words,
        { opacity: 0.16, y: 14 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-kinetic-stage]",
            start: "top 82%",
            end: "bottom 46%",
            scrub: 0.6,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section
      ref={rootRef}
      id="philosophy"
      data-rail-theme="light"
      className="relative bg-stone py-20 text-ink sm:py-28"
    >
      <div className="v6-wrap">
        <p className="text-[13.5px] font-bold text-ink-mute">{t.label}</p>

        {/* 스크롤 반응형 대형 문구 무대 */}
        <div data-kinetic-stage className="pb-12 pt-6 sm:pb-14">
          <h2 className="v6-kinetic-statement max-w-[24ch]">
            {t.kineticPhrases.map((phrase, idx) => (
              <span
                key={idx}
                data-kinetic-phrase
                className={`mr-[0.24em] inline-block will-change-transform ${
                  phrase.highlight ? "text-bronze" : "text-ink"
                }`}
              >
                {phrase.text}
              </span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-[62ch] text-[16.5px] leading-[1.82] text-ink-soft"
          >
            {t.subCaption}
          </motion.p>
        </div>

        {/* 2컬럼 미션 · 비전 */}
        <div className="grid border-t border-hairline md:grid-cols-2 md:divide-x md:divide-hairline">
          {t.pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="pt-8 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <h3 className="text-[13.5px] font-bold text-ink-mute">{pillar.label}</h3>
              <p className="mt-3 max-w-[40ch] text-[clamp(18px,1.5vw,22px)] font-semibold leading-[1.6] tracking-[-0.024em] text-ink">
                {pillar.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
