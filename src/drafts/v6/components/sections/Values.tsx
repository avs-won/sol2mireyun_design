"use client";

import { motion } from "motion/react";
import type { Locale } from "@/drafts/v6/content/businesses";
import { valuesContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

/**
 * 섹션 4 — 그룹의 공통 가치 및 경쟁력 (Pure White #FFFFFF · 와이드 1×4 단일 균등 그리드)
 * - 복잡했던 다단 박스를 전부 덜어내고, 한눈에 즉시 파악되는 4열 수평 구조 + 1줄 공신력 스트립으로 정제
 */
export default function Values({ locale }: Props) {
  const t = valuesContent[locale];

  return (
    <section id="values" data-rail-theme="light" className="relative bg-paper py-24 text-ink sm:py-32">
      <div className="v6-wrap">
        {/* 와이드 헤더 */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="v6-eyebrow">{t.eyebrow}</p>
            <h2 className="v6-section-heading mt-3.5 whitespace-pre-line text-ink">{t.title}</h2>
          </div>
          <p className="max-w-[46ch] text-[16px] leading-[1.8] text-ink-soft">{t.lead}</p>
        </div>

        {/* 와이드 1×4 균등 수평 그리드 */}
        <div className="grid border-b border-hairline sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-hairline">
          {t.strengths.map((item, idx) => (
            <motion.article
              key={item.no}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-hairline py-10 sm:px-7 lg:border-b-0 lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="block text-[14px] font-bold tabular-nums text-bronze">{item.no}</span>
              <h3 className="mt-4 text-[20px] font-bold leading-[1.35] tracking-[-0.026em] text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.78] text-ink-soft">{item.desc}</p>
            </motion.article>
          ))}
        </div>

        {/* 하단 1줄 슬림 대외 공신력 스트립 */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <span className="shrink-0 text-[12.5px] font-bold tracking-[0.06em] text-ink-mute">
            {t.credentialsLabel}
          </span>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2.5 text-[14px] font-semibold text-ink">
            {t.credentials.map((cred) => (
              <li key={cred} className="inline-flex items-center gap-2">
                <span className="size-1.5 shrink-0 bg-bronze" aria-hidden="true" />
                <span>{cred}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
