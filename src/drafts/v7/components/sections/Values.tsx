"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/drafts/v7/content/businesses";
import { valuesContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

function StepIcon({ id, color }: { id: "fusion" | "onestop" | "impact"; color: string }) {
  if (id === "fusion") {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true" style={{ color }}>
        <circle cx="11" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === "onestop") {
    return (
      <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true" style={{ color }}>
        <path d="M5 19L11.5 12.5L15.5 16L22.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 8.5H22.5V13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true" style={{ color }}>
      <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M14 4.5V7M14 21V23.5M4.5 14H7M21 14H23.5M7.3 7.3L9 9M19 19L20.7 20.7M20.7 7.3L19 9M9 19L7.3 20.7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 섹션 4 — 미래연이 일하는 방식 & 대외 공신력 (오프화이트 웜 스톤 #F7F6F3)
 * - 텍스트 나열(Wall of Text)을 걷어내고
 *   ① 3단계 연결 비주얼 플로우(융합 설계 → 원스톱 연결 → 지속적 동행)
 *   ② 4등분 정부·금융기관 지정 공신력 인장(Seal) 그리드로 직관 압축
 */
export default function Values({ locale }: Props) {
  const t = valuesContent[locale];
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v7-step-card]",
        { opacity: 0.4, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-v7-step-flow]",
            start: "top 92%",
            once: true,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={rootRef} id="values" className="relative bg-stone py-16 text-ink sm:py-22">
      <div className="v7-container">
        {/* 초간결 단일 헤드라인 */}
        <div className="pb-10">
          <p className="text-[12px] font-bold tracking-[0.14em] text-ink-mute">{t.kicker}</p>
          <h2 className="v7-heading mt-2.5 text-ink">
            {t.title}
            <span className="text-ip" aria-hidden="true">
              .
            </span>
          </h2>
        </div>

        {/* 1) 3단계 연결 비주얼 플로우 (초단문 키워드 + 라인 아이콘 + 화살표) */}
        <div
          data-v7-step-flow
          className="grid border border-line bg-paper lg:grid-cols-3 lg:divide-x lg:divide-line"
        >
          {t.steps.map((step, idx) => (
            <div
              key={step.id}
              data-v7-step-card
              className="group relative flex items-start justify-between gap-4 border-b border-line p-7 last:border-b-0 sm:p-8 lg:border-b-0"
            >
              {/* 상단 2px 단계별 브랜드 포인트 라인 */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-[0.24] transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: step.accent }}
              />

              <div>
                <div className="flex items-center gap-3">
                  <StepIcon id={step.id} color={step.accent} />
                  <h3 className="text-[20px] font-bold tracking-[-0.028em] text-ink">{step.keyword}</h3>
                </div>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink-soft">{step.caption}</p>
              </div>

              {idx < t.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden self-center text-[18px] text-line-strong lg:inline"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        {/* 2) 4등분 정부·금융기관 지정 공신력 인장(Seal) 그리드 */}
        <div className="mt-6 border border-line bg-paper">
          <div className="border-b border-line px-6 py-3 sm:px-7">
            <span className="text-[12px] font-bold tracking-[0.04em] text-ink-mute">{t.credentialsLabel}</span>
          </div>
          <ul className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {t.credentials.map((cred) => (
              <li
                key={cred.org}
                className="flex flex-col justify-center px-6 py-4 sm:border-b sm:border-line sm:px-7 lg:border-b-0 lg:py-5"
              >
                <span className="text-[15px] font-bold tracking-[-0.02em] text-ink">{cred.org}</span>
                <span className="mt-0.5 text-[13px] text-ink-mute">{cred.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
