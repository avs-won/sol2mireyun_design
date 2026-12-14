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
      <svg viewBox="0 0 28 28" width="30" height="30" fill="none" aria-hidden="true" style={{ color }}>
        <circle cx="11" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === "onestop") {
    return (
      <svg viewBox="0 0 28 28" width="30" height="30" fill="none" aria-hidden="true" style={{ color }}>
        <path d="M5 19L11.5 12.5L15.5 16L22.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 8.5H22.5V13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" width="30" height="30" fill="none" aria-hidden="true" style={{ color }}>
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

/** 정부·금융기관 지정 인증 마크 (채운 로제트 + 체크) */
function Seal() {
  return (
    <svg viewBox="0 0 40 40" width="56" height="56" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M20 2.5l3.8 2.8 4.7-.3 1.7 4.4 4 2.4-1 4.6 2 4.3-3.1 3.5-.1 4.7-4.5 1.5-2.5 4-4.6-.9L20 36.5l-3.7-2.7-4.6.9-2.5-4-4.5-1.5-.1-4.7-3.1-3.5 2-4.3-1-4.6 4-2.4 1.7-4.4 4.7.3L20 2.5z"
        fill="#101419"
      />
      <circle cx="20" cy="19.5" r="10.5" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M15 19.8l3.4 3.4 6.6-6.7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 섹션 4 — 핵심 경쟁력 (WHY MIREYUN)
 * 2026-12-14 재디자인("여전히 눈에 덜 띄고 글자가 작다" 피드백):
 *   ① 세 가지 강점을 세 법인 고유색으로 칠한 큰 컬러 타일 + 흰 원 아이콘 + 배경 워터마크 아이콘
 *   ② 정부·금융기관 지정은 채운 인증 마크와 큰 글씨의 4칸 타일
 */
export default function Values({ locale }: Props) {
  const t = valuesContent[locale];
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v7-step-card]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "[data-v7-step-flow]", start: "top 88%", once: true },
        },
      );
      gsap.fromTo(
        "[data-v7-seal]",
        { opacity: 0, scale: 0.6, rotate: -25 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: "[data-v7-creds]", start: "top 90%", once: true },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={rootRef} id="values" className="relative bg-stone py-20 text-ink sm:py-28">
      <div className="v7-container">
        <div className="pb-10 sm:pb-12">
          <p className="text-[12px] font-bold tracking-[0.14em] text-ink-mute">{t.kicker}</p>
          <h2 className="v7-heading mt-2.5 text-ink">
            {t.title}
            <span className="text-ip" aria-hidden="true">
              .
            </span>
          </h2>
        </div>

        {/* ① 세 가지 강점 — 법인 고유색 컬러 타일 */}
        <ol data-v7-step-flow className="grid gap-2 lg:grid-cols-3">
          {t.steps.map((step, idx) => (
            <li
              key={step.id}
              data-v7-step-card
              className="group relative flex min-h-[260px] flex-col p-8 text-white sm:p-10 lg:min-h-[320px]"
              style={{ backgroundColor: step.accent }}
            >
              {/* 배경 워터마크 아이콘 */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <span className="absolute -right-8 -bottom-10 opacity-[0.12] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 [&_svg]:h-[220px] [&_svg]:w-[220px]">
                  <StepIcon id={step.id} color="#ffffff" />
                </span>
              </span>

              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white">
                <StepIcon id={step.id} color={step.accent} />
              </span>
              <div className="relative mt-auto pt-10">
                <h3 className="text-[clamp(26px,2.4vw,34px)] font-bold tracking-[-0.035em]">{step.keyword}</h3>
                <p className="mt-2.5 max-w-[26ch] text-[16.5px] leading-[1.6] text-white/85">{step.caption}</p>
              </div>

              {idx < t.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-1 z-10 hidden h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-stone bg-paper text-[18px] font-bold text-ink lg:flex"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>

        {/* ② 정부·금융기관 지정 */}
        <div data-v7-creds className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-2 border-b border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-[clamp(22px,2vw,28px)] font-bold tracking-[-0.03em] text-ink">{t.credentialsLabel}</h3>
            <p className="text-[15px] text-ink-soft">{t.credentialsDesc}</p>
          </div>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {t.credentials.map((cred) => (
              <li key={cred.org} className="flex items-center gap-5 bg-paper p-6 sm:p-7 lg:flex-col lg:items-start lg:gap-6">
                <span data-v7-seal className="inline-flex">
                  <Seal />
                </span>
                <span className="flex flex-col">
                  <span className="text-[20px] font-bold tracking-[-0.03em] text-ink">{cred.org}</span>
                  <span className="mt-1 text-[15.5px] font-medium text-ink-soft">{cred.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
