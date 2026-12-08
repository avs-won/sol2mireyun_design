"use client";

import { motion } from "motion/react";
import type { Locale } from "@/drafts/v6/content/businesses";
import { valuesContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

/**
 * 섹션 4 — 세 사업이 공유하는 경쟁력 (Pure White #FFFFFF · 와이드 1×4 균등 그리드)
 * - 넘버링·영문 라벨·리드 문단을 덜어내고 "제목 + 한 줄"로만 구성 (2026-12-08 심플화)
 * - 하단 1줄 대외 지정 공신력 스트립 유지
 */
export default function Values({ locale }: Props) {
  const t = valuesContent[locale];

  return (
    <section id="values" data-rail-theme="light" className="relative bg-paper pb-10 pt-20 text-ink sm:pt-28">
      <div className="v6-wrap">
        <h2 className="v6-section-heading border-b border-hairline pb-10 text-ink">{t.title}</h2>

        {/* 와이드 1×4 균등 수평 그리드 */}
        <div className="grid border-b border-hairline sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-hairline">
          {t.strengths.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-hairline py-9 sm:px-7 lg:border-b-0 lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <h3 className="text-[20px] font-bold leading-[1.35] tracking-[-0.026em] text-ink">{item.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-ink-soft">{item.desc}</p>
            </motion.article>
          ))}
        </div>

        {/* 하단 1줄 슬림 대외 공신력 스트립 */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <span className="shrink-0 text-[13px] font-bold text-ink-mute">{t.credentialsLabel}</span>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2.5 text-[14px] font-semibold text-ink">
            {t.credentials.map((cred) => (
              <li key={cred} className="inline-flex items-center gap-2">
                <span className="size-1.5 shrink-0 bg-ink-mute" aria-hidden="true" />
                <span>{cred}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
