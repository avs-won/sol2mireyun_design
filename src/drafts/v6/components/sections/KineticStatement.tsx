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
 * 섹션 3 — 그룹 철학 · 미션 · 비전 (Warm Stone #F6F4EF · 단일 Pretendard)
 * - 스크롤 진행에 따라 어절별 명암이 그림자에서 선명한 잉크·브론즈로 깨어나는 반응형 타이포그래피
 * - 하단 3컬럼(Mission · Vision · Ethos) 균등 와이드 그리드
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
      className="relative border-y border-hairline bg-stone py-24 text-ink sm:py-32"
    >
      <div className="v6-wrap">
        <p className="v6-eyebrow">{t.eyebrow}</p>

        {/* 스크롤 반응형 대형 문구 무대 */}
        <div data-kinetic-stage className="py-12 sm:py-16">
          <h2 className="v6-kinetic-statement max-w-[26ch]">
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
            className="mt-8 max-w-[60ch] border-l-2 border-bronze pl-5 text-[16.5px] leading-[1.82] text-ink-soft"
          >
            {t.subCaption}
          </motion.p>
        </div>

        {/* 균등 3컬럼 Mission · Vision · Ethos */}
        <div className="grid border-t border-hairline md:grid-cols-3 md:divide-x md:divide-hairline">
          {t.pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="py-9 md:px-9 first:md:pl-0 last:md:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold tabular-nums text-bronze">{pillar.index}</span>
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-ink-mute">{pillar.label}</span>
              </div>

              <h3 className="mt-4 text-[22px] font-bold tracking-[-0.026em] text-ink">{pillar.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.78] text-ink-soft">{pillar.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
